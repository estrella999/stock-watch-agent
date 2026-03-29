"use client";

import type { RiskProfile, EventMonitoringState } from "@/types";
import { useLocale } from "@/i18n/context";
import type { Translations } from "@/i18n/types";

interface ScoreContextBlockProps {
  risk: RiskProfile;
  eventState: EventMonitoringState;
}

/**
 * Short bridge between summary strip and risk modules.
 * Explains why the score is at its current level and why review urgency may differ.
 * Uses the unified EventMonitoringState — not independent protocol/signal inference.
 */
export default function ScoreContextBlock({ risk, eventState }: ScoreContextBlockProps) {
  const { t } = useLocale();
  const line = buildContext(risk, eventState, t);
  if (!line) return null;

  return (
    <div className="rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] px-4 py-2.5">
      <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] block mb-0.5">
        {t.scoreContext.title}
      </span>
      <p className="text-xs text-[var(--color-text-muted)] leading-relaxed">{line}</p>
    </div>
  );
}

function buildContext(risk: RiskProfile, es: EventMonitoringState, t: Translations): string | null {
  if (es.protocol_state === "normal") return null;

  if (es.protocol_state === "event_driven" && risk.risk_level !== "high") {
    const whyNotHigher = risk.risk_trend_30d === "falling"
      ? t.scoreContext.longerTermImproving
      : t.scoreContext.signalsWithinRange;
    const eventDetail = es.event_label
      ? `${t.scoreContext.theUpcoming}${es.event_label}`
      : `${t.scoreContext.theUpcoming}${t.scoreContextExtra.pendingEvent}`;
    return `${t.scoreContext.riskRemains}${risk.risk_level}${t.scoreContext.ratherThanHigh}${whyNotHigher}${t.scoreContext.monitoringElevated}${eventDetail}${t.scoreContext.couldShiftScore}`;
  }

  if (es.protocol_state === "weekend_gap" && risk.risk_level === "low") {
    const eventDetail = es.event_label ?? t.scoreContextExtra.pendingEvent;
    return `${t.scoreContext.overallRiskLow}${eventDetail}${t.scoreContext.createsWeekendExposure}${t.scoreContext.protocolAddressesGap}`;
  }

  if (es.protocol_state === "elevated" && risk.risk_level === "medium") {
    return t.scoreContext.riskMediumOverall;
  }

  return null;
}
