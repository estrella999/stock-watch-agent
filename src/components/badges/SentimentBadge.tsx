"use client";

import type { Sentiment } from "@/types";
import { useLocale } from "@/i18n/context";

interface SentimentBadgeProps {
  sentiment: Sentiment;
}

export default function SentimentBadge({ sentiment }: SentimentBadgeProps) {
  const { t } = useLocale();
  const labels: Record<Sentiment, string> = {
    bullish: t.sentiment.bullish,
    bearish: t.sentiment.bearish,
    neutral: t.sentiment.neutral,
  };

  const icons: Record<Sentiment, string> = {
    bullish: "↗",
    bearish: "↘",
    neutral: "→",
  };

  return (
    <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-medium bg-[var(--color-surface-overlay)] text-[var(--color-text-muted)] border border-[var(--color-border)]">
      <span>{icons[sentiment]}</span>
      {labels[sentiment]}
    </span>
  );
}
