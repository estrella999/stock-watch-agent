"use client";

import type { SectorAggregation } from "@/types";
import RiskBadge from "@/components/badges/RiskBadge";
import RiskScoreLabel from "@/components/shared/RiskScoreLabel";
import { useLocale } from "@/i18n/context";
import { tSector } from "@/i18n/helpers";

interface SectorAggregationTableProps {
  sectors: SectorAggregation[];
}

export default function SectorAggregationTable({
  sectors,
}: SectorAggregationTableProps) {
  const { t } = useLocale();

  if (sectors.length === 0) {
    return <p className="text-sm text-[var(--color-text-muted)]">{t.portfolioPage.noSectorData}</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-xs text-[var(--color-text-muted)] uppercase border-b border-[var(--color-border)]">
            <th className="pb-2 pr-4">{t.common.sector}</th>
            <th className="pb-2 pr-4 text-right">{t.portfolioPage.holdingsTitle}</th>
            <th className="pb-2 pr-4 text-right">{t.portfolioPage.avgScore}</th>
            <th className="pb-2 pr-4">{t.portfolioPage.avgRisk}</th>
            <th className="pb-2 pr-4 text-right">{t.portfolioPage.bearishDensity}</th>
            <th className="pb-2">{t.portfolioPage.watchLabel}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-surface-border">
          {sectors.map((s) => (
            <tr key={s.sector} className="hover:bg-[var(--color-surface-overlay)] transition-colors">
              <td className="py-2.5 pr-4 text-[var(--color-text)] font-medium">
                {tSector(t, s.sector)}
              </td>
              <td className="py-2.5 pr-4 text-right text-[var(--color-text-muted)]">
                {s.stock_count}
              </td>
              <td className="py-2.5 pr-4 text-right">
                <RiskScoreLabel score={s.avg_risk_score} showTooltip={false} />
              </td>
              <td className="py-2.5 pr-4">
                <RiskBadge level={s.avg_risk_level} compact />
              </td>
              <td className="py-2.5 pr-4 text-right text-[var(--color-text-muted)]">
                {s.bearish_news_density.toFixed(1)}
              </td>
              <td className="py-2.5">
                {s.watch_flag && (
                  <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-risk-high/10 text-risk-high border border-risk-high/20">
                    {t.portfolioPage.watchLabel}
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
