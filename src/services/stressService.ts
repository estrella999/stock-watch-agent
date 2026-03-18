import type {
  MarketStressItem,
  StressReason,
  PortfolioHolding,
  RiskProfile,
  TimeSensitiveSignal,
} from "@/types";
import {
  mockRiskProfiles,
  mockQuotes,
  mockTimeSensitiveSignals,
} from "@/data/mock";

/**
 * Computes market stress items from portfolio holdings.
 *
 * Ranking logic:
 * 1. Urgency score is a weighted composite — NOT raw risk score.
 * 2. Multiple active risk factors (rising trend, bearish events, time signals)
 *    compound to produce higher urgency than any single factor.
 * 3. A medium-risk stock with an active trend change + bearish event can
 *    outrank a higher-risk stock with only an upcoming event and no trend shift.
 *
 * Components:
 *   base:         risk_score * 0.3   (0–30 pts)
 *   trend_boost:  +20 if 7D rising
 *   abnormal:     +15 if abnormal move flag
 *   bearish_news: +15 if high-importance bearish count ≥ 1
 *   time_signal:  +20 if any high-urgency signal, +10 if medium
 *   vol_shift:    +10 if short_term_vol_shift ≥ 0.08
 *
 * Max theoretical: 100 (capped). Items below 20 urgency are filtered out.
 *
 * Expected ranking with default mock data:
 *   TSLA: 100 (base 23 + rising 20 + abnormal 15 + bearish 15 + high signal 20 + vol 10, capped)
 *   META:  61 (base 16 + rising 20 + bearish 15 + medium signal 10)
 *   NVDA:  34 (base 14 + high signal 20)
 *   AAPL:   8 → filtered (no stress reasons)
 *   MSFT:   5 → filtered (no stress reasons)
 */
export function computeStressItems(
  holdings: PortfolioHolding[]
): MarketStressItem[] {
  const items: MarketStressItem[] = [];

  for (const h of holdings) {
    const risk = mockRiskProfiles[h.ticker];
    const quote = mockQuotes[h.ticker];
    const signals = mockTimeSensitiveSignals[h.ticker] ?? [];

    if (!risk || !quote) continue;

    const reasons: StressReason[] = [];
    let urgency = 0;

    // Base risk contribution (0-30)
    urgency += risk.risk_score * 0.3;

    // Rising trend boost
    if (risk.risk_trend_7d === "rising") {
      urgency += 20;
      reasons.push("risk_rising");
    }

    // Abnormal move
    if (risk.abnormal_move_flag) {
      urgency += 15;
      reasons.push("abnormal_move");
    }

    // High-importance bearish news
    if (risk.high_importance_bearish_news_count_7d >= 1) {
      urgency += 15;
      reasons.push("high_bearish_event");
    }

    // Time-sensitive signal boost
    const hasHighSignal = signals.some((s) => s.urgency === "high");
    const hasMediumSignal = signals.some((s) => s.urgency === "medium");
    if (hasHighSignal) {
      urgency += 20;
      // Determine if it's weekend or event exposure
      const hasWeekend = signals.some(
        (s) => s.signal_type === "before_weekend" && s.urgency === "high"
      );
      const hasEvent = signals.some(
        (s) =>
          (s.signal_type === "before_earnings" ||
            s.signal_type === "overnight_gap") &&
          s.urgency === "high"
      );
      if (hasWeekend) reasons.push("weekend_exposure");
      if (hasEvent) reasons.push("event_exposure");
    } else if (hasMediumSignal) {
      urgency += 10;
      const hasWeekend = signals.some(
        (s) => s.signal_type === "before_weekend" && s.urgency === "medium"
      );
      const hasEvent = signals.some(
        (s) =>
          (s.signal_type === "before_earnings" ||
            s.signal_type === "overnight_gap") &&
          s.urgency === "medium"
      );
      if (hasWeekend) reasons.push("weekend_exposure");
      if (hasEvent) reasons.push("event_exposure");
    }

    // Vol shift boost
    if (risk.short_term_vol_shift >= 0.08) {
      urgency += 10;
    }

    // Cap at 100
    urgency = Math.min(100, Math.round(urgency));

    // Filter out non-stressed items
    if (urgency < 20 || reasons.length === 0) continue;

    // Build "why now" — always data-linked, never vague
    const whyNow = buildWhyNow(risk, signals);

    items.push({
      ticker: h.ticker,
      company_name: quote.company_name,
      urgency_score: urgency,
      reasons,
      why_now: whyNow,
      risk_level: risk.risk_level,
      risk_trend: risk.risk_trend_7d,
    });
  }

  // Sort by urgency descending
  return items.sort((a, b) => b.urgency_score - a.urgency_score);
}

function buildWhyNow(
  risk: RiskProfile,
  signals: TimeSensitiveSignal[]
): string {
  const parts: string[] = [];

  // Risk score change
  if (risk.risk_trend_7d === "rising") {
    parts.push(`7D risk trend rising (score ${risk.risk_score})`);
  }

  // Abnormal move
  if (risk.abnormal_move_flag) {
    parts.push("abnormal move flag active");
  }

  // Vol shift
  if (risk.short_term_vol_shift >= 0.05) {
    parts.push(
      `vol shift +${(risk.short_term_vol_shift * 100).toFixed(0)}%`
    );
  }

  // Bearish news
  if (risk.high_importance_bearish_news_count_7d >= 1) {
    parts.push(
      `${risk.high_importance_bearish_news_count_7d} high-importance bearish event${risk.high_importance_bearish_news_count_7d > 1 ? "s" : ""}`
    );
  }

  // Time-sensitive signals — pick the most urgent
  const highSignals = signals.filter((s) => s.urgency === "high");
  const medSignals = signals.filter((s) => s.urgency === "medium");
  const topSignal = highSignals[0] ?? medSignals[0];
  if (topSignal) {
    if (topSignal.signal_type === "before_earnings") {
      parts.push("earnings upcoming");
    } else if (topSignal.signal_type === "before_weekend") {
      parts.push("weekend exposure");
    } else if (topSignal.signal_type === "overnight_gap") {
      parts.push("overnight gap sensitivity");
    } else if (topSignal.signal_type === "before_close") {
      parts.push("pre-close review window");
    }
  }

  return parts.join(". ") + ".";
}

/**
 * Returns the top N stress items for a concise panel (e.g., home page).
 */
export function getTopStressItems(
  holdings: PortfolioHolding[],
  limit: number = 3
): MarketStressItem[] {
  return computeStressItems(holdings).slice(0, limit);
}
