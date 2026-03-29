/**
 * Market Data Service — provider-neutral interface for live stock data.
 *
 * Architecture:
 *   MarketDataProvider (interface)
 *     ├── AlphaVantageProvider (primary, requires ALPHA_VANTAGE_API_KEY)
 *     └── MockProvider (fallback, uses src/data/mock.ts)
 *
 * The pipeline calls getQuote() and getRiskMetrics() — never references
 * a specific provider. The service resolves the active provider at runtime.
 *
 * Server-side only. Do not import from client components.
 */
import type { StockQuote, RiskProfile, RiskTrend } from "@/types";
import { computeRiskScore, scoreToRiskLevel } from "@/lib/riskScoring";
import { mockQuotes, mockRiskProfiles } from "@/data/mock";

// ── Public types ─────────────────────────────────────────────

export type DataSource = "live" | "mock" | "mixed";

export interface QuoteResult {
  quote: StockQuote;
  dataSource: DataSource;
}

export interface RiskMetricsResult {
  metrics: RiskProfile;
  dataSource: DataSource;
}

export interface ProviderStatus {
  providerName: string;
  available: boolean;
  authConfigured: boolean;
  fallbackEnabled: boolean;
  error?: string;
}

// ── Provider interface ───────────────────────────────────────

interface MarketDataProvider {
  name: string;
  isConfigured(): boolean;
  fetchQuote(ticker: string): Promise<StockQuote>;
  fetchCompanyOverview(ticker: string): Promise<CompanyOverview | null>;
  checkHealth(): Promise<{ available: boolean; error?: string }>;
}

interface CompanyOverview {
  sector: string;
  industry: string;
  fiftyTwoWeekHigh: number;
  fiftyTwoWeekLow: number;
  fiftyDayMA: number;
  twoHundredDayMA: number;
}

// ── Alpha Vantage Provider ───────────────────────────────────

const AV_BASE = "https://www.alphavantage.co/query";

class AlphaVantageProvider implements MarketDataProvider {
  name = "Alpha Vantage";

  private getApiKey(): string | null {
    return process.env.ALPHA_VANTAGE_API_KEY ?? null;
  }

  isConfigured(): boolean {
    return !!this.getApiKey();
  }

  async fetchQuote(ticker: string): Promise<StockQuote> {
    const key = this.getApiKey();
    if (!key) throw new Error("ALPHA_VANTAGE_API_KEY not configured");

    const url = `${AV_BASE}?function=GLOBAL_QUOTE&symbol=${encodeURIComponent(ticker)}&apikey=${key}`;
    const res = await fetch(url, { signal: AbortSignal.timeout(10000) });

    if (!res.ok) {
      throw new Error(`Alpha Vantage returned ${res.status}: ${res.statusText}`);
    }

    const data = await res.json();

    // Check for API error messages
    if (data["Error Message"]) {
      throw new Error(`Alpha Vantage: ${data["Error Message"]}`);
    }
    if (data["Note"]) {
      throw new Error(`Alpha Vantage rate limit: ${data["Note"]}`);
    }
    if (data["Information"]) {
      throw new Error(`Alpha Vantage: ${data["Information"]}`);
    }

    const gq = data["Global Quote"];
    if (!gq || !gq["05. price"]) {
      throw new Error(`No quote data returned for ${ticker}`);
    }

    const price = parseFloat(gq["05. price"]);
    const prevClose = parseFloat(gq["08. previous close"]) || price;
    const changePercent = parseFloat(gq["10. change percent"]) || 0;

    return {
      ticker: ticker.toUpperCase(),
      company_name: ticker.toUpperCase(), // GLOBAL_QUOTE doesn't return name
      sector: "Unknown", // Will be enriched by OVERVIEW if available
      current_price: round2(price),
      perf_1d: round2(changePercent),
      perf_5d: round2(changePercent), // Approximation without historical
      perf_1m: 0,
      perf_1y: 0,
      updated_at: new Date().toISOString(),
    };
  }

  async fetchCompanyOverview(ticker: string): Promise<CompanyOverview | null> {
    const key = this.getApiKey();
    if (!key) return null;

    try {
      const url = `${AV_BASE}?function=OVERVIEW&symbol=${encodeURIComponent(ticker)}&apikey=${key}`;
      const res = await fetch(url, { signal: AbortSignal.timeout(10000) });
      if (!res.ok) return null;

      const data = await res.json();
      if (!data["Sector"]) return null;

      return {
        sector: data["Sector"] ?? "Unknown",
        industry: data["Industry"] ?? "Unknown",
        fiftyTwoWeekHigh: parseFloat(data["52WeekHigh"]) || 0,
        fiftyTwoWeekLow: parseFloat(data["52WeekLow"]) || 0,
        fiftyDayMA: parseFloat(data["50DayMovingAverage"]) || 0,
        twoHundredDayMA: parseFloat(data["200DayMovingAverage"]) || 0,
      };
    } catch {
      return null;
    }
  }

  async checkHealth(): Promise<{ available: boolean; error?: string }> {
    const key = this.getApiKey();
    if (!key) {
      return { available: false, error: "ALPHA_VANTAGE_API_KEY not set in environment" };
    }

    try {
      // Use IBM as test ticker (works with demo key too)
      const url = `${AV_BASE}?function=GLOBAL_QUOTE&symbol=IBM&apikey=${key}`;
      const res = await fetch(url, { signal: AbortSignal.timeout(10000) });
      if (!res.ok) {
        return { available: false, error: `HTTP ${res.status}: ${res.statusText}` };
      }

      const data = await res.json();
      if (data["Error Message"] || data["Note"] || data["Information"]) {
        const msg = data["Error Message"] || data["Note"] || data["Information"];
        return { available: false, error: String(msg).slice(0, 120) };
      }

      return { available: !!data["Global Quote"]?.["05. price"] };
    } catch (e) {
      return { available: false, error: e instanceof Error ? e.message : String(e) };
    }
  }
}

// ── Mock Provider ────────────────────────────────────────────

class MockProvider implements MarketDataProvider {
  name = "Mock (demo data)";

  isConfigured(): boolean {
    return true; // Always available
  }

  async fetchQuote(ticker: string): Promise<StockQuote> {
    const mock = mockQuotes[ticker.toUpperCase()];
    if (mock) return { ...mock };

    return {
      ticker: ticker.toUpperCase(),
      company_name: ticker.toUpperCase(),
      sector: "Unknown",
      current_price: 0,
      perf_1d: 0,
      perf_5d: 0,
      perf_1m: 0,
      perf_1y: 0,
      updated_at: new Date().toISOString(),
    };
  }

  async fetchCompanyOverview(_ticker: string): Promise<CompanyOverview | null> {
    return null;
  }

  async checkHealth(): Promise<{ available: boolean; error?: string }> {
    return { available: true };
  }
}

// ── Service singleton ────────────────────────────────────────

const primaryProvider = new AlphaVantageProvider();
const fallbackProvider = new MockProvider();

// ── Public API (provider-neutral) ────────────────────────────

/**
 * Fetch a stock quote. Tries primary provider, falls back to mock.
 */
export async function getQuote(ticker: string): Promise<QuoteResult> {
  // Try primary provider
  if (primaryProvider.isConfigured()) {
    try {
      const quote = await primaryProvider.fetchQuote(ticker);

      // Enrich with company overview (sector, industry, MAs)
      // Alpha Vantage rate-limits to 5 calls/min on free tier,
      // so we only call OVERVIEW if the quote succeeded
      try {
        const overview = await primaryProvider.fetchCompanyOverview(ticker);
        if (overview) {
          quote.company_name = quote.company_name === ticker.toUpperCase()
            ? ticker.toUpperCase() // OVERVIEW doesn't help with name either
            : quote.company_name;
          quote.sector = overview.sector;
          quote.theme = overview.industry;
          // Enrich perf_1m and perf_1y from moving averages
          if (overview.fiftyDayMA > 0) {
            quote.perf_1m = round2(((quote.current_price - overview.fiftyDayMA) / overview.fiftyDayMA) * 100);
          }
          if (overview.twoHundredDayMA > 0) {
            quote.perf_1y = round2(((quote.current_price - overview.twoHundredDayMA) / overview.twoHundredDayMA) * 100);
          }
        }
      } catch {
        // Overview enrichment is optional; quote is still valid
      }

      return { quote, dataSource: "live" };
    } catch (e) {
      console.warn(`[MarketData] Primary provider failed for ${ticker}:`, e instanceof Error ? e.message : e);
    }
  }

  // Fallback to mock
  const quote = await fallbackProvider.fetchQuote(ticker);
  return { quote, dataSource: "mock" };
}

/**
 * Compute risk metrics for a ticker. Tries live data, falls back to mock.
 */
export async function getRiskMetrics(
  ticker: string,
  newsNegCount7d: number = 0,
  newsHighBearishCount7d: number = 0
): Promise<RiskMetricsResult> {
  // Try primary provider for quote + overview
  if (primaryProvider.isConfigured()) {
    try {
      const overview = await primaryProvider.fetchCompanyOverview(ticker);
      if (overview && overview.fiftyTwoWeekHigh > 0) {
        return {
          metrics: buildRiskMetricsFromOverview(ticker, overview, newsNegCount7d, newsHighBearishCount7d),
          dataSource: "live",
        };
      }
    } catch (e) {
      console.warn(`[MarketData] Live risk metrics failed for ${ticker}:`, e instanceof Error ? e.message : e);
    }
  }

  // Fallback to mock
  return fallbackRiskMetrics(ticker);
}

function buildRiskMetricsFromOverview(
  ticker: string,
  ov: CompanyOverview,
  newsNeg: number,
  newsBearish: number
): RiskProfile {
  const range52 = ov.fiftyTwoWeekHigh - ov.fiftyTwoWeekLow;
  const mid52 = (ov.fiftyTwoWeekHigh + ov.fiftyTwoWeekLow) / 2;
  const volatility1y = mid52 > 0 ? range52 / mid52 / 2 : 0.25;

  // Approximate current price from 50d MA (best available without a separate quote call)
  const approxPrice = ov.fiftyDayMA > 0 ? ov.fiftyDayMA : mid52;
  const maxDrawdown = ov.fiftyTwoWeekHigh > 0
    ? (ov.fiftyTwoWeekHigh - approxPrice) / ov.fiftyTwoWeekHigh
    : 0;

  // Vol shift from distance between 50d and 200d MAs
  const maSpread = ov.twoHundredDayMA > 0
    ? Math.abs(ov.fiftyDayMA - ov.twoHundredDayMA) / ov.twoHundredDayMA
    : 0;

  const abnormalMove = maSpread > 0.15; // 50d MA diverged >15% from 200d

  const riskTrend7d = deriveTrend(approxPrice, ov.fiftyDayMA);
  const riskTrend30d = deriveTrend30d(approxPrice, ov.fiftyDayMA, ov.twoHundredDayMA);

  const riskInput = {
    volatility_1y: volatility1y,
    max_drawdown_1y: maxDrawdown * 100,
    short_term_vol_shift: Math.max(0, maSpread),
    negative_news_count_7d: newsNeg,
    high_importance_bearish_news_count_7d: newsBearish,
    abnormal_move_flag: abnormalMove,
  };

  const riskScore = computeRiskScore(riskInput);
  const riskLevel = scoreToRiskLevel(riskScore);

  return {
    ticker: ticker.toUpperCase(),
    volatility_1y: round4(volatility1y),
    max_drawdown_1y: round2(-maxDrawdown * 100),
    short_term_vol_shift: round4(Math.max(0, maSpread)),
    negative_news_count_7d: newsNeg,
    high_importance_bearish_news_count_7d: newsBearish,
    abnormal_move_flag: abnormalMove,
    risk_level: riskLevel,
    risk_score: riskScore,
    risk_trend_7d: riskTrend7d,
    risk_trend_30d: riskTrend30d,
    risk_rationale: `Live: vol~${round2(volatility1y * 100)}%, dd=${round2(maxDrawdown * 100)}% from 52w high`,
    trend_explanation: `Price ${approxPrice > ov.fiftyDayMA ? "above" : "below"} 50d MA`,
  };
}

function deriveTrend(price: number, avg50: number): RiskTrend {
  if (price < avg50 * 0.98) return "rising";
  if (price > avg50 * 1.02) return "falling";
  return "stable";
}

function deriveTrend30d(price: number, avg50: number, avg200: number): RiskTrend {
  if (price < avg50 && price < avg200) return "rising";
  if (price > avg50 && price > avg200) return "falling";
  return "stable";
}

function fallbackRiskMetrics(ticker: string): RiskMetricsResult {
  const mock = mockRiskProfiles[ticker.toUpperCase()];
  if (mock) {
    const riskScore = computeRiskScore(mock);
    const riskLevel = scoreToRiskLevel(riskScore);
    return {
      metrics: { ...mock, risk_score: riskScore, risk_level: riskLevel },
      dataSource: "mock",
    };
  }
  return {
    metrics: {
      ticker: ticker.toUpperCase(),
      volatility_1y: 0.2,
      max_drawdown_1y: -10,
      short_term_vol_shift: 0,
      negative_news_count_7d: 0,
      high_importance_bearish_news_count_7d: 0,
      abnormal_move_flag: false,
      risk_level: "low",
      risk_score: 10,
      risk_trend_7d: "stable",
      risk_trend_30d: "stable",
      risk_rationale: "Insufficient data — default low risk",
      trend_explanation: "No data available",
    },
    dataSource: "mock",
  };
}

// ── Provider status (for health endpoint) ────────────────────

export async function getProviderStatus(): Promise<ProviderStatus> {
  const health = await primaryProvider.checkHealth();
  return {
    providerName: primaryProvider.name,
    available: health.available,
    authConfigured: primaryProvider.isConfigured(),
    fallbackEnabled: true,
    error: health.error,
  };
}

// ── Helpers ──────────────────────────────────────────────────

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function round4(n: number): number {
  return Math.round(n * 10000) / 10000;
}
