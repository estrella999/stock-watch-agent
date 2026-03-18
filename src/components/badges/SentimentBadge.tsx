import type { Sentiment } from "@/types";

const config: Record<Sentiment, { className: string }> = {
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
  const { className } = config[sentiment];
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border ${className}`}
    >
      {sentiment.charAt(0).toUpperCase() + sentiment.slice(1)}
    </span>
  );
}
