"use client";

import type { ResearchSummary, ConfidenceLevel } from "@/types";
import SectionCard from "./SectionCard";
import { useLocale } from "@/i18n/context";

interface ResearchSummaryCardProps {
  research: ResearchSummary;
}

const confidenceColors: Record<ConfidenceLevel, string> = {
  high: "text-risk-low bg-risk-low/10 border-risk-low/25",
  medium: "text-risk-medium bg-risk-medium/10 border-risk-medium/25",
  low: "text-risk-high bg-risk-high/10 border-risk-high/25",
};

function Block({ title, content }: { title: string; content: string }) {
  return (
    <div>
      <h3 className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-1">
        {title}
      </h3>
      <p className="text-sm text-[var(--color-text)] leading-relaxed">{content}</p>
    </div>
  );
}

export default function ResearchSummaryCard({
  research,
}: ResearchSummaryCardProps) {
  const { t } = useLocale();

  const confidenceConfig: Record<ConfidenceLevel, { label: string; color: string }> = {
    high: { label: t.researchSummary.highConfidence, color: confidenceColors.high },
    medium: { label: t.researchSummary.mediumConfidence, color: confidenceColors.medium },
    low: { label: t.researchSummary.lowConfidence, color: confidenceColors.low },
  };

  const conf = confidenceConfig[research.confidence];

  return (
    <SectionCard
      title={t.researchSummary.title}
      action={
        <div className="flex flex-col items-end gap-1">
          <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border ${conf.color}`}>
            {t.researchSummary.dataConfidence} {conf.label}
          </span>
        </div>
      }
    >
      <div className="flex flex-col gap-4">
        <Block title={t.researchSummary.businessOverview} content={research.business_overview} />
        <Block
          title={t.researchSummary.performanceSnapshot}
          content={research.performance_snapshot}
        />
        <Block
          title={t.researchSummary.newsEvents}
          content={research.news_events_summary}
        />

        {/* Confidence rationale with evidence */}
        {research.confidence !== "high" && (
          <div className={`rounded-lg px-3 py-2 border ${
            research.confidence === "medium"
              ? "bg-risk-medium/5 border-risk-medium/15"
              : "bg-risk-high/5 border-risk-high/15"
          }`}>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] block mb-0.5">
              {t.researchSummary.confidenceNote}
            </span>
            <p className="text-xs text-[var(--color-text-muted)] leading-relaxed">
              {research.confidence_rationale}
            </p>
          </div>
        )}
      </div>
    </SectionCard>
  );
}
