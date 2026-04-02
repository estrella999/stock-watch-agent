"use client";

import type { WatchlistItem, RiskLevel, RiskTrend, Sentiment } from "@/types";
import RiskBadge from "@/components/badges/RiskBadge";
import TrendBadge from "@/components/badges/TrendBadge";
import SentimentBadge from "@/components/badges/SentimentBadge";
import { useLocale } from "@/i18n/context";
import { tSector } from "@/i18n/helpers";

type SortKey = "risk_level" | "perf_1d" | "last_updated";
type FilterKey = "all" | "high_risk" | "rising_risk" | "bearish_news";

interface WatchlistTableProps {
  items: WatchlistItem[];
  sortBy: SortKey;
  filterBy: FilterKey;
  onSort: (key: SortKey) => void;
  onFilter: (key: FilterKey) => void;
  onRowClick: (ticker: string) => void;
  onRemove: (ticker: string) => void;
  onCompare?: (ticker: string) => void;
}

const riskOrder: Record<RiskLevel, number> = { high: 0, medium: 1, low: 2 };

function applyFilter(items: WatchlistItem[], filter: FilterKey): WatchlistItem[] {
  switch (filter) {
    case "high_risk":
      return items.filter((i) => i.risk_level === "high");
    case "rising_risk":
      return items.filter((i) => i.risk_trend === "rising");
    case "bearish_news":
      return items.filter((i) => i.top_news_sentiment === "bearish");
    default:
      return items;
  }
}

function applySort(items: WatchlistItem[], sort: SortKey): WatchlistItem[] {
  return [...items].sort((a, b) => {
    switch (sort) {
      case "risk_level":
        return riskOrder[a.risk_level] - riskOrder[b.risk_level];
      case "perf_1d":
        return a.perf_1d - b.perf_1d;
      case "last_updated":
        return new Date(b.last_updated).getTime() - new Date(a.last_updated).getTime();
      default:
        return 0;
    }
  });
}

export default function WatchlistTable({
  items,
  sortBy,
  filterBy,
  onSort,
  onFilter,
  onRowClick,
  onRemove,
  onCompare,
}: WatchlistTableProps) {
  const { t } = useLocale();
  const processed = applySort(applyFilter(items, filterBy), sortBy);

  const filterOptions: { key: FilterKey; label: string }[] = [
    { key: "all", label: t.watchlistPage.allFilter },
    { key: "high_risk", label: t.watchlistPage.highRiskFilter },
    { key: "rising_risk", label: t.watchlistPage.risingRiskFilter },
    { key: "bearish_news", label: t.watchlistPage.bearishNewsFilter },
  ];

  const sortOptions: { key: SortKey; label: string }[] = [
    { key: "risk_level", label: t.watchlistPage.sortRiskLevel },
    { key: "perf_1d", label: t.watchlistPage.sortPerformance },
    { key: "last_updated", label: t.watchlistPage.sortLastUpdated },
  ];

  return (
    <div>
      {/* Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-1 flex-wrap">
          {filterOptions.map((opt) => (
            <button
              key={opt.key}
              onClick={() => onFilter(opt.key)}
              className={`px-3 py-1.5 text-xs rounded-md transition-colors ${
                filterBy === opt.key
                  ? "bg-[var(--color-primary)]/15 text-[var(--color-primary)]"
                  : "text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1">
          <span className="text-xs text-[var(--color-text-muted)] mr-1">{t.watchlistPage.sort}</span>
          {sortOptions.map((opt) => (
            <button
              key={opt.key}
              onClick={() => onSort(opt.key)}
              className={`px-2 py-1.5 text-xs rounded-md transition-colors ${
                sortBy === opt.key
                  ? "bg-[var(--color-primary)]/15 text-[var(--color-primary)]"
                  : "text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      {processed.length === 0 ? (
        <p className="text-sm text-[var(--color-text-muted)] text-center py-8">
          {t.watchlistPage.noMatch}
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-[var(--color-text-muted)] uppercase border-b border-[var(--color-border)]">
                <th className="pb-2 pr-4">{t.common.ticker}</th>
                <th className="pb-2 pr-4 hidden sm:table-cell">{t.common.sector}</th>
                <th className="pb-2 pr-4 text-right">{t.common.price}</th>
                <th className="pb-2 pr-4 text-right" title={t.watchlistPage.oneDayCol}>{t.watchlistPage.oneDayCol}</th>
                <th className="pb-2 pr-4 text-right hidden sm:table-cell" title={t.watchlistPage.fiveDayCol}>{t.watchlistPage.fiveDayCol}</th>
                <th className="pb-2 pr-4">{t.common.risk}</th>
                <th className="pb-2 pr-4 hidden sm:table-cell">{t.common.trend}</th>
                <th className="pb-2 pr-4 hidden lg:table-cell">{t.watchlistPage.topNews}</th>
                <th className="pb-2"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-border">
              {processed.map((item) => {
                const perfColor = (v: number) =>
                  v > 0 ? "text-risk-low" : v < 0 ? "text-risk-high" : "text-[var(--color-text-muted)]";
                return (
                  <tr
                    key={item.ticker}
                    onClick={() => onRowClick(item.ticker)}
                    className="hover:bg-[var(--color-surface-overlay)] cursor-pointer transition-colors"
                  >
                    <td className="py-3 pr-4">
                      <div>
                        <span className="font-semibold text-[var(--color-text)]">
                          {item.ticker}
                        </span>
                        <span className="block text-xs text-[var(--color-text-muted)]">
                          {item.company_name}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 pr-4 text-[var(--color-text-muted)] hidden sm:table-cell">{tSector(t, item.sector)}</td>
                    <td className="py-3 pr-4 text-right text-[var(--color-text)]">
                      ${item.current_price.toFixed(2)}
                    </td>
                    <td className={`py-3 pr-4 text-right ${perfColor(item.perf_1d)}`}>
                      {item.perf_1d > 0 ? "+" : ""}
                      {item.perf_1d.toFixed(2)}%
                    </td>
                    <td className={`py-3 pr-4 text-right hidden sm:table-cell ${perfColor(item.perf_5d)}`}>
                      {item.perf_5d > 0 ? "+" : ""}
                      {item.perf_5d.toFixed(2)}%
                    </td>
                    <td className="py-3 pr-4">
                      <RiskBadge level={item.risk_level} compact />
                    </td>
                    <td className="py-3 pr-4 hidden sm:table-cell">
                      <TrendBadge trend={item.risk_trend} />
                    </td>
                    <td className="py-3 pr-4 max-w-[200px] hidden lg:table-cell">
                      <div className="flex items-center gap-2" title={item.top_news_title}>
                        <span className="text-xs text-[var(--color-text-muted)] truncate">
                          {item.top_news_title}
                        </span>
                        <SentimentBadge sentiment={item.top_news_sentiment} />
                      </div>
                    </td>
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        {onCompare && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onCompare(item.ticker);
                            }}
                            className="text-xs text-[var(--color-text-muted)]/60 hover:text-[var(--color-primary)] transition-colors"
                          >
                            {t.common.compare}
                          </button>
                        )}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onRemove(item.ticker);
                          }}
                          className="text-xs text-[var(--color-text-muted)]/60 hover:text-risk-high transition-colors"
                        >
                          {t.common.remove}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export type { SortKey, FilterKey };
