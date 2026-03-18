import type {
  StockCanonical,
  EventMonitoringState,
  ProtocolLevel,
  SignalUrgency,
} from "@/types";
import {
  countTradingDays,
  getMarketSession,
  isNearWeekend,
  getNextMonday,
  getFridayClose,
  getTodayClose,
  formatDateUTC,
  parseEventDate,
} from "@/lib/marketTime";

/**
 * Computes the unified event monitoring state from canonical data.
 * This is the single shared model that protocol, signals, score context,
 * and summary strip all consume.
 */
export function computeEventState(
  canonical: StockCanonical,
  evalDate: Date
): EventMonitoringState {
  const c = canonical;

  // Find nearest upcoming event
  const nearestEvent = findNearestUpcomingEvent(c, evalDate);
  const hasEvent = nearestEvent !== null;

  let calendarDays: number | null = null;
  let tradingDays: number | null = null;
  if (hasEvent) {
    const eventDate = parseEventDate(nearestEvent!.date);
    calendarDays = Math.ceil(
      (eventDate.getTime() - evalDate.getTime()) / (24 * 60 * 60 * 1000)
    );
    tradingDays = countTradingDays(evalDate, eventDate);
  }

  const withinWatch = hasEvent && calendarDays !== null && calendarDays <= 7 && calendarDays >= 0;
  const isImminent = hasEvent && tradingDays !== null && tradingDays <= 2;
  const isBinary = hasEvent && nearestEvent!.type === "earnings";
  const marketSession = getMarketSession(evalDate);
  const nearWeekend = isNearWeekend(evalDate);

  // Protocol state — deterministic from risk + event
  const protocolState = determineProtocol(c, withinWatch, isBinary, nearWeekend);

  // Signal state — distinct from protocol
  // Immediate signal = event is imminent OR abnormal move + rising trend
  const immediateSignal =
    isImminent ||
    (c.abnormal_move_flag && c.risk_trend_7d === "rising");
  const signalUrgency: SignalUrgency | null = immediateSignal
    ? (isImminent && tradingDays !== null && tradingDays <= 1 ? "high" : "medium")
    : (c.abnormal_move_flag ? "high" : null);

  // Market session sensitivity — only true when there's a concrete reason
  const sessionSensitive =
    immediateSignal &&
    marketSession === "market_open" &&
    (isImminent || c.abnormal_move_flag);

  // Pre-compute all deadlines centrally — no module should compute these independently
  const eventDeadline = hasEvent ? `${nearestEvent!.date}T20:00:00Z` : null;
  const todayCloseDeadline = (sessionSensitive)
    ? getTodayClose(evalDate).toISOString()
    : null;
  const fridayCloseDeadline = nearWeekend
    ? getFridayClose(evalDate).toISOString()
    : null;
  const nextOpenDate = new Date(evalDate);
  nextOpenDate.setUTCDate(nextOpenDate.getUTCDate() + 1);
  nextOpenDate.setUTCHours(13, 30, 0, 0);
  const nextOpenDeadline = (c.abnormal_move_flag && c.risk_trend_7d === "rising")
    ? nextOpenDate.toISOString()
    : null;

  // Pre-compute countdown label
  let countdownLabel: string | null = null;
  if (hasEvent && tradingDays !== null) {
    countdownLabel = `${tradingDays} trading day${tradingDays !== 1 ? "s" : ""} until ${nearestEvent!.label}`;
  }

  // Next review
  const { required, reason, date } = computeNextReview(
    protocolState,
    nearestEvent,
    evalDate
  );

  return {
    has_upcoming_event: hasEvent,
    event_type: nearestEvent?.type ?? null,
    event_date: nearestEvent?.date ?? null,
    event_label: nearestEvent?.label ?? null,
    calendar_days_until_event: calendarDays,
    trading_days_until_event: tradingDays,
    event_within_watch_window: withinWatch,
    event_is_imminent: isImminent,
    event_is_binary: isBinary,
    immediate_signal_active: immediateSignal,
    signal_urgency: signalUrgency,
    market_session: marketSession,
    market_session_sensitive: sessionSensitive,
    is_near_weekend: nearWeekend,
    protocol_state: protocolState,
    event_deadline: eventDeadline,
    today_close_deadline: todayCloseDeadline,
    friday_close_deadline: fridayCloseDeadline,
    next_open_deadline: nextOpenDeadline,
    relative_countdown_label: countdownLabel,
    next_review_required: required,
    next_review_reason: reason,
    next_review_date: date,
  };
}

// ── Protocol determination ───────────────────────────────────

function determineProtocol(
  c: StockCanonical,
  withinWatch: boolean,
  isBinary: boolean,
  nearWeekend: boolean
): ProtocolLevel {
  if (
    c.risk_score >= 70 ||
    (c.risk_trend_7d === "rising" && c.risk_trend_30d === "rising") ||
    c.abnormal_move_flag
  ) {
    return "elevated";
  }
  if (withinWatch && isBinary) return "event_driven";
  if (nearWeekend && c.upcoming_events.length > 0 && c.risk_level !== "high") {
    return "weekend_gap";
  }
  if (withinWatch) return "event_driven";
  return "normal";
}

// ── Next review computation ──────────────────────────────────

function computeNextReview(
  protocol: ProtocolLevel,
  event: StockCanonical["upcoming_events"][0] | null,
  evalDate: Date
): { required: boolean; reason: string; date: string } {
  switch (protocol) {
    case "elevated":
      return {
        required: true,
        reason: "Elevated risk requires daily review",
        date: "Daily until risk trend stabilizes",
      };
    case "event_driven":
      return {
        required: true,
        reason: `Upcoming ${event?.label ?? "event"} requires pre-event review`,
        date: event
          ? `Before ${event.label} on ${formatDateUTC(event.date)} (pre-market)`
          : "Before next event",
      };
    case "weekend_gap":
      return {
        required: true,
        reason: `Pending ${event?.label ?? "event"} creates weekend gap exposure`,
        date: `Monday ${formatDateUTC(getNextMonday(evalDate))} pre-market`,
      };
    default:
      return {
        required: false,
        reason: "Standard monitoring cadence",
        date: `Monday ${formatDateUTC(getNextMonday(evalDate))} market open`,
      };
  }
}

// ── Helpers ──────────────────────────────────────────────────

function findNearestUpcomingEvent(c: StockCanonical, evalDate: Date) {
  let nearest: StockCanonical["upcoming_events"][0] | null = null;
  let nearestDist = Infinity;

  for (const event of c.upcoming_events) {
    const eventDate = parseEventDate(event.date);
    const dist = eventDate.getTime() - evalDate.getTime();
    if (dist >= 0 && dist < nearestDist) {
      nearest = event;
      nearestDist = dist;
    }
  }

  return nearest;
}
