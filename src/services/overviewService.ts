/**
 * Shared overview data layer.
 *
 * Provides computed, audited risk data for homepage, portfolio, and settings.
 * All data flows from the same computation pipeline as stock-detail:
 *   mockRiskProfiles (metric inputs) → computeRiskScore() → scoreToRiskLevel()
 *
 * No overview page should read mockRiskProfiles.risk_score or mockRiskProfiles.risk_level
 * directly. Use getComputedRiskProfile() instead.
 */

import type { RiskProfile, PortfolioHolding, NewsItem, StockQuote, PortfolioSummary, SectorAggregation } from "@/types";
import { mockRiskProfiles, mockQuotes, mockNews, mockUpcomingEvents } from "@/data/mock";
import { computeRiskScore, scoreToRiskLevel } from "@/lib/riskScoring";
import { computeEventState } from "./eventMonitoring";
import { EVALUATION_DATE } from "@/lib/marketTime";
import { assembleCanonical } from "./canonicalService";
import { deduplicateNews, rankNewsByImportance } from "./newsService";
import { detectSignals } from "./signalDetectionService";
import { filterExpiredSignals } from "./derivedFacts";

// ── Computed risk profile cache ──────────────────────────────

const computedProfiles = new Map<string, RiskProfile>();

/**
 * Returns a RiskProfile with computed risk_score and derived risk_level.
 * Uses the same computation as stock-detail (Phase 0).
 * Caches per ticker for the session.
 */
export function getComputedRiskProfile(ticker: string): RiskProfile | null {
  if (computedProfiles.has(ticker)) return computedProfiles.get(ticker)!;

  const mock = mockRiskProfiles[ticker];
  if (!mock) return null;

  const risk_score = computeRiskScore(mock);
  const risk_level = scoreToRiskLevel(risk_score);
  const computed = { ...mock, risk_score, risk_level };

  computedProfiles.set(ticker, computed);
  return computed;
}

/**
 * Returns all supported tickers (discovered from mockQuotes).
 */
export function getSupportedTickers(): string[] {
  return Object.keys(mockQuotes);
}

/**
 * Returns quote data for a ticker.
 */
export function getQuote(ticker: string): StockQuote | null {
  return mockQuotes[ticker] ?? null;
}

/**
 * Returns ranked news for a ticker.
 */
export function getNews(ticker: string): NewsItem[] {
  return rankNewsByImportance(deduplicateNews(mockNews[ticker] ?? []));
}

// ── Overview summary for portfolio ───────────────────────────

export function computePortfolioOverview(
  holdings: PortfolioHolding[]
): PortfolioSummary {
  let high = 0, medium = 0, low = 0, scoreSum = 0, alerts = 0;

  for (const h of holdings) {
    const risk = getComputedRiskProfile(h.ticker);
    if (!risk) continue;

    if (risk.risk_level === "high") high++;
    else if (risk.risk_level === "medium") medium++;
    else low++;

    scoreSum += risk.risk_score;

    if (
      risk.risk_level === "high" ||
      risk.risk_trend_7d === "rising" ||
      risk.high_importance_bearish_news_count_7d > 0
    ) {
      alerts++;
    }
  }

  const total = holdings.length;
  return {
    total_stocks: total,
    high_risk_count: high,
    medium_risk_count: medium,
    low_risk_count: low,
    average_risk_score: total > 0 ? Math.round(scoreSum / total) : 0,
    top_alerts_count: alerts,
  };
}

// ── Sector aggregation ───────────────────────────────────────

export function computeSectorOverview(
  holdings: PortfolioHolding[]
): SectorAggregation[] {
  const sectorMap = new Map<string, { scores: number[]; bearishCount: number; tickers: string[] }>();

  for (const h of holdings) {
    const risk = getComputedRiskProfile(h.ticker);
    const quote = mockQuotes[h.ticker];
    if (!risk || !quote) continue;

    const sector = quote.sector;
    if (!sectorMap.has(sector)) sectorMap.set(sector, { scores: [], bearishCount: 0, tickers: [] });
    const entry = sectorMap.get(sector)!;
    entry.scores.push(risk.risk_score);
    entry.bearishCount += risk.high_importance_bearish_news_count_7d;
    entry.tickers.push(h.ticker);
  }

  return Array.from(sectorMap.entries()).map(([sector, data]) => {
    const avg = Math.round(data.scores.reduce((s, v) => s + v, 0) / data.scores.length);
    const level = scoreToRiskLevel(avg);
    const density = Math.round((data.bearishCount / data.tickers.length) * 100) / 100;
    return {
      sector,
      stock_count: data.tickers.length,
      avg_risk_score: avg,
      avg_risk_level: level,
      bearish_news_density: density,
      watch_flag: level === "high" || density >= 2,
    };
  });
}

// ── Stress items (uses computed profiles + generated signals) ─

import type { MarketStressItem, StressReason } from "@/types";

export function computeStressOverview(
  holdings: PortfolioHolding[]
): MarketStressItem[] {
  const today = EVALUATION_DATE;
  const items: MarketStressItem[] = [];

  for (const h of holdings) {
    const risk = getComputedRiskProfile(h.ticker);
    const quote = mockQuotes[h.ticker];
    if (!risk || !quote) continue;

    // Generate signals from the audited event pipeline
    const news = getNews(h.ticker);
    const events = mockUpcomingEvents[h.ticker] ?? [];
    const canonical = assembleCanonical(quote, risk, news, events, null, null);
    const eventState = computeEventState(canonical, today);
    const rawSignals = detectSignals(canonical, eventState, today);
    const signals = filterExpiredSignals(rawSignals, today);

    const reasons: StressReason[] = [];
    let urgency = 0;

    urgency += risk.risk_score * 0.3;
    if (risk.risk_trend_7d === "rising") { urgency += 20; reasons.push("risk_rising"); }
    if (risk.abnormal_move_flag) { urgency += 15; reasons.push("abnormal_move"); }
    if (risk.high_importance_bearish_news_count_7d >= 1) { urgency += 15; reasons.push("high_bearish_event"); }

    const hasHighSignal = signals.some((s) => s.urgency === "high");
    const hasMediumSignal = signals.some((s) => s.urgency === "medium");
    if (hasHighSignal) {
      urgency += 20;
      if (signals.some((s) => s.signal_type === "before_weekend" && s.urgency === "high")) reasons.push("weekend_exposure");
      if (signals.some((s) => (s.signal_type === "before_earnings" || s.signal_type === "overnight_gap") && s.urgency === "high")) reasons.push("event_exposure");
    } else if (hasMediumSignal) {
      urgency += 10;
      if (signals.some((s) => s.signal_type === "before_weekend")) reasons.push("weekend_exposure");
      if (signals.some((s) => s.signal_type === "before_earnings" || s.signal_type === "overnight_gap")) reasons.push("event_exposure");
    }

    if (risk.short_term_vol_shift >= 0.08) urgency += 10;
    urgency = Math.min(100, Math.round(urgency));

    if (urgency < 20 || reasons.length === 0) continue;

    // Build why_now from computed data
    const parts: string[] = [];
    if (risk.risk_trend_7d === "rising") parts.push(`7D risk trend rising (score ${risk.risk_score})`);
    if (risk.abnormal_move_flag) parts.push("abnormal move flag active");
    if (risk.short_term_vol_shift >= 0.05) parts.push(`vol shift +${(risk.short_term_vol_shift * 100).toFixed(0)}%`);
    if (risk.high_importance_bearish_news_count_7d >= 1) parts.push(`${risk.high_importance_bearish_news_count_7d} high-importance bearish event${risk.high_importance_bearish_news_count_7d > 1 ? "s" : ""}`);
    if (signals.some((s) => s.signal_type === "before_earnings")) parts.push("earnings upcoming");
    if (signals.some((s) => s.signal_type === "before_weekend")) parts.push("pending event exposure");
    if (signals.some((s) => s.signal_type === "overnight_gap")) parts.push("overnight gap sensitivity");

    items.push({
      ticker: h.ticker,
      company_name: quote.company_name,
      urgency_score: urgency,
      reasons,
      why_now: parts.join(". ") + ".",
      risk_level: risk.risk_level,
      risk_trend: risk.risk_trend_7d,
    });
  }

  return items.sort((a, b) => b.urgency_score - a.urgency_score);
}

export function getTopStressOverview(
  holdings: PortfolioHolding[],
  limit: number = 3
): MarketStressItem[] {
  return computeStressOverview(holdings).slice(0, limit);
}
