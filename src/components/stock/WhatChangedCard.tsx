"use client";

import type { WhatChanged7d, ChangeImpact, ChangeType } from "@/types";
import SectionCard from "@/components/cards/SectionCard";
import { useLocale } from "@/i18n/context";

interface WhatChangedCardProps {
  data: WhatChanged7d;
}

const impactDot: Record<ChangeImpact, { color: string; symbol: string }> = {
  positive: { color: "bg-risk-low", symbol: "+" },
  negative: { color: "bg-risk-high", symbol: "-" },
  neutral: { color: "bg-[var(--color-neutral)]", symbol: "~" },
};

export default function WhatChangedCard({ data }: WhatChangedCardProps) {
  const { t, locale } = useLocale();

  const typeLabels: Record<ChangeType, string> = {
    risk_score: t.whatChanged.riskScore,
    news_event: t.whatChanged.newsEvent,
    price_move: t.whatChanged.priceMove,
    volatility: t.whatChanged.volatility,
    regulatory: t.whatChanged.regulatory,
    analyst: t.whatChanged.analyst,
  };

  // Filter out news_event — they're covered in the news section below
  const nonNewsChanges = data.changes.filter(c => c.type !== "news_event");

  if (nonNewsChanges.length === 0 && !data.summary) {
    return null; // Nothing unique to show — news section covers it
  }

  // Group: negative first, then positive, then neutral
  const sorted = [...nonNewsChanges].sort((a, b) => {
    const order: Record<ChangeImpact, number> = { negative: 0, positive: 1, neutral: 2 };
    return order[a.impact] - order[b.impact];
  });

  const negCount = nonNewsChanges.filter(c => c.impact === "negative").length;
  const posCount = nonNewsChanges.filter(c => c.impact === "positive").length;

  return (
    <SectionCard
      title={t.whatChanged.title}
      action={
        <div className="flex items-center gap-2 text-[10px]">
          {negCount > 0 && <span className="text-risk-high">{negCount} {locale === "zh" ? "负面" : "neg"}</span>}
          {posCount > 0 && <span className="text-risk-low">{posCount} {locale === "zh" ? "正面" : "pos"}</span>}
        </div>
      }
    >
      {/* Timeline-style change list */}
      <div className="flex flex-col">
        {sorted.map((change, i) => {
          const dot = impactDot[change.impact];
          const isLast = i === sorted.length - 1;
          return (
            <div key={i} className="flex gap-3">
              {/* Timeline line + dot */}
              <div className="flex flex-col items-center w-3 shrink-0">
                <div className={`w-2.5 h-2.5 rounded-full ${dot.color} shrink-0 mt-1`} />
                {!isLast && <div className="w-px flex-1 bg-[var(--color-border)]" />}
              </div>

              {/* Content */}
              <div className={`flex-1 min-w-0 ${isLast ? "pb-0" : "pb-3"}`}>
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-[10px] font-medium text-[var(--color-text-muted)]">
                    {typeLabels[change.type]}
                  </span>
                  <span className="text-[10px] text-[var(--color-text-muted)]/50">
                    {change.date}
                  </span>
                </div>
                <p className="text-xs text-[var(--color-text)] leading-relaxed">
                  {change.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </SectionCard>
  );
}
