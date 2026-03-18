import type { RiskProfile, RiskProtocol, ResearchBrief, StockCanonical, EventMonitoringState } from "@/types";
import { formatDateUTC } from "@/lib/marketTime";
import { enforceWordingPolicy } from "@/lib/wordingPolicy";

interface SummaryStripProps {
  risk: RiskProfile;
  protocol: RiskProtocol;
  brief?: ResearchBrief;
  canonical?: StockCanonical;
  eventState?: EventMonitoringState;
}

export default function SummaryStrip({ risk, protocol, brief, canonical, eventState }: SummaryStripProps) {
  const wc = { eventState };
  const now = enforceWordingPolicy(buildNow(risk), wc);
  const whyStandsOut = enforceWordingPolicy(buildWhy(risk, protocol), wc);
  const needsChecking = enforceWordingPolicy(buildCheck(protocol, brief, canonical), wc);

  return (
    <div className="rounded-xl bg-surface-raised border border-surface-border px-4 py-3 flex flex-col gap-1.5">
      <Row label="Now" text={now} />
      <Row label="Why it stands out" text={whyStandsOut} />
      <Row label="What needs checking" text={needsChecking} />
    </div>
  );
}

function Row({ label, text }: { label: string; text: string }) {
  return (
    <div className="flex items-start gap-2">
      <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wider text-accent bg-accent/10 border border-accent/20 rounded px-1.5 py-0.5 leading-tight mt-px w-auto text-left">
        {label}
      </span>
      <p className="text-xs text-slate-300 leading-relaxed">{text}</p>
    </div>
  );
}

function buildNow(risk: RiskProfile): string {
  const level = risk.risk_level.charAt(0).toUpperCase() + risk.risk_level.slice(1);
  const trend = risk.risk_trend_7d;
  const abnormal = risk.abnormal_move_flag ? " with abnormal price action" : "";
  return `${level} risk (score ${risk.risk_score}), ${trend} trend${abnormal}.`;
}

function buildWhy(risk: RiskProfile, protocol: RiskProtocol): string {
  const parts: string[] = [];
  if (risk.risk_trend_7d === "rising") parts.push("risk trend is rising");
  if (risk.abnormal_move_flag) parts.push("abnormal move detected");
  if (risk.high_importance_bearish_news_count_7d > 0)
    parts.push(`${risk.high_importance_bearish_news_count_7d} high-importance bearish event${risk.high_importance_bearish_news_count_7d > 1 ? "s" : ""}`);
  if (protocol.protocol === "event_driven") parts.push("upcoming event could shift risk profile");
  if (protocol.protocol === "weekend_gap") parts.push("pending event creates limited weekend/gap exposure");
  if (parts.length === 0) parts.push("within normal monitoring parameters");
  const joined = parts.join(", ");
  return joined.charAt(0).toUpperCase() + joined.slice(1) + ".";
}

function buildCheck(protocol: RiskProtocol, brief?: ResearchBrief, canonical?: StockCanonical): string {
  // Priority 1: LLM-generated check_summary from brief (Phase 2+)
  if (brief?.human_review_suggested && brief.check_summary) {
    return brief.check_summary;
  }
  // Priority 2: Rule-based fallback from canonical + protocol
  if (protocol.protocol === "event_driven" && canonical?.upcoming_events[0]) {
    const event = canonical.upcoming_events[0];
    return `Review risk exposure before ${event.label} on ${formatDateUTC(event.date)}.`;
  }
  if (protocol.protocol === "weekend_gap") {
    return "Watch for any event updates that could affect Monday's open.";
  }
  if (protocol.protocol === "elevated") {
    const trend = canonical?.risk_trend_7d ?? "current";
    return `Assess whether ${trend === "rising" ? "rising risk trend" : "current risk level"} is stabilizing.`;
  }
  return "No immediate review action required.";
}

