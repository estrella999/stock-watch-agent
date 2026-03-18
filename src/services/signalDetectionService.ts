import type {
  StockCanonical,
  TimeSensitiveSignal,
  EventMonitoringState,
  SignalUrgency,
} from "@/types";
import { formatDateUTC } from "@/lib/marketTime";
import { enforceWordingPolicy, type WordingContext } from "@/lib/wordingPolicy";

/**
 * Detects time-sensitive signals from the unified EventMonitoringState.
 *
 * All deadlines and countdown values are READ from EventMonitoringState,
 * never computed independently. This prevents clock/deadline contradictions.
 */
export function detectSignals(
  canonical: StockCanonical,
  eventState: EventMonitoringState,
  _evalDate: Date // kept for interface compatibility; not used for date math
): TimeSensitiveSignal[] {
  const signals: TimeSensitiveSignal[] = [];
  const c = canonical;
  const es = eventState;
  const wc: WordingContext = { eventState: es };

  // 1. Before-earnings signal — only when binary event within 5 trading days
  if (
    es.has_upcoming_event &&
    es.event_is_binary &&
    es.trading_days_until_event !== null &&
    es.trading_days_until_event <= 5 &&
    es.event_deadline
  ) {
    const urgency: SignalUrgency = es.trading_days_until_event <= 2 ? "high" : "medium";
    signals.push({
      ticker: c.ticker,
      signal_type: "before_earnings",
      label: `Earnings ${formatDateUTC(es.event_date!)}`,
      description: enforceWordingPolicy(
        `${c.ticker} ${es.event_label} on ${formatDateUTC(es.event_date!)}.`,
        wc
      ),
      urgency,
      deadline: es.event_deadline,
      why_now: enforceWordingPolicy(
        `${es.relative_countdown_label ?? "Event approaching"}. Review risk exposure before the event window closes.`,
        wc
      ),
    });
  }

  // 2. Overnight gap signal — only when next_open_deadline is computed
  if (es.next_open_deadline) {
    signals.push({
      ticker: c.ticker,
      signal_type: "overnight_gap",
      label: "Overnight Gap Sensitivity",
      description: enforceWordingPolicy(
        `${c.ticker} has abnormal move flag active with +${(c.short_term_vol_shift * 100).toFixed(0)}% vol shift. Overnight news could amplify gap risk.`,
        wc
      ),
      urgency: "high",
      deadline: es.next_open_deadline,
      why_now: "Abnormal move flag active. Risk trend rising. Overnight headline risk elevated.",
    });
  }

  // 3. Before-weekend signal — only when friday_close_deadline is computed
  if (es.friday_close_deadline && (c.risk_score >= 50 || es.has_upcoming_event)) {
    const urgency: SignalUrgency =
      c.risk_score >= 70 ? "high" : c.risk_score >= 50 ? "medium" : "low";

    const reason = es.has_upcoming_event
      ? `${es.event_label} pending`
      : `Risk score ${c.risk_score}`;

    signals.push({
      ticker: c.ticker,
      signal_type: "before_weekend",
      label: `Weekend ${es.has_upcoming_event ? (es.event_type!.charAt(0).toUpperCase() + es.event_type!.slice(1)) : "Risk"} Watch`,
      description: enforceWordingPolicy(
        `${reason}. Weekend developments cannot be acted on until Monday.`,
        wc
      ),
      urgency,
      deadline: es.friday_close_deadline,
      why_now: enforceWordingPolicy(
        `Risk score ${c.risk_score}, ${c.risk_trend_7d} trend. ${es.has_upcoming_event ? "Pending event could produce weekend headlines." : "Elevated score warrants weekend awareness."}`,
        wc
      ),
    });
  }

  // 4. Pre-close signal — only when today_close_deadline is computed (market_session_sensitive)
  if (es.today_close_deadline) {
    const hasHighUrgency = signals.some((s) => s.urgency === "high");
    if (hasHighUrgency) {
      const highSignal = signals.find((s) => s.urgency === "high")!;
      signals.push({
        ticker: c.ticker,
        signal_type: "before_close",
        label: "Pre-Close Review",
        description: enforceWordingPolicy(
          `Consider reviewing ${c.ticker} risk exposure before market close given ${highSignal.label.toLowerCase()}.`,
          wc
        ),
        urgency: "medium",
        deadline: es.today_close_deadline,
        why_now: "High-urgency signal active. Last opportunity to assess before close.",
      });
    }
  }

  return signals;
}
