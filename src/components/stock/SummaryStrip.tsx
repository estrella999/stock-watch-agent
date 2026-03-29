"use client";

import type { RiskProfile, RiskProtocol, ResearchBrief, StockCanonical, EventMonitoringState } from "@/types";
import { formatDateUTC } from "@/lib/marketTime";
import { enforceWordingPolicy } from "@/lib/wordingPolicy";
import { useLocale } from "@/i18n/context";
import type { Translations } from "@/i18n/types";
import { tRiskLevel, tRiskTrend } from "@/i18n/helpers";

interface SummaryStripProps {
  risk: RiskProfile;
  protocol: RiskProtocol;
  brief?: ResearchBrief;
  canonical?: StockCanonical;
  eventState?: EventMonitoringState;
}

export default function SummaryStrip({ risk, protocol, brief, canonical, eventState }: SummaryStripProps) {
  const { t } = useLocale();
  const wc = { eventState };
  const now = enforceWordingPolicy(buildNow(risk, t), wc);
  const whyStandsOut = enforceWordingPolicy(buildWhy(risk, protocol, t), wc);
  const needsChecking = enforceWordingPolicy(buildCheck(protocol, t, brief, canonical), wc);

  return (
    <div className="rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] px-4 py-3 flex flex-col gap-1.5">
      <Row label={t.summaryStrip.now} text={now} />
      <Row label={t.summaryStrip.whyStandsOut} text={whyStandsOut} />
      <Row label={t.summaryStrip.whatNeedsChecking} text={needsChecking} />
    </div>
  );
}

function Row({ label, text }: { label: string; text: string }) {
  return (
    <div className="flex items-start gap-2">
      <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wider text-[var(--color-primary)] bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20 rounded px-1.5 py-0.5 leading-tight mt-px w-auto text-left">
        {label}
      </span>
      <p className="text-xs text-[var(--color-text)] leading-relaxed">{text}</p>
    </div>
  );
}

function buildNow(risk: RiskProfile, t: Translations): string {
  const level = tRiskLevel(t, risk.risk_level);
  const trend = tRiskTrend(t, risk.risk_trend_7d);
  const abnormal = risk.abnormal_move_flag ? t.summaryStrip.withAbnormalPrice : "";
  return t.summaryStripExtra.riskSentence
    .replace("{level}", level)
    .replace("{score}", String(risk.risk_score))
    .replace("{trend}", trend)
    .replace("{abnormal}", abnormal);
}

function buildWhy(risk: RiskProfile, protocol: RiskProtocol, t: Translations): string {
  const parts: string[] = [];
  if (risk.risk_trend_7d === "rising") parts.push(t.summaryStrip.riskTrendRising);
  if (risk.abnormal_move_flag) parts.push(t.summaryStrip.abnormalMoveDetected);
  if (risk.high_importance_bearish_news_count_7d > 0)
    parts.push(`${risk.high_importance_bearish_news_count_7d}${t.summaryStrip.bearishEvents}`);
  if (protocol.protocol === "event_driven") parts.push(t.summaryStrip.upcomingEvent);
  if (protocol.protocol === "weekend_gap") parts.push(t.summaryStrip.weekendGapExposure);
  if (parts.length === 0) parts.push(t.summaryStrip.normalMonitoring);
  const joined = parts.join(", ");
  return joined.charAt(0).toUpperCase() + joined.slice(1) + ".";
}

function buildCheck(protocol: RiskProtocol, t: Translations, brief?: ResearchBrief, canonical?: StockCanonical): string {
  // Priority 1: LLM-generated check_summary from brief (Phase 2+)
  if (brief?.human_review_suggested && brief.check_summary) {
    return brief.check_summary;
  }
  // Priority 2: Rule-based fallback from canonical + protocol
  if (protocol.protocol === "event_driven" && canonical?.upcoming_events[0]) {
    const event = canonical.upcoming_events[0];
    return `${t.summaryStrip.reviewRiskBefore}${event.label}${t.summaryStrip.on}${formatDateUTC(event.date)}.`;
  }
  if (protocol.protocol === "weekend_gap") {
    return t.summaryStrip.watchEventUpdates;
  }
  if (protocol.protocol === "elevated") {
    const trend = canonical?.risk_trend_7d ?? "current";
    return `${t.summaryStrip.assessWhether}${trend === "rising" ? t.summaryStrip.risingRiskTrend : t.summaryStrip.currentRiskLevel}${t.summaryStrip.isStabilizing}`;
  }
  return t.summaryStrip.noImmediateAction;
}

