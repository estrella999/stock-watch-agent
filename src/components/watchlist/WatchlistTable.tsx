"use client";

import type { WatchlistItem, RiskLevel, RiskTrend, Sentiment } from "@/types";
import RiskBadge from "@/components/badges/RiskBadge";
import TrendBadge from "@/components/badges/TrendBadge";
import SentimentBadge from "@/components/badges/SentimentBadge";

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

const filterOptions: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "high_risk", label: "High Risk" },
  { key: "rising_risk", label: "Rising Risk" },
  { key: "bearish_news", label: "Bearish News" },
];

const sortOptions: { key: SortKey; label: string }[] = [
  { key: "risk_level", label: "Risk Level" },
  { key: "perf_1d", label: "Performance" },
  { key: "last_updated", label: "Last Updated" },
];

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
  const processed = applySort(applyFilter(items, filterBy), sortBy);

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
                  ? "bg-accent/15 text-accent-hover"
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1">
          <span className="text-xs text-slate-500 mr-1">Sort:</span>
          {sortOptions.map((opt) => (
            <button
              key={opt.key}
              onClick={() => onSort(opt.key)}
              className={`px-2 py-1.5 text-xs rounded-md transition-colors ${
                sortBy === opt.key
                  ? "bg-accent/15 text-accent-hover"
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      {processed.length === 0 ? (
        <p className="text-sm text-slate-500 text-center py-8">
          No stocks match the current filter.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-slate-500 uppercase border-b border-surface-border">
                <th className="pb-2 pr-4">Ticker</th>
                <th className="pb-2 pr-4 hidden sm:table-cell">Sector</th>
                <th className="pb-2 pr-4 text-right">Price</th>
                <th className="pb-2 pr-4 text-right" title="1 Day Return">1 Day</th>
                <th className="pb-2 pr-4 text-right hidden sm:table-cell" title="5 Day Return">5 Day</th>
                <th className="pb-2 pr-4">Risk</th>
                <th className="pb-2 pr-4 hidden sm:table-cell">Trend</th>
                <th className="pb-2 pr-4 hidden lg:table-cell">Top News</th>
                <th className="pb-2"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-border">
              {processed.map((item) => {
                const perfColor = (v: number) =>
                  v > 0 ? "text-risk-low" : v < 0 ? "text-risk-high" : "text-slate-400";
                return (
                  <tr
                    key={item.ticker}
                    onClick={() => onRowClick(item.ticker)}
                    className="hover:bg-surface-overlay/50 cursor-pointer transition-colors"
                  >
                    <td className="py-3 pr-4">
                      <div>
                        <span className="font-semibold text-white">
                          {item.ticker}
                        </span>
                        <span className="block text-xs text-slate-500">
                          {item.company_name}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 pr-4 text-slate-400 hidden sm:table-cell">{item.sector}</td>
                    <td className="py-3 pr-4 text-right text-slate-300">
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
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-400 truncate">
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
                            className="text-xs text-slate-600 hover:text-accent-hover transition-colors"
                          >
                            Compare
                          </button>
                        )}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onRemove(item.ticker);
                          }}
                          className="text-xs text-slate-600 hover:text-risk-high transition-colors"
                        >
                          Remove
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
