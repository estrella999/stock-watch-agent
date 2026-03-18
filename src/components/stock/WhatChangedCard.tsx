import type { WhatChanged7d, ChangeImpact, ChangeType } from "@/types";
import SectionCard from "@/components/cards/SectionCard";

const impactConfig: Record<ChangeImpact, { icon: string; color: string }> = {
  positive: { icon: "+", color: "text-risk-low bg-risk-low/10 border-risk-low/25" },
  negative: { icon: "-", color: "text-risk-high bg-risk-high/10 border-risk-high/25" },
  neutral: { icon: "~", color: "text-slate-400 bg-slate-500/10 border-slate-500/25" },
};

const typeLabels: Record<ChangeType, string> = {
  risk_score: "Risk Score",
  news_event: "News Event",
  price_move: "Price Move",
  volatility: "Volatility",
  regulatory: "Regulatory",
  analyst: "Analyst",
};

interface WhatChangedCardProps {
  data: WhatChanged7d;
}

export default function WhatChangedCard({ data }: WhatChangedCardProps) {
  if (data.changes.length === 0) {
    return (
      <SectionCard title="What Changed in the Last 7 Days">
        <p className="text-xs text-slate-500 mb-4">
          Structured change log — data-sourced facts only, no interpretation or recommendations.
        </p>
        <p className="text-sm text-slate-500">
          No significant changes recorded in the last 7 days.
        </p>
      </SectionCard>
    );
  }

  return (
    <SectionCard
      title="What Changed in the Last 7 Days"
      action={
        <span className="text-xs text-slate-500">
          {data.changes.length} change{data.changes.length !== 1 ? "s" : ""}
        </span>
      }
    >
      {/* Helper line */}
      <p className="text-xs text-slate-500 mb-4">
        Structured change log — data-sourced facts only, no interpretation or recommendations.
      </p>

      {/* Change items */}
      <ul className="flex flex-col gap-2 mb-4">
        {data.changes.map((change, i) => {
          const impact = impactConfig[change.impact];
          return (
            <li
              key={i}
              className="flex items-start gap-3 rounded-lg px-3 py-2.5 bg-surface-overlay/50 border border-surface-border"
            >
              {/* Impact indicator */}
              <span
                className={`shrink-0 inline-flex items-center justify-center w-5 h-5 rounded text-xs font-bold border ${impact.color}`}
              >
                {impact.icon}
              </span>

              <div className="flex-1 min-w-0">
                {/* Type + date row */}
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                    {typeLabels[change.type]}
                  </span>
                  <span className="text-[10px] text-slate-600">
                    {change.date}
                  </span>
                </div>
                {/* Description */}
                <p className="text-sm text-slate-300 leading-relaxed">
                  {change.description}
                </p>
              </div>
            </li>
          );
        })}
      </ul>

      {/* 7D summary — factual only */}
      <div className="rounded-lg px-3 py-2.5 bg-surface-overlay/50 border border-surface-border">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 block mb-1">
          7-Day Summary
        </span>
        <p className="text-sm text-slate-400 leading-relaxed">
          {data.summary}
        </p>
      </div>
    </SectionCard>
  );
}
