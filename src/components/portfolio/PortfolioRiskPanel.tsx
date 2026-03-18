import type { PortfolioSummary } from "@/types";
import MetricCard from "@/components/cards/MetricCard";

interface PortfolioRiskPanelProps {
  summary: PortfolioSummary;
}

export default function PortfolioRiskPanel({ summary }: PortfolioRiskPanelProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
      <MetricCard label="Total Stocks" value={summary.total_stocks} />
      <MetricCard
        label="High Risk"
        value={summary.high_risk_count}
        trend={summary.high_risk_count > 0 ? "negative" : "neutral"}
      />
      <MetricCard
        label="Medium Risk"
        value={summary.medium_risk_count}
        trend={summary.medium_risk_count > 2 ? "negative" : "neutral"}
      />
      <MetricCard
        label="Low Risk"
        value={summary.low_risk_count}
        trend="positive"
      />
      <MetricCard
        label="Avg Risk Score"
        value={summary.average_risk_score}
        trend={
          summary.average_risk_score >= 60
            ? "negative"
            : summary.average_risk_score >= 40
              ? "neutral"
              : "positive"
        }
      />
      <MetricCard
        label="Active Alerts"
        value={summary.top_alerts_count}
        trend={summary.top_alerts_count > 0 ? "negative" : "neutral"}
      />
    </div>
  );
}
