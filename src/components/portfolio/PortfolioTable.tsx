"use client";

import type { PortfolioHolding } from "@/types";
import { getComputedRiskProfile, getQuote, getNews } from "@/services/overviewService";
import RiskBadge from "@/components/badges/RiskBadge";
import TrendBadge from "@/components/badges/TrendBadge";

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
  if (holdings.length === 0) {
    return (
      <p className="text-sm text-slate-500 text-center py-8">
        No holdings. Add stocks from the stock detail page.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-xs text-slate-500 uppercase border-b border-surface-border">
            <th className="pb-2 pr-4">Ticker</th>
            <th className="pb-2 pr-4 text-right">Weight</th>
            <th className="pb-2 pr-4">Sector</th>
            <th className="pb-2 pr-4">Risk</th>
            <th className="pb-2 pr-4">Trend</th>
            <th className="pb-2 pr-4">Top News</th>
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
                className="hover:bg-surface-overlay/50 cursor-pointer transition-colors"
              >
                <td className="py-3 pr-4">
                  <span className="font-semibold text-white">{h.ticker}</span>
                  <span className="block text-xs text-slate-500">
                    {quote.company_name}
                  </span>
                </td>
                <td className="py-3 pr-4 text-right text-slate-300">
                  {(h.weight * 100).toFixed(0)}%
                </td>
                <td className="py-3 pr-4 text-slate-400">{quote.sector}</td>
                <td className="py-3 pr-4">
                  <RiskBadge level={risk.risk_level} compact />
                </td>
                <td className="py-3 pr-4">
                  <TrendBadge trend={risk.risk_trend_7d} />
                </td>
                <td className="py-3 pr-4 max-w-[180px]">
                  <span className="text-xs text-slate-400 truncate block">
                    {topNews?.title ?? "—"}
                  </span>
                </td>
                <td className="py-3">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemove(h.ticker);
                    }}
                    className="text-xs text-slate-600 hover:text-risk-high transition-colors"
                  >
                    Remove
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
