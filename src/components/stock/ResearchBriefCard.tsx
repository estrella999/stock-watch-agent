"use client";

import { useState, useEffect } from "react";
import type { ResearchBrief, InvestorContext, RiskLevel, ProtocolLevel, ConfidenceLevel } from "@/types";
import SectionCard from "@/components/cards/SectionCard";
import EvidenceBlock from "@/components/shared/EvidenceBlock";

interface ResearchBriefCardProps {
  brief: ResearchBrief;
  riskLevel: RiskLevel;
  protocol: ProtocolLevel;
  investorContext?: InvestorContext;
  sector?: string;
  source?: "generated" | "cache" | "mock" | "unavailable";
}

const confidenceBadge: Record<ConfidenceLevel, { label: string; color: string }> = {
  high: { label: "High Confidence", color: "text-risk-low bg-risk-low/10 border-risk-low/25" },
  medium: { label: "Medium Confidence", color: "text-risk-medium bg-risk-medium/10 border-risk-medium/25" },
  low: { label: "Low Confidence", color: "text-risk-high bg-risk-high/10 border-risk-high/25" },
};

export default function ResearchBriefCard({
  brief,
  riskLevel,
  protocol,
  investorContext,
  sector,
  source,
}: ResearchBriefCardProps) {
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
  const alignmentNote = computeAlignmentNote(brief.ticker, investorContext, sector);

  const conf = confidenceBadge[brief.overall_confidence];

  return (
    <SectionCard
      title="Research Brief"
      action={
        <div className="flex items-center gap-2">
          <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border ${conf.color}`}>
            Signal: {conf.label.replace(" Confidence", "")}
          </span>
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
          >
            {expanded ? "Collapse" : "Expand"}
          </button>
        </div>
      }
    >
      {/* Helper */}
      <p className="text-xs text-slate-500 mb-3">
        Synthesized analyst prep note. Every conclusion is traceable to specific signals, metrics, or events.
        {source === "mock" && (
          <span className="text-slate-600"> (Demo content)</span>
        )}
        {source === "cache" && (
          <span className="text-slate-600"> (Cached)</span>
        )}
      </p>

      {/* Thesis — always visible */}
      <div className="mb-3">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-plan-light block mb-1">
          Thesis
        </span>
        <p className="text-sm text-slate-300 leading-relaxed">
          {brief.thesis}
        </p>
      </div>

      {/* Plan alignment note — runtime computed */}
      {alignmentNote && (
        <div className="rounded-lg px-3 py-2 bg-plan/5 border border-plan/15 text-xs mb-3">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-plan-light block mb-0.5">
            Plan Context
          </span>
          <p className="text-slate-400 leading-relaxed">{alignmentNote}</p>
        </div>
      )}

      {/* Collapsible detail sections */}
      {expanded && (
        <div className="flex flex-col gap-4 animate-fade-in">
          {/* Risks — show top 1 for calm stocks, all for others */}
          {brief.risks.length > 0 && (
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-risk-high/70 block mb-2">
                {isCalm ? "Top Risk" : `Risks (${brief.risks.length})`}
              </span>
              <div className="flex flex-col gap-2">
                {(isCalm ? brief.risks.slice(0, 1) : brief.risks).map((risk, i) => (
                  <EvidenceBlock
                    key={i}
                    statement={risk.statement}
                    evidence={risk.evidence}
                    confidence={risk.confidence}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Catalysts — show top 1 for calm stocks, all for others */}
          {brief.catalysts.length > 0 && (
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-risk-low/70 block mb-2">
                {isCalm ? "Top Catalyst" : `Catalysts (${brief.catalysts.length})`}
              </span>
              <div className="flex flex-col gap-2">
                {(isCalm ? brief.catalysts.slice(0, 1) : brief.catalysts).map((cat, i) => (
                  <EvidenceBlock
                    key={i}
                    statement={cat.statement}
                    evidence={cat.evidence}
                    confidence={cat.confidence}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Human review flag */}
          {brief.human_review_suggested && (
            <div className="rounded-lg px-3 py-2 bg-risk-medium/5 border border-risk-medium/15 text-xs">
              <span className="font-medium text-risk-medium">Analyst review suggested</span>
              <span className="text-slate-400"> — this brief contains signals that benefit from human judgment before any action.</span>
            </div>
          )}
        </div>
      )}

      {/* Collapsed hint — thesis already shown above, so only show counts */}
      {!expanded && (
        <button
          onClick={() => setExpanded(true)}
          className="w-full text-left rounded-lg px-3 py-2 bg-surface-overlay/50 border border-surface-border hover:border-accent/30 transition-colors"
        >
          <p className="text-[10px] text-accent">
            {brief.risks.length} risk{brief.risks.length !== 1 ? "s" : ""} &middot;{" "}
            {brief.catalysts.length} catalyst{brief.catalysts.length !== 1 ? "s" : ""} &middot;{" "}
            Tap to expand
          </p>
        </button>
      )}

      {/* Guardrail */}
      <div className="mt-4 pt-3 border-t border-surface-border">
        <p className="text-[10px] text-slate-600 leading-relaxed">
          This brief is generated from aggregated signals. It does not constitute investment advice or a recommendation to buy, hold, or sell.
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
  context?: InvestorContext,
  sector?: string
): string | null {
  if (!context || !sector) return null;

  const notes: string[] = [];

  // Restricted sector (critical — not shown elsewhere)
  if (context.restricted_sectors?.includes(sector)) {
    notes.push(`${sector} is restricted in your plan — review position`);
  }

  // Excluded ticker (critical — not shown elsewhere)
  if (context.excluded_tickers?.includes(ticker)) {
    notes.push(`${ticker} is on your exclusion list`);
  }

  // Horizon framing
  if (context.investment_horizon === "short") {
    notes.push("Short-term horizon — near-term catalysts and risks are prioritized");
  } else if (context.investment_horizon === "long") {
    notes.push("Long-term horizon — structural risks matter more than short-term volatility");
  }

  // Playbook style alignment
  if (context.playbook_style === "conservative_monitor") {
    notes.push("Conservative monitoring active — elevated protocols trigger at lower thresholds");
  } else if (context.playbook_style === "long_term_compounder") {
    notes.push("Long-term compounder lens — focus on durable competitive advantages over momentum");
  }

  return notes.length > 0 ? notes.join(". ") + "." : null;
}
