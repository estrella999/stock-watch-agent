"use client";

import type { Importance } from "@/types";
import { useLocale } from "@/i18n/context";

const configClass: Record<Importance, { className: string }> = {
  high: {
    className: "bg-risk-high/10 text-risk-high border-risk-high/25",
  },
  medium: {
    className: "bg-risk-medium/10 text-risk-medium border-risk-medium/25",
  },
  low: {
    className: "bg-[var(--color-text-muted)]/10 text-[var(--color-text-muted)] border-[var(--color-text-muted)]/25",
  },
};

interface ImportanceBadgeProps {
  importance: Importance;
}

export default function ImportanceBadge({ importance }: ImportanceBadgeProps) {
  const { t } = useLocale();
  const { className } = configClass[importance];
  const labels: Record<Importance, string> = {
    high: t.importance.high,
    medium: t.importance.medium,
    low: t.importance.low,
  };

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border ${className}`}
    >
      {labels[importance]}
    </span>
  );
}
