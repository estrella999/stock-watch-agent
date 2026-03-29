"use client";

import type { PortfolioSummary } from "@/types";
import MetricCard from "@/components/cards/MetricCard";
import { useLocale } from "@/i18n/context";
import { getRiskBand } from "@/lib/riskBand";

interface PortfolioRiskPanelProps {
  summary: PortfolioSummary;
}

export default function PortfolioRiskPanel({ summary }: PortfolioRiskPanelProps) {
  const { t } = useLocale();
  const avgBand = getRiskBand(summary.average_risk_score);
  const avgBandLabel = t.riskScore[avgBand.labelKey];

  return (
    <div className="grid grid-cols-3 gap-3">
      <MetricCard label={t.portfolioPage.totalStocks} value={summary.total_stocks} />
      <MetricCard
        label={t.portfolioPage.highRisk}
        value={summary.high_risk_count}
        trend={summary.high_risk_count > 0 ? "negative" : "neutral"}
      />
      <MetricCard
        label={t.portfolioPage.avgRiskScore}
        value={summary.average_risk_score}
        subValue={avgBandLabel}
        trend={
          summary.average_risk_score >= 60
            ? "negative"
            : summary.average_risk_score >= 40
              ? "neutral"
              : "positive"
        }
      />
    </div>
  );
}
