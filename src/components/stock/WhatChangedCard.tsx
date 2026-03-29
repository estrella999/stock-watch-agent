"use client";

import type { WhatChanged7d, ChangeImpact, ChangeType } from "@/types";
import SectionCard from "@/components/cards/SectionCard";
import { useLocale } from "@/i18n/context";

const impactConfig: Record<ChangeImpact, { icon: string; color: string }> = {
  positive: { icon: "+", color: "text-risk-low bg-risk-low/10 border-risk-low/25" },
  negative: { icon: "-", color: "text-risk-high bg-risk-high/10 border-risk-high/25" },
  neutral: { icon: "~", color: "text-[var(--color-text-muted)] bg-[var(--color-neutral)]/10 border-[var(--color-neutral)]/25" },
};

interface WhatChangedCardProps {
  data: WhatChanged7d;
}

export default function WhatChangedCard({ data }: WhatChangedCardProps) {
  const { t } = useLocale();

  const typeLabels: Record<ChangeType, string> = {
    risk_score: t.whatChanged.riskScore,
    news_event: t.whatChanged.newsEvent,
    price_move: t.whatChanged.priceMove,
    volatility: t.whatChanged.volatility,
    regulatory: t.whatChanged.regulatory,
    analyst: t.whatChanged.analyst,
  };
  if (data.changes.length === 0) {
    return (
      <SectionCard title={t.whatChanged.title}>
        <p className="text-xs text-[var(--color-text-muted)] mb-4">
          {t.whatChanged.helperText}
        </p>
        <p className="text-sm text-[var(--color-text-muted)]">
          {t.whatChanged.noChanges}
        </p>
      </SectionCard>
    );
  }

  return (
    <SectionCard
      title={t.whatChanged.title}
      action={
        <span className="text-xs text-[var(--color-text-muted)]">
          {data.changes.length} {t.whatChanged.changes}
        </span>
      }
    >
      {/* Helper line */}
      <p className="text-xs text-[var(--color-text-muted)] mb-4">
        {t.whatChanged.helperText}
      </p>

      {/* Change items */}
      <ul className="flex flex-col gap-2 mb-4">
        {data.changes.map((change, i) => {
          const impact = impactConfig[change.impact];
          return (
            <li
              key={i}
              className="flex items-start gap-3 rounded-lg px-3 py-2.5 bg-[var(--color-surface-overlay)] border border-[var(--color-border)]"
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
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                    {typeLabels[change.type]}
                  </span>
                  <span className="text-[10px] text-[var(--color-text-muted)]/60">
                    {change.date}
                  </span>
                </div>
                {/* Description */}
                <p className="text-sm text-[var(--color-text)] leading-relaxed">
                  {change.description}
                </p>
              </div>
            </li>
          );
        })}
      </ul>

      {/* 7D summary — factual only */}
      <div className="rounded-lg px-3 py-2.5 bg-[var(--color-surface-overlay)] border border-[var(--color-border)]">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] block mb-1">
          {t.whatChanged.summary7d}
        </span>
        <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
          {data.summary}
        </p>
      </div>
    </SectionCard>
  );
}
