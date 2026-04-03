"use client";

import type { PortfolioHolding } from "@/types";
import { getComputedRiskProfile, getQuote } from "@/services/overviewService";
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
  const { t, locale } = useLocale();
  const isZh = locale === "zh";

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
            <th className="pb-2 pr-4 text-right hidden sm:table-cell">{isZh ? "现价" : "Price"}</th>
            <th className="pb-2 pr-3 text-right">{isZh ? "日涨跌" : "1D"}</th>
            <th className="pb-2 pr-3 text-right">{t.portfolioPage.weight}</th>
            <th className="pb-2 pr-3 whitespace-nowrap">{isZh ? "风险" : "Risk"}</th>
            <th className="pb-2"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-surface-border">
          {holdings.map((h) => {
            const quote = getQuote(h.ticker);
            const risk = getComputedRiskProfile(h.ticker);
            if (!quote || !risk) return null;

            const perfColor =
              quote.perf_1d > 0
                ? "text-risk-low"
                : quote.perf_1d < 0
                  ? "text-risk-high"
                  : "text-[var(--color-text-muted)]";
            const perfSign = quote.perf_1d > 0 ? "+" : "";

            return (
              <tr
                key={h.ticker}
                onClick={() => onRowClick(h.ticker)}
                className="hover:bg-[var(--color-surface-overlay)] cursor-pointer transition-colors"
              >
                <td className="py-3 pr-4">
                  <span className="font-semibold text-[var(--color-text)]">{h.ticker}</span>
                  <span className="block text-[11px] text-[var(--color-text-muted)]">
                    {tSector(t, quote.sector)}
                  </span>
                </td>
                <td className="py-3 pr-4 text-right text-[var(--color-text)] font-medium tabular-nums hidden sm:table-cell">
                  ${quote.current_price.toFixed(2)}
                </td>
                <td className={`py-3 pr-3 text-right font-medium tabular-nums ${perfColor}`}>
                  {perfSign}{quote.perf_1d.toFixed(2)}%
                </td>
                <td className="py-3 pr-3 text-right text-[var(--color-text-muted)] tabular-nums">
                  {(h.weight * 100).toFixed(0)}%
                </td>
                <td className="py-3 pr-3">
                  <div className="flex items-center gap-1 whitespace-nowrap">
                    <RiskBadge level={risk.risk_level} compact />
                    <span className="text-[10px] text-[var(--color-text-muted)]/40">·</span>
                    <TrendBadge trend={risk.risk_trend_7d} />
                  </div>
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
