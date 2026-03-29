"use client";

import type { RiskLevel } from "@/types";
import { useLocale } from "@/i18n/context";

interface RiskBadgeProps {
  level: RiskLevel;
  compact?: boolean;
}

export default function RiskBadge({ level, compact }: RiskBadgeProps) {
  const { t } = useLocale();

  const config: Record<RiskLevel, { label: string; className: string }> = {
    low: {
      label: t.riskBadge.low,
      className: "bg-risk-low/15 text-risk-low border-risk-low/30",
    },
    medium: {
      label: t.riskBadge.medium,
      className: "bg-risk-medium/15 text-risk-medium border-risk-medium/30",
    },
    high: {
      label: t.riskBadge.high,
      className: "bg-risk-high/15 text-risk-high border-risk-high/30",
    },
  };

  const { label, className } = config[level];
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border ${className}`}
    >
      {compact ? t.dataValues[level === "high" ? "riskHigh" : level === "medium" ? "riskMedium" : "riskLow"] : label}
    </span>
  );
}
