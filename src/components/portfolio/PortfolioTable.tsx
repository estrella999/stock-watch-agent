"use client";

import type { PortfolioHolding } from "@/types";
import { getComputedRiskProfile, getQuote, getNews } from "@/services/overviewService";
import RiskBadge from "@/components/badges/RiskBadge";
import TrendBadge from "@/components/badges/TrendBadge";
import { useLocale } from "@/i18n/context";
import { tSector } from "@/i18n/helpers";

interface PortfolioTableProps {
  holdings: PortfolioHolding[];
  onRemove: (ticker: string) => void;
  onRowClick: (ticker: string) => void;
}

export default function PortfolioTable({
  holdings,
  onRemove,
  onRowClick,
}: PortfolioTableProps) {
  const { t } = useLocale();

  if (holdings.length === 0) {
    return (
      <p className="text-sm text-[var(--color-text-muted)] text-center py-8">
        {t.portfolioPage.noHoldings}
      </p>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-xs text-[var(--color-text-muted)] uppercase border-b border-[var(--color-border)]">
            <th className="pb-2 pr-4">{t.common.ticker}</th>
            <th className="pb-2 pr-4 text-right">{t.portfolioPage.weight}</th>
            <th className="pb-2 pr-4">{t.common.sector}</th>
            <th className="pb-2 pr-4">{t.common.risk}</th>
            <th className="pb-2 pr-4">{t.common.trend}</th>
            <th className="pb-2 pr-4">{t.portfolioPage.topNews}</th>
            <th className="pb-2"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-surface-border">
          {holdings.map((h) => {
            const quote = getQuote(h.ticker);
            const risk = getComputedRiskProfile(h.ticker);
            const news = getNews(h.ticker);
            const topNews = news[0] ?? null;
            if (!quote || !risk) return null;

            return (
              <tr
                key={h.ticker}
                onClick={() => onRowClick(h.ticker)}
                className="hover:bg-[var(--color-surface-overlay)] cursor-pointer transition-colors"
              >
                <td className="py-3 pr-4">
                  <span className="font-semibold text-[var(--color-text)]">{h.ticker}</span>
                  <span className="block text-xs text-[var(--color-text-muted)]">
                    {quote.company_name}
                  </span>
                </td>
                <td className="py-3 pr-4 text-right text-[var(--color-text)]">
                  {(h.weight * 100).toFixed(0)}%
                </td>
                <td className="py-3 pr-4 text-[var(--color-text-muted)]">{tSector(t, quote.sector)}</td>
                <td className="py-3 pr-4">
                  <RiskBadge level={risk.risk_level} compact />
                </td>
                <td className="py-3 pr-4">
                  <TrendBadge trend={risk.risk_trend_7d} />
                </td>
                <td className="py-3 pr-4 max-w-[180px]">
                  <span className="text-xs text-[var(--color-text-muted)] truncate block">
                    {topNews?.title ?? "—"}
                  </span>
                </td>
                <td className="py-3">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemove(h.ticker);
                    }}
                    className="text-xs text-[var(--color-text-muted)]/60 hover:text-risk-high transition-colors"
                  >
                    {t.common.remove}
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
