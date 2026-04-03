/**
 * Monitoring Job — fetches live data for each ticker in a mission scope,
 * compares against the most recent snapshot, and returns candidates
 * that have meaningful changes worth surfacing.
 *
 * Provider-agnostic: calls only marketDataService public methods.
 * Does NOT write to the store — the runner handles all persistence.
 */
import type { StockQuote, RiskProfile, MonitorThreshold } from "@/types";
import { getQuote, getRiskMetrics, type DataSource } from "@/services/marketDataService";
import { dataSnapshots, type DataSnapshotRow } from "@/lib/db";
import { mockNews } from "@/data/mock";
import { deduplicateNews, rankNewsByImportance } from "@/services/newsService";

// ── Public types ─────────────────────────────────────────────

export interface TickerScanResult {
  ticker: string;
  quote: StockQuote;
  risk: RiskProfile;
  quoteDataSource: DataSource;
  riskDataSource: DataSource;
  previousSnapshot: DataSnapshotRow | null;
  changes: ChangeSignal[];
  /** Combined data source: "live" if both live, "mock" if both mock, "mixed" otherwise */
  combinedDataSource: DataSource;
}

export interface ChangeSignal {
  type: "risk_score_up" | "risk_score_down" | "trend_rising" | "event_window" | "abnormal_move" | "price_move";
  description: string;
  magnitude: number; // 0-100 scale for comparison
}

export interface MonitoringResult {
  scanned: TickerScanResult[];
  candidates: TickerScanResult[];
  skipped: string[];
  errors: Array<{ ticker: string; error: string }>;
}

// ── Change detection thresholds ──────────────────────────────

const RISK_SCORE_CHANGE_THRESHOLD = 5;
const PRICE_MOVE_THRESHOLD_PCT = 2;

// ── Main function ────────────────────────────────────────────

export async function runMonitoringJob(
  tickers: string[],
  triggerTypes: string[],
  thresholds?: MonitorThreshold[]
): Promise<MonitoringResult> {
  const scanned: TickerScanResult[] = [];
  const candidates: TickerScanResult[] = [];
  const skipped: string[] = [];
  const errors: Array<{ ticker: string; error: string }> = [];

  for (const ticker of tickers) {
    try {
      const result = await scanTicker(ticker, triggerTypes, thresholds);
      scanned.push(result);

      if (result.changes.length > 0) {
        candidates.push(result);
      } else {
        skipped.push(ticker);
      }
    } catch (e) {
      errors.push({
        ticker,
        error: e instanceof Error ? e.message : String(e),
      });
    }
  }

  return { scanned, candidates, skipped, errors };
}

// ── Per-ticker scan ──────────────────────────────────────────

async function scanTicker(
  ticker: string,
  triggerTypes: string[],
  thresholds?: MonitorThreshold[]
): Promise<TickerScanResult> {
  // Fetch current data from provider (or mock fallback)
  const quoteResult = await getQuote(ticker);
  const quote = quoteResult.quote;

  // Use mock news for now (news API not in v1.1 scope)
  const rawNews = mockNews[ticker.toUpperCase()] ?? [];
  const newsNeg = rawNews.filter((n) => n.sentiment === "bearish").length;
  const newsBearishHigh = rawNews.filter(
    (n) => n.sentiment === "bearish" && n.importance === "high"
  ).length;

  const riskResult = await getRiskMetrics(ticker, newsNeg, newsBearishHigh);
  const risk = riskResult.metrics;

  // Get previous snapshot for comparison
  const previousSnapshot = dataSnapshots.findLatest(ticker);

  // Detect changes
  const changes = detectChanges(
    quote, risk, previousSnapshot, triggerTypes, newsNeg, thresholds
  );

  const combinedDataSource = resolveDataSource(
    quoteResult.dataSource, riskResult.dataSource
  );

  return {
    ticker,
    quote,
    risk,
    quoteDataSource: quoteResult.dataSource,
    riskDataSource: riskResult.dataSource,
    previousSnapshot,
    changes,
    combinedDataSource,
  };
}

// ── Change detection ─────────────────────────────────────────

function detectChanges(
  quote: StockQuote,
  risk: RiskProfile,
  prev: DataSnapshotRow | null,
  triggerTypes: string[],
  bearishNewsCount?: number,
  thresholds?: MonitorThreshold[]
): ChangeSignal[] {
  const changes: ChangeSignal[] = [];
  const checkAll = triggerTypes.includes("any_change");

  // If no previous snapshot, everything is new — treat as a candidate
  if (!prev) {
    changes.push({
      type: "risk_score_up",
      description: `First scan: risk score ${risk.risk_score} (${risk.risk_level})`,
      magnitude: risk.risk_score,
    });
    return changes;
  }

  const prevScore = prev.risk_score ?? 0;
  const scoreDelta = risk.risk_score - prevScore;

  // Risk score increase
  if ((checkAll || triggerTypes.includes("risk_up")) && scoreDelta >= RISK_SCORE_CHANGE_THRESHOLD) {
    changes.push({
      type: "risk_score_up",
      description: `Risk score +${scoreDelta} (${prevScore} → ${risk.risk_score})`,
      magnitude: Math.min(scoreDelta * 2, 100),
    });
  }

  // Risk score decrease (informational, lower priority)
  if (checkAll && scoreDelta <= -RISK_SCORE_CHANGE_THRESHOLD) {
    changes.push({
      type: "risk_score_down",
      description: `Risk score ${scoreDelta} (${prevScore} → ${risk.risk_score})`,
      magnitude: Math.min(Math.abs(scoreDelta), 50),
    });
  }

  // Trend changed to rising
  if ((checkAll || triggerTypes.includes("risk_up")) &&
      risk.risk_trend_7d === "rising" && prev.risk_trend_7d !== "rising") {
    changes.push({
      type: "trend_rising",
      description: `Risk trend shifted to rising (was ${prev.risk_trend_7d ?? "unknown"})`,
      magnitude: 60,
    });
  }

  // Abnormal move
  if ((checkAll || triggerTypes.includes("risk_up")) && risk.abnormal_move_flag) {
    changes.push({
      type: "abnormal_move",
      description: `Abnormal price movement detected (1d: ${quote.perf_1d > 0 ? "+" : ""}${quote.perf_1d}%)`,
      magnitude: 70,
    });
  }

  // Significant price move
  if (checkAll || triggerTypes.includes("risk_up")) {
    const prevPrice = prev.price ?? 0;
    if (prevPrice > 0) {
      const pricePctChange = Math.abs((quote.current_price - prevPrice) / prevPrice) * 100;
      if (pricePctChange >= PRICE_MOVE_THRESHOLD_PCT) {
        changes.push({
          type: "price_move",
          description: `Price moved ${quote.current_price > prevPrice ? "+" : ""}${((quote.current_price - prevPrice) / prevPrice * 100).toFixed(1)}% ($${prevPrice.toFixed(2)} → $${quote.current_price.toFixed(2)})`,
          magnitude: Math.min(pricePctChange * 10, 80),
        });
      }
    }
  }

  // Event window (mock events for v1.1)
  // This is handled by the risk logic service downstream, not here.
  // The event_window trigger type is honored via the risk protocol.

  // ── Threshold checks (from monitor config) ───────────────
  if (thresholds && thresholds.length > 0) {
    for (const t of thresholds) {
      const meetsThreshold = (actual: number) => {
        if (t.op === ">=") return actual >= t.value;
        if (t.op === ">") return actual > t.value;
        if (t.op === "<=") return actual <= t.value;
        if (t.op === "<") return actual < t.value;
        return false;
      };

      if (t.type === "daily_drop_pct" && meetsThreshold(Math.abs(Math.min(0, quote.perf_1d)))) {
        changes.push({
          type: "price_move",
          description: `Daily drop ${quote.perf_1d.toFixed(2)}% exceeded threshold ${t.value}%`,
          magnitude: Math.min(Math.abs(quote.perf_1d) * 15, 90),
        });
      }

      if (t.type === "bearish_news_count" && bearishNewsCount != null && meetsThreshold(bearishNewsCount)) {
        changes.push({
          type: "risk_score_up",
          description: `${bearishNewsCount} bearish news items (threshold: ${t.value})`,
          magnitude: Math.min(bearishNewsCount * 20, 80),
        });
      }

      if (t.type === "risk_score" && meetsThreshold(risk.risk_score)) {
        changes.push({
          type: "risk_score_up",
          description: `Risk score ${risk.risk_score} exceeded threshold ${t.value}`,
          magnitude: risk.risk_score,
        });
      }
    }
  }

  return changes;
}

// ── Helpers ──────────────────────────────────────────────────

function resolveDataSource(quote: DataSource, risk: DataSource): DataSource {
  if (quote === "live" && risk === "live") return "live";
  if (quote === "mock" && risk === "mock") return "mock";
  return "mixed";
}

/**
 * Get ranked news for a ticker. Returns mock news for v1.1.
 * Exported for use by the runner when assembling canonical data.
 */
export function getNewsForTicker(ticker: string) {
  const raw = mockNews[ticker.toUpperCase()] ?? [];
  return rankNewsByImportance(deduplicateNews(raw));
}
