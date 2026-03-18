import type { RiskLevel } from "@/types";

const config: Record<RiskLevel, { label: string; className: string }> = {
  low: {
    label: "Low Risk",
    className: "bg-risk-low/15 text-risk-low border-risk-low/30",
  },
  medium: {
    label: "Medium Risk",
    className: "bg-risk-medium/15 text-risk-medium border-risk-medium/30",
  },
  high: {
    label: "High Risk",
    className: "bg-risk-high/15 text-risk-high border-risk-high/30",
  },
};

interface RiskBadgeProps {
  level: RiskLevel;
  compact?: boolean;
}

export default function RiskBadge({ level, compact }: RiskBadgeProps) {
  const { label, className } = config[level];
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border ${className}`}
    >
      {compact ? level.toUpperCase() : label}
    </span>
  );
}
