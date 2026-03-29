"use client";

import { useLocale } from "@/i18n/context";
import RiskScoreLabel from "@/components/shared/RiskScoreLabel";
import type { RiskLevel, RiskTrend } from "@/types";

interface TldrCardProps {
  ticker: string;
  riskScore: number;
  riskLevel: RiskLevel;
  riskTrend: RiskTrend;
  whatChanged?: string;
}

export default function TldrCard({ ticker, riskScore, riskLevel, riskTrend, whatChanged }: TldrCardProps) {
  const { t } = useLocale();

  // Status line
  const statusLine = (() => {
    if (riskLevel === "high" && riskTrend === "rising") return t.stock.tldrHighRising;
    if (riskLevel === "high") return t.stock.tldrHighStable;
    if (riskLevel === "medium" && riskTrend === "rising") return t.stock.tldrMediumRising;
    if (riskLevel === "medium") return t.stock.tldrMediumStable;
    return t.stock.tldrLow;
  })();

  // Action line
  const actionLine = (() => {
    if (riskLevel === "high") return t.stock.tldrActionHigh;
    if (riskLevel === "medium") return t.stock.tldrActionMedium;
    return t.stock.tldrActionLow;
  })();

  // Border color
  const borderColor =
    riskLevel === "high"
      ? "border-l-risk-high"
      : riskLevel === "medium"
        ? "border-l-risk-medium"
        : "border-l-risk-low";

  return (
    <div className={`rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] p-4 border-l-4 ${borderColor}`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-lg font-bold text-[var(--color-text)]">{ticker}</span>
        <RiskScoreLabel score={riskScore} size="md" />
      </div>
      <p className="text-sm text-[var(--color-text)] leading-relaxed">
        {statusLine}
      </p>
      <p className="text-sm text-[var(--color-primary)] mt-1">
        {whatChanged || actionLine}
      </p>
      <p className="text-[10px] text-[var(--color-text-muted)] mt-2">
        {t.stock.tldrBasis}
      </p>
    </div>
  );
}
