"use client";

import type { Sentiment } from "@/types";
import { useLocale } from "@/i18n/context";

const configClass: Record<Sentiment, { className: string }> = {
  bullish: {
    className: "bg-sentiment-bullish/15 text-sentiment-bullish border-sentiment-bullish/30",
  },
  bearish: {
    className: "bg-sentiment-bearish/15 text-sentiment-bearish border-sentiment-bearish/30",
  },
  neutral: {
    className: "bg-sentiment-neutral/15 text-sentiment-neutral border-sentiment-neutral/30",
  },
};

interface SentimentBadgeProps {
  sentiment: Sentiment;
}

export default function SentimentBadge({ sentiment }: SentimentBadgeProps) {
  const { t } = useLocale();
  const { className } = configClass[sentiment];
  const labels: Record<Sentiment, string> = {
    bullish: t.sentiment.bullish,
    bearish: t.sentiment.bearish,
    neutral: t.sentiment.neutral,
  };

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border ${className}`}
    >
      {labels[sentiment]}
    </span>
  );
}
