import type { ResearchSummary, ConfidenceLevel } from "@/types";
import SectionCard from "./SectionCard";

interface ResearchSummaryCardProps {
  research: ResearchSummary;
}

const confidenceConfig: Record<ConfidenceLevel, { label: string; color: string }> = {
  high: { label: "High Confidence", color: "text-risk-low bg-risk-low/10 border-risk-low/25" },
  medium: { label: "Medium Confidence", color: "text-risk-medium bg-risk-medium/10 border-risk-medium/25" },
  low: { label: "Low Confidence", color: "text-risk-high bg-risk-high/10 border-risk-high/25" },
};

function Block({ title, content }: { title: string; content: string }) {
  return (
    <div>
      <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
        {title}
      </h3>
      <p className="text-sm text-slate-300 leading-relaxed">{content}</p>
    </div>
  );
}

export default function ResearchSummaryCard({
  research,
}: ResearchSummaryCardProps) {
  const conf = confidenceConfig[research.confidence];

  return (
    <SectionCard
      title="AI Research Summary"
      action={
        <div className="flex flex-col items-end gap-1">
          <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border ${conf.color}`}>
            Data Confidence: {conf.label.replace(" Confidence", "")}
          </span>
        </div>
      }
    >
      <div className="flex flex-col gap-4">
        <Block title="Business Overview" content={research.business_overview} />
        <Block
          title="Performance Snapshot"
          content={research.performance_snapshot}
        />
        <Block
          title="News & Events"
          content={research.news_events_summary}
        />

        {/* Confidence rationale with evidence */}
        {research.confidence !== "high" && (
          <div className={`rounded-lg px-3 py-2 border ${
            research.confidence === "medium"
              ? "bg-risk-medium/5 border-risk-medium/15"
              : "bg-risk-high/5 border-risk-high/15"
          }`}>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 block mb-0.5">
              Confidence Note
            </span>
            <p className="text-xs text-slate-400 leading-relaxed">
              {research.confidence_rationale}
            </p>
          </div>
        )}
      </div>
    </SectionCard>
  );
}
