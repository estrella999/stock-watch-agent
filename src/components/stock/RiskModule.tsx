import type { RiskProfile } from "@/types";
import SectionCard from "@/components/cards/SectionCard";
import RiskBadge from "@/components/badges/RiskBadge";
import MetricCard from "@/components/cards/MetricCard";

interface RiskModuleProps {
  risk: RiskProfile;
}

export default function RiskModule({ risk }: RiskModuleProps) {
  return (
    <SectionCard
      title="Risk Analysis"
      action={<RiskBadge level={risk.risk_level} />}
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
        <MetricCard
          label="Volatility (1Y)"
          value={`${(risk.volatility_1y * 100).toFixed(0)}%`}
          trend={risk.volatility_1y >= 0.4 ? "negative" : "neutral"}
        />
        <MetricCard
          label="Max Drawdown (1Y)"
          value={`${risk.max_drawdown_1y.toFixed(1)}%`}
          trend={risk.max_drawdown_1y <= -25 ? "negative" : "neutral"}
        />
        <MetricCard
          label="Vol Shift (Short-term)"
          value={`+${(risk.short_term_vol_shift * 100).toFixed(0)}%`}
          trend={risk.short_term_vol_shift >= 0.08 ? "negative" : "neutral"}
        />
        <MetricCard
          label="Neg. News (7d)"
          value={risk.negative_news_count_7d}
          trend={risk.negative_news_count_7d >= 3 ? "negative" : "neutral"}
        />
      </div>

      <div className="flex items-center gap-3 mb-3">
        <span className="text-xs text-slate-500 uppercase">Risk Score</span>
        <div className="flex-1 h-2 rounded-full bg-surface-overlay overflow-hidden">
          <div
            className={`h-full rounded-full transition-all ${
              risk.risk_score >= 70
                ? "bg-risk-high"
                : risk.risk_score >= 40
                  ? "bg-risk-medium"
                  : "bg-risk-low"
            }`}
            style={{ width: `${risk.risk_score}%` }}
          />
        </div>
        <span className="text-sm font-semibold text-slate-300">
          {risk.risk_score}
        </span>
      </div>

      {risk.abnormal_move_flag && (
        <div className="px-3 py-2 rounded-lg bg-risk-high/10 border border-risk-high/20 text-xs text-risk-high">
          Abnormal price move detected
        </div>
      )}
    </SectionCard>
  );
}
