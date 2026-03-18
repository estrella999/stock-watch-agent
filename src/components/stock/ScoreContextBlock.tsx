import type { RiskProfile, EventMonitoringState } from "@/types";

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
  const line = buildContext(risk, eventState);
  if (!line) return null;

  return (
    <div className="rounded-xl bg-surface-raised border border-surface-border px-4 py-2.5">
      <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 block mb-0.5">
        Score Context
      </span>
      <p className="text-xs text-slate-400 leading-relaxed">{line}</p>
    </div>
  );
}

function buildContext(risk: RiskProfile, es: EventMonitoringState): string | null {
  if (es.protocol_state === "normal") return null;

  if (es.protocol_state === "event_driven" && risk.risk_level !== "high") {
    const whyNotHigher = risk.risk_trend_30d === "falling"
      ? "longer-term risk trend is improving"
      : "current signals remain within range";
    const eventDetail = es.event_label
      ? `the upcoming ${es.event_label}`
      : "an upcoming event";
    return `Risk remains ${risk.risk_level} rather than high because ${whyNotHigher}. Monitoring is elevated because ${eventDetail} could materially shift the score.`;
  }

  if (es.protocol_state === "weekend_gap" && risk.risk_level === "low") {
    const eventDetail = es.event_label ?? "a pending event";
    return `Overall risk is low, but ${eventDetail} creates time-specific exposure over the weekend. The protocol addresses gap risk at the next open, not the underlying risk level.`;
  }

  if (es.protocol_state === "elevated" && risk.risk_level === "medium") {
    return "Risk is medium overall, but the combination of rising trend and recent negative events has pushed monitoring into elevated mode.";
  }

  return null;
}
