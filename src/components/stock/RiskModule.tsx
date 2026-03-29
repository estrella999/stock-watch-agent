"use client";

import type { RiskProfile } from "@/types";
import { useLocale } from "@/i18n/context";
import SectionCard from "@/components/cards/SectionCard";

import MetricCard from "@/components/cards/MetricCard";
import RiskScoreLabel from "@/components/shared/RiskScoreLabel";

interface RiskModuleProps {
  risk: RiskProfile;
}

export default function RiskModule({ risk }: RiskModuleProps) {
  const { t } = useLocale();
  return (
    <SectionCard
      title={t.riskModule.title}
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
        <MetricCard
          label={t.riskModule.volatility1Y}
          value={`${(risk.volatility_1y * 100).toFixed(0)}%`}
          trend={risk.volatility_1y >= 0.4 ? "negative" : "neutral"}
        />
        <MetricCard
          label={t.riskModule.maxDrawdown1Y}
          value={`${risk.max_drawdown_1y.toFixed(1)}%`}
          trend={risk.max_drawdown_1y <= -25 ? "negative" : "neutral"}
        />
        <MetricCard
          label={t.riskModule.volShift}
          value={`+${(risk.short_term_vol_shift * 100).toFixed(0)}%`}
          trend={risk.short_term_vol_shift >= 0.08 ? "negative" : "neutral"}
        />
        <MetricCard
          label={t.riskModule.negNews7d}
          value={risk.negative_news_count_7d}
          trend={risk.negative_news_count_7d >= 3 ? "negative" : "neutral"}
        />
      </div>

      <div className="flex items-center gap-3 mb-3">
        <span className="text-xs text-[var(--color-text-muted)] uppercase">{t.riskModule.riskScore}</span>
        <div className="flex-1 h-2 rounded-full bg-[var(--color-surface-overlay)] overflow-hidden">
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
        <RiskScoreLabel score={risk.risk_score} size="md" />
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] text-[var(--color-text-muted)]">
        <span>{t.riskModule.scoreFactorVol} 30%</span>
        <span>·</span>
        <span>{t.riskModule.scoreFactorDrawdown} 25%</span>
        <span>·</span>
        <span>{t.riskModule.scoreFactorNews} 25%</span>
        <span>·</span>
        <span>{t.riskModule.scoreFactorAnomaly} 20%</span>
      </div>

      {risk.abnormal_move_flag && (
        <div className="px-3 py-2 rounded-lg bg-risk-high/10 border border-risk-high/20 text-xs text-risk-high">
          {t.riskModule.abnormalMove}
        </div>
      )}
    </SectionCard>
  );
}
