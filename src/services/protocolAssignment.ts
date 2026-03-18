import type { RiskProtocol, StockCanonical, EventMonitoringState } from "@/types";
import { enforceWordingPolicy, type WordingContext } from "@/lib/wordingPolicy";

/**
 * Builds a RiskProtocol from the unified EventMonitoringState.
 * The protocol level is already determined in EventMonitoringState —
 * this function only generates the text fields.
 */
export function buildProtocol(
  canonical: StockCanonical,
  eventState: EventMonitoringState
): RiskProtocol {
  const wordingCtx: WordingContext = { eventState };

  switch (eventState.protocol_state) {
    case "elevated":
      return buildElevated(canonical, eventState, wordingCtx);
    case "event_driven":
      return buildEventDriven(canonical, eventState, wordingCtx);
    case "weekend_gap":
      return buildWeekendGap(canonical, eventState, wordingCtx);
    default:
      return buildNormal(canonical, eventState, wordingCtx);
  }
}

function buildElevated(
  c: StockCanonical,
  es: EventMonitoringState,
  wc: WordingContext
): RiskProtocol {
  const triggers: string[] = [];
  if (c.risk_score >= 70) triggers.push(`score ${c.risk_score}`);
  if (c.risk_trend_7d === "rising" && c.risk_trend_30d === "rising")
    triggers.push("rising trend on 7D and 30D");
  if (c.abnormal_move_flag) triggers.push("abnormal move flag");

  return {
    ticker: c.ticker,
    protocol: "elevated",
    label: "Elevated Risk Monitoring",
    trigger_condition:
      "Risk score ≥ 70 OR risk trend rising on 7D AND 30D OR abnormal move flag active",
    why_triggered_now: `Triggered by ${triggers.join(", ")}.`,
    suggested_action: enforceWordingPolicy(
      "Elevated review frequency recommended. Review risk exposure relative to portfolio and assess whether current allocation aligns with risk tolerance.",
      wc
    ),
    next_review: es.next_review_date,
  };
}

function buildEventDriven(
  c: StockCanonical,
  es: EventMonitoringState,
  wc: WordingContext
): RiskProtocol {
  return {
    ticker: c.ticker,
    protocol: "event_driven",
    label: "Event-Driven Watch",
    trigger_condition:
      "Upcoming event within 7 days with potential to shift risk profile",
    why_triggered_now: `Upcoming ${es.event_label} on ${es.next_review_date.match(/on (.+?)(?:\s*\(|$)/)?.[1] ?? es.event_date} within event-watch threshold.`,
    suggested_action: enforceWordingPolicy(
      `Review risk exposure relative to event. Current risk trend is ${c.risk_trend_7d} — event outcome could materially shift the score.`,
      wc
    ),
    next_review: es.next_review_date,
  };
}

function buildWeekendGap(
  c: StockCanonical,
  es: EventMonitoringState,
  wc: WordingContext
): RiskProtocol {
  return {
    ticker: c.ticker,
    protocol: "weekend_gap",
    label: "Weekend Gap Caution",
    trigger_condition:
      "Thursday/Friday close with pending non-earnings event that could cause Monday gap",
    why_triggered_now: `Pending ${es.event_label} with weekend gap exposure.`,
    suggested_action: enforceWordingPolicy(
      `Note pending ${es.event_label} status. No immediate action needed given ${c.risk_level} risk, but monitor for potential Monday gap.`,
      wc
    ),
    next_review: es.next_review_date,
  };
}

function buildNormal(
  c: StockCanonical,
  es: EventMonitoringState,
  wc: WordingContext
): RiskProtocol {
  return {
    ticker: c.ticker,
    protocol: "normal",
    label: "Normal Monitoring",
    trigger_condition:
      "No elevated risk signals, no pending high-impact events",
    why_triggered_now: `Score ${c.risk_score}, ${c.risk_trend_7d} trends, no pending high-impact events.`,
    suggested_action: enforceWordingPolicy(
      "Continue standard monitoring cadence. No review action required at this time.",
      wc
    ),
    next_review: es.next_review_date,
  };
}
