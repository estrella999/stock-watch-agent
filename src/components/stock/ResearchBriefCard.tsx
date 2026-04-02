"use client";

import { useState, useEffect } from "react";
import type { ResearchBrief, InvestorContext, RiskLevel, ProtocolLevel, ConfidenceLevel } from "@/types";
import SectionCard from "@/components/cards/SectionCard";
import EvidenceBlock from "@/components/shared/EvidenceBlock";
import { useLocale } from "@/i18n/context";
import { tSector } from "@/i18n/helpers";

interface ResearchBriefCardProps {
  brief: ResearchBrief;
  riskLevel: RiskLevel;
  protocol: ProtocolLevel;
  investorContext?: InvestorContext;
  sector?: string;
  source?: "generated" | "cache" | "mock" | "unavailable";
}

const confidenceColors: Record<ConfidenceLevel, string> = {
  high: "text-risk-low bg-risk-low/10 border-risk-low/25",
  medium: "text-risk-medium bg-risk-medium/10 border-risk-medium/25",
  low: "text-risk-high bg-risk-high/10 border-risk-high/25",
};

export default function ResearchBriefCard({
  brief,
  riskLevel,
  protocol,
  investorContext,
  sector,
  source,
}: ResearchBriefCardProps) {
  const { t } = useLocale();

  const confidenceBadge: Record<ConfidenceLevel, { label: string; color: string }> = {
    high: { label: t.researchSummary.highConfidence, color: confidenceColors.high },
    medium: { label: t.researchSummary.mediumConfidence, color: confidenceColors.medium },
    low: { label: t.researchSummary.lowConfidence, color: confidenceColors.low },
  };

  // Default expanded for higher-risk / event-driven; always collapsed for low-risk normal
  const isCalm = riskLevel === "low" && protocol === "normal";
  const shouldDefaultExpand = !isCalm && (riskLevel !== "low" || protocol === "event_driven" || protocol === "elevated");
  const [expanded, setExpanded] = useState(shouldDefaultExpand);

  // Collapse on mobile
  useEffect(() => {
    if (typeof window !== "undefined" && window.innerWidth < 640) {
      setExpanded(false);
    }
  }, []);

  // Runtime: plan alignment note
  const alignmentNote = computeAlignmentNote(brief.ticker, t, investorContext, sector);

  const conf = confidenceBadge[brief.overall_confidence];

  return (
    <SectionCard
      title={t.researchBrief.title}
      action={
        <div className="flex items-center gap-2">
          <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border ${conf.color}`}>
            {t.researchBrief.signal} {conf.label}
          </span>
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
          >
            {expanded ? t.researchBrief.collapse : t.researchBrief.expand}
          </button>
        </div>
      }
    >
      {/* Helper */}
      <p className="text-xs text-[var(--color-text-muted)] mb-3">
        {t.researchBrief.helperText}
        {source === "mock" && (
          <span className="text-[var(--color-text-muted)]/60"> {t.researchBrief.demoContent}</span>
        )}
        {source === "cache" && (
          <span className="text-[var(--color-text-muted)]/60"> {t.researchBrief.cached}</span>
        )}
      </p>

      {/* Thesis — always visible */}
      <div className="mb-3">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-primary)] block mb-1">
          {t.researchBrief.thesis}
        </span>
        <p className="text-sm text-[var(--color-text)] leading-relaxed">
          {brief.thesis}
        </p>
      </div>

      {/* Plan alignment note — runtime computed */}
      {alignmentNote && (
        <div className="rounded-lg px-3 py-2 bg-[var(--color-primary)]/5 border border-[var(--color-primary)]/15 text-xs mb-3">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-primary)] block mb-0.5">
            {t.researchBrief.planContext}
          </span>
          <p className="text-[var(--color-text-muted)] leading-relaxed">{alignmentNote}</p>
        </div>
      )}

      {/* Collapsible detail: Risks vs Catalysts — side by side */}
      {expanded && (
        <div className="animate-fade-in">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
            {/* Left: Risks */}
            <div className="rounded-xl border border-risk-high/20 overflow-hidden">
              <div className="px-3 py-1.5 bg-risk-high/5 border-b border-risk-high/10">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-risk-high">
                  {t.researchBrief.risks} ({(isCalm ? brief.risks.slice(0, 1) : brief.risks).length})
                </span>
              </div>
              <div className="p-3 flex flex-col gap-2">
                {(isCalm ? brief.risks.slice(0, 1) : brief.risks).map((risk, i) => (
                  <EvidenceBlock
                    key={i}
                    statement={risk.statement}
                    evidence={risk.evidence}
                    confidence={risk.confidence}
                  />
                ))}
                {brief.risks.length === 0 && (
                  <p className="text-xs text-[var(--color-text-muted)]">—</p>
                )}
              </div>
            </div>

            {/* Right: Catalysts */}
            <div className="rounded-xl border border-risk-low/20 overflow-hidden">
              <div className="px-3 py-1.5 bg-risk-low/5 border-b border-risk-low/10">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-risk-low">
                  {t.researchBrief.catalysts} ({(isCalm ? brief.catalysts.slice(0, 1) : brief.catalysts).length})
                </span>
              </div>
              <div className="p-3 flex flex-col gap-2">
                {(isCalm ? brief.catalysts.slice(0, 1) : brief.catalysts).map((cat, i) => (
                  <EvidenceBlock
                    key={i}
                    statement={cat.statement}
                    evidence={cat.evidence}
                    confidence={cat.confidence}
                  />
                ))}
                {brief.catalysts.length === 0 && (
                  <p className="text-xs text-[var(--color-text-muted)]">—</p>
                )}
              </div>
            </div>
          </div>

          {/* Human review flag */}
          {brief.human_review_suggested && (
            <div className="rounded-lg px-3 py-2 bg-risk-medium/5 border border-risk-medium/15 text-xs">
              <span className="font-medium text-risk-medium">{t.researchBrief.humanReview}</span>
              <span className="text-[var(--color-text-muted)]">{t.researchBrief.humanReviewDetail}</span>
            </div>
          )}
        </div>
      )}

      {/* Collapsed hint — thesis already shown above, so only show counts */}
      {!expanded && (
        <button
          onClick={() => setExpanded(true)}
          className="w-full text-left rounded-lg px-3 py-2 bg-[var(--color-surface-overlay)] border border-[var(--color-border)] hover:border-[var(--color-primary)]/30 transition-colors"
        >
          <p className="text-[10px] text-[var(--color-primary)]">
            {brief.risks.length} {t.researchBrief.risks} &middot;{" "}
            {brief.catalysts.length} {t.researchBrief.catalysts} &middot;{" "}
            {t.researchBrief.tapToExpand}
          </p>
        </button>
      )}

      {/* Guardrail */}
      <div className="mt-4 pt-3 border-t border-[var(--color-border)]">
        <p className="text-[10px] text-[var(--color-text-muted)]/60 leading-relaxed">
          {t.researchBrief.guardrail}
        </p>
      </div>
    </SectionCard>
  );
}

/**
 * Runtime: compute plan alignment note from investor context.
 */
function computeAlignmentNote(
  ticker: string,
  t: import("@/i18n/types").Translations,
  context?: InvestorContext,
  sector?: string
): string | null {
  if (!context || !sector) return null;

  const notes: string[] = [];

  // Restricted sector (critical — not shown elsewhere)
  if (context.restricted_sectors?.includes(sector)) {
    notes.push(`${tSector(t, sector)}${t.researchBrief.restrictedSector}`);
  }

  // Excluded ticker (critical — not shown elsewhere)
  if (context.excluded_tickers?.includes(ticker)) {
    notes.push(`${ticker}${t.researchBrief.excludedTicker}`);
  }

  // Horizon framing
  if (context.investment_horizon === "short") {
    notes.push(t.researchBrief.shortTermHorizon);
  } else if (context.investment_horizon === "long") {
    notes.push(t.researchBrief.longTermHorizon);
  }

  // Playbook style alignment
  if (context.playbook_style === "conservative_monitor") {
    notes.push(t.researchBrief.conservativeMonitoring);
  } else if (context.playbook_style === "long_term_compounder") {
    notes.push(t.researchBrief.longTermCompounder);
  }

  return notes.length > 0 ? notes.join(". ") + "." : null;
}
