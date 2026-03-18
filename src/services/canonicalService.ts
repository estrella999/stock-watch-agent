import type {
  StockQuote,
  RiskProfile,
  NewsItem,
  UpcomingEvent,
  InvestorContext,
  StockCanonical,
} from "@/types";

/**
 * Assembles the canonical data object from available sources.
 * This is the single input for all downstream generators.
 */
export function assembleCanonical(
  quote: StockQuote,
  risk: RiskProfile,
  news: NewsItem[],
  events: UpcomingEvent[],
  investorContext: InvestorContext | null,
  portfolioWeight: number | null
): StockCanonical {
  return {
    ticker: quote.ticker,
    company_name: quote.company_name,
    sector: quote.sector,
    theme: quote.theme,
    current_price: quote.current_price,
    perf_1d: quote.perf_1d,
    perf_5d: quote.perf_5d,
    perf_1m: quote.perf_1m,
    perf_1y: quote.perf_1y,
    updated_at: quote.updated_at,
    risk_score: risk.risk_score,
    risk_level: risk.risk_level,
    risk_trend_7d: risk.risk_trend_7d,
    risk_trend_30d: risk.risk_trend_30d,
    volatility_1y: risk.volatility_1y,
    max_drawdown_1y: risk.max_drawdown_1y,
    short_term_vol_shift: risk.short_term_vol_shift,
    negative_news_count_7d: risk.negative_news_count_7d,
    high_importance_bearish_news_count_7d: risk.high_importance_bearish_news_count_7d,
    abnormal_move_flag: risk.abnormal_move_flag,
    news,
    upcoming_events: events,
    investor_context: investorContext,
    portfolio_weight: portfolioWeight,
  };
}
