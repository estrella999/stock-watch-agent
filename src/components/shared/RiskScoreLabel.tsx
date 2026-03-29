"use client";

import { getRiskBand } from "@/lib/riskBand";
import { useLocale } from "@/i18n/context";
import InfoTooltip from "./InfoTooltip";

interface RiskScoreLabelProps {
  score: number;
  showTooltip?: boolean;
  size?: "sm" | "md";
}

/**
 * Displays a risk score with its band label and optional tooltip.
 * Example output: "97 · 重点关注 (?)"
 */
export default function RiskScoreLabel({ score, showTooltip = true, size = "sm" }: RiskScoreLabelProps) {
  const { t } = useLocale();
  const { labelKey } = getRiskBand(score);
  const label = t.riskScore[labelKey];

  const bandColor =
    labelKey === "critical"
      ? "text-risk-high"
      : labelKey === "watch"
        ? "text-risk-medium"
        : "text-risk-low";

  const fontSize = size === "md" ? "text-sm" : "text-xs";

  return (
    <span className={`inline-flex items-center gap-1 ${fontSize}`}>
      <span className="font-semibold text-[var(--color-text)]">{score}</span>
      <span className="text-[var(--color-text-muted)]">·</span>
      <span className={`font-medium ${bandColor}`}>{label}</span>
      {showTooltip && <InfoTooltip text={t.riskScore.tooltip} />}
    </span>
  );
}
