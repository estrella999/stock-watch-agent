import type {
  StockCanonical,
  RiskProtocol,
  WhatChanged7d,
  TimeSensitiveSignal,
  ResearchBrief,
  StockDerivedFacts,
  EventMonitoringState,
} from "@/types";
import { isDeadlinePassed } from "@/lib/marketTime";

// ── Derivation ───────────────────────────────────────────────

export function deriveFacts(
  canonical: StockCanonical,
  previousScore7d: number | null,
  protocol: RiskProtocol,
  signals: TimeSensitiveSignal[],
  evalDate: Date,
  eventState?: EventMonitoringState
): StockDerivedFacts {
  const scoreDelta = previousScore7d !== null ? canonical.risk_score - previousScore7d : 0;

  // Filter out expired signals
  const activeSignals = signals.filter(
    (s) => !isDeadlinePassed(s.deadline, evalDate)
  );

  // Build trend explanation from computed values
  const trendParts: string[] = [];
  if (previousScore7d !== null) {
    if (scoreDelta === 0) {
      trendParts.push(`7-day score flat at ${canonical.risk_score}`);
    } else {
      trendParts.push(
        `7-day score ${scoreDelta > 0 ? "+" : ""}${scoreDelta} to ${canonical.risk_score} (from ${previousScore7d})`
      );
    }
  } else {
    trendParts.push(`Current score ${canonical.risk_score}`);
  }

  if (canonical.risk_trend_30d === "falling") {
    trendParts.push("30-day trend improving");
  } else if (canonical.risk_trend_30d === "rising") {
    trendParts.push("30-day trend worsening");
  } else {
    trendParts.push("30-day trend stable");
  }

  return {
    current_score: canonical.risk_score,
    current_level: canonical.risk_level,
    previous_score_7d: previousScore7d,
    score_delta_7d: scoreDelta,
    trend_7d: canonical.risk_trend_7d,
    trend_30d: canonical.risk_trend_30d,
    abnormal_move_flag: canonical.abnormal_move_flag,
    high_importance_bearish_count_7d: canonical.high_importance_bearish_news_count_7d,
    evaluation_date: evalDate.toISOString(),
    market_session: eventState?.market_session ?? "pre_market",
    next_review_text: protocol.next_review,
    active_signal_deadlines: activeSignals.map((s) => ({
      label: s.label,
      deadline: s.deadline,
      urgency: s.urgency,
    })),
    trend_explanation_derived: trendParts.join(". ") + ".",
  };
}

// ── Consistency validation ───────────────────────────────────

export interface ConsistencyError {
  module: string;
  field: string;
  expected: string;
  actual: string;
  severity: "blocking" | "warning";
}

export function validateConsistency(
  facts: StockDerivedFacts,
  whatChanged: WhatChanged7d,
  signals: TimeSensitiveSignal[],
  brief: ResearchBrief | null,
  evalDate: Date,
  eventState?: EventMonitoringState
): ConsistencyError[] {
  const errors: ConsistencyError[] = [];

  // 1. What Changed score delta must match derived score delta
  const scoreChangeItem = whatChanged.changes.find((c) => c.type === "risk_score");
  if (scoreChangeItem && facts.previous_score_7d !== null) {
    const deltaMatch = scoreChangeItem.description.match(/([+-]?\d+) to (\d+)/);
    if (deltaMatch) {
      const reportedDelta = parseInt(deltaMatch[1], 10);
      if (reportedDelta !== facts.score_delta_7d) {
        errors.push({
          module: "What Changed",
          field: "score_delta",
          expected: String(facts.score_delta_7d),
          actual: String(reportedDelta),
          severity: "blocking",
        });
      }
    }
  }

  // 2. Signal deadlines must not be in the past
  for (const signal of signals) {
    if (isDeadlinePassed(signal.deadline, evalDate)) {
      errors.push({
        module: "Time-Sensitive Signals",
        field: `deadline for "${signal.label}"`,
        expected: `after ${evalDate.toISOString()}`,
        actual: signal.deadline,
        severity: "blocking",
      });
    }
  }

  // 3. Brief score references must match derived facts
  if (brief) {
    const briefText = [
      brief.thesis,
      brief.what_changed_summary,
      ...brief.risks.flatMap((r) => [r.statement, ...r.evidence]),
      ...brief.catalysts.flatMap((c) => [c.statement, ...c.evidence]),
    ].join(" ");

    const scoreRefs = briefText.match(/(?:risk )?score\s+(?:of\s+)?(\d+)/gi);
    if (scoreRefs) {
      for (const ref of scoreRefs) {
        const num = parseInt(ref.match(/(\d+)/)![1], 10);
        if (num !== facts.current_score && num !== facts.previous_score_7d) {
          errors.push({
            module: "Research Brief",
            field: "score reference",
            expected: `${facts.current_score} or ${facts.previous_score_7d}`,
            actual: String(num),
            severity: "warning",
          });
        }
      }
    }
  }

  // 4. Signal "before earnings" must not exist if event deadline has passed
  if (eventState) {
    for (const signal of signals) {
      if (
        signal.signal_type === "before_earnings" &&
        eventState.event_deadline &&
        isDeadlinePassed(eventState.event_deadline, evalDate)
      ) {
        errors.push({
          module: "Time-Sensitive Signals",
          field: `"before earnings" with passed event deadline`,
          expected: "signal suppressed",
          actual: signal.label,
          severity: "blocking",
        });
      }
    }

    // 5. "before_close" signal must not exist without market_session_sensitive
    if (!eventState.market_session_sensitive) {
      for (const signal of signals) {
        if (signal.signal_type === "before_close") {
          errors.push({
            module: "Time-Sensitive Signals",
            field: `"before_close" without market session support`,
            expected: "signal suppressed",
            actual: signal.label,
            severity: "blocking",
          });
        }
      }
    }

    // 6. Protocol next_review must come from event state (not independently computed)
    if (eventState.next_review_date !== facts.next_review_text) {
      errors.push({
        module: "Risk Protocol",
        field: "next_review",
        expected: eventState.next_review_date,
        actual: facts.next_review_text,
        severity: "warning",
      });
    }
  }

  return errors;
}

/**
 * Filters out signals with expired deadlines.
 */
export function filterExpiredSignals(
  signals: TimeSensitiveSignal[],
  evalDate: Date
): TimeSensitiveSignal[] {
  return signals.filter((s) => !isDeadlinePassed(s.deadline, evalDate));
}
