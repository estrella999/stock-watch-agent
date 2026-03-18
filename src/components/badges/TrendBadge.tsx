import type { RiskTrend } from "@/types";

const config: Record<RiskTrend, { icon: string; label: string; className: string }> = {
  rising: {
    icon: "\u2191",
    label: "Rising",
    className: "bg-trend-rising/15 text-trend-rising border-trend-rising/30",
  },
  stable: {
    icon: "\u2192",
    label: "Stable",
    className: "bg-trend-stable/15 text-trend-stable border-trend-stable/30",
  },
  falling: {
    icon: "\u2193",
    label: "Improving",
    className: "bg-trend-falling/15 text-trend-falling border-trend-falling/30",
  },
};

interface TrendBadgeProps {
  trend: RiskTrend;
}

export default function TrendBadge({ trend }: TrendBadgeProps) {
  const { icon, label, className } = config[trend];
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium border ${className}`}
    >
      {icon} {label}
    </span>
  );
}
