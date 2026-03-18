import type { Importance } from "@/types";

const config: Record<Importance, { className: string }> = {
  high: {
    className: "bg-risk-high/10 text-risk-high border-risk-high/25",
  },
  medium: {
    className: "bg-risk-medium/10 text-risk-medium border-risk-medium/25",
  },
  low: {
    className: "bg-slate-500/10 text-slate-400 border-slate-500/25",
  },
};

interface ImportanceBadgeProps {
  importance: Importance;
}

export default function ImportanceBadge({ importance }: ImportanceBadgeProps) {
  const { className } = config[importance];
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border ${className}`}
    >
      {importance.toUpperCase()}
    </span>
  );
}
