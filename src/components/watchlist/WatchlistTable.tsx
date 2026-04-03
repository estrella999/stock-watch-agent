"use client";

import { useState, useRef, useCallback } from "react";
import type { WatchlistItem, RiskLevel, MarketSession } from "@/types";
import RiskBadge from "@/components/badges/RiskBadge";
import TrendBadge from "@/components/badges/TrendBadge";
import Sparkline from "@/components/watchlist/Sparkline";
import { useLocale } from "@/i18n/context";
import { tSector } from "@/i18n/helpers";
import { EVALUATION_DATE } from "@/lib/marketTime";

type SortKey = "risk_level" | "perf_1d" | "last_updated" | "custom";
type SortDir = "asc" | "desc";
type FilterKey = "all" | "high_risk" | "rising_risk" | "bearish_news";
type PerfDisplay = "percent" | "absolute";

interface WatchlistTableProps {
  items: WatchlistItem[];
  sortBy: SortKey;
  sortDir: SortDir;
  filterBy: FilterKey;
  marketSession: MarketSession;
  onSort: (key: SortKey) => void;
  onFilter: (key: FilterKey) => void;
  onRowClick: (ticker: string) => void;
  onRemove: (ticker: string) => void;
  onBatchRemove?: (tickers: string[]) => void;
  onReorder?: (items: WatchlistItem[]) => void;
  onCompare?: (ticker: string) => void;
  onBatchCompare?: (tickers: string[]) => void;
}

const riskOrder: Record<RiskLevel, number> = { high: 0, medium: 1, low: 2 };
const MAX_TAGS = 2;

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

function applySort(items: WatchlistItem[], sort: SortKey, dir: SortDir): WatchlistItem[] {
  if (sort === "custom") return items;
  const mul = dir === "asc" ? 1 : -1;
  return [...items].sort((a, b) => {
    switch (sort) {
      case "risk_level":
        return (riskOrder[a.risk_level] - riskOrder[b.risk_level]) * mul;
      case "perf_1d":
        return (a.perf_1d - b.perf_1d) * mul;
      case "last_updated":
        return (new Date(a.last_updated).getTime() - new Date(b.last_updated).getTime()) * mul;
      default:
        return 0;
    }
  });
}

function daysUntilEvent(eventDate: string): number {
  const ev = new Date(eventDate + "T00:00:00Z");
  const now = new Date(EVALUATION_DATE);
  now.setUTCHours(0, 0, 0, 0);
  return Math.round((ev.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

function groupBySector(items: WatchlistItem[]): { sector: string; items: WatchlistItem[] }[] {
  const map = new Map<string, WatchlistItem[]>();
  for (const item of items) {
    const list = map.get(item.sector);
    if (list) list.push(item);
    else map.set(item.sector, [item]);
  }
  return Array.from(map.entries()).map(([sector, items]) => ({ sector, items }));
}

/** Sentiment as inline icon — not a badge, just a tiny visual hint */
const sentimentIcon: Record<string, string> = {
  bullish: "↗",
  bearish: "↘",
  neutral: "→",
};
const sentimentColor: Record<string, string> = {
  bullish: "text-risk-low",
  bearish: "text-risk-high",
  neutral: "text-[var(--color-text-muted)]",
};

export default function WatchlistTable({
  items,
  sortBy,
  sortDir,
  filterBy,
  marketSession,
  onSort,
  onFilter,
  onRowClick,
  onRemove,
  onBatchRemove,
  onReorder,
  onCompare,
  onBatchCompare,
}: WatchlistTableProps) {
  const { t } = useLocale();
  const [grouped, setGrouped] = useState(false);
  const [perfDisplay, setPerfDisplay] = useState<PerfDisplay>("percent");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [sortOpen, setSortOpen] = useState(false);
  const filtered = applyFilter(items, filterBy);
  const processed = applySort(filtered, sortBy, sortDir);

  const dragIdx = useRef<number | null>(null);
  const [dragOverIdx, setDragOverIdx] = useState<number | null>(null);
  const isCustomSort = sortBy === "custom";

  const showExtended = marketSession === "pre_market" || marketSession === "after_hours";
  const extendedLabel = marketSession === "pre_market"
    ? t.watchlistPage.preMarketCol
    : t.watchlistPage.afterHoursCol;

  const filterOptions: { key: FilterKey; label: string }[] = [
    { key: "all", label: t.watchlistPage.allFilter },
    { key: "high_risk", label: t.watchlistPage.highRiskFilter },
    { key: "rising_risk", label: t.watchlistPage.risingRiskFilter },
    { key: "bearish_news", label: t.watchlistPage.bearishNewsFilter },
  ];

  const sortOptions: { key: SortKey; label: string }[] = [
    { key: "custom", label: t.watchlistPage.sortCustom },
    { key: "risk_level", label: t.watchlistPage.sortRiskLevel },
    { key: "perf_1d", label: t.watchlistPage.sortPerformance },
    { key: "last_updated", label: t.watchlistPage.sortLastUpdated },
  ];

  const activeSortLabel = sortOptions.find((o) => o.key === sortBy)?.label ?? "";
  const dirArrow = sortBy !== "custom" ? (sortDir === "asc" ? " ↑" : " ↓") : "";

  // Selection
  const toggleSelect = useCallback((ticker: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(ticker)) next.delete(ticker);
      else next.add(ticker);
      return next;
    });
  }, []);

  const toggleAll = useCallback(() => {
    if (selected.size === processed.length) setSelected(new Set());
    else setSelected(new Set(processed.map((i) => i.ticker)));
  }, [processed, selected.size]);

  const clearSelection = useCallback(() => setSelected(new Set()), []);

  // Drag
  const handleDragStart = (idx: number) => { dragIdx.current = idx; };
  const handleDragOver = (e: React.DragEvent, idx: number) => { e.preventDefault(); setDragOverIdx(idx); };
  const handleDragEnd = () => {
    if (dragIdx.current != null && dragOverIdx != null && dragIdx.current !== dragOverIdx && onReorder) {
      const reordered = [...items];
      const [moved] = reordered.splice(dragIdx.current, 1);
      reordered.splice(dragOverIdx, 0, moved);
      onReorder(reordered);
    }
    dragIdx.current = null;
    setDragOverIdx(null);
  };

  function formatEventTag(item: WatchlistItem): { text: string; urgent: boolean } | null {
    if (!item.upcoming_event) return null;
    const days = daysUntilEvent(item.upcoming_event.date);
    if (days < 0 || days > 7) return null;
    const prefix = item.upcoming_event.type === "earnings" ? t.watchlistPage.earningsIn : t.watchlistPage.eventIn;
    let when: string;
    if (days === 0) when = t.watchlistPage.today;
    else if (days === 1) when = t.watchlistPage.tomorrow;
    else when = t.watchlistPage.daysAway.replace("{n}", String(days));
    return { text: `${prefix} ${when}`, urgent: days <= 2 };
  }

  function fmtPerf(pct: number, price: number): string {
    if (perfDisplay === "absolute") {
      const abs = price * pct / 100;
      return `${abs >= 0 ? "+" : ""}$${Math.abs(abs).toFixed(2)}`;
    }
    return `${pct > 0 ? "+" : ""}${pct.toFixed(2)}%`;
  }

  /** Build up to MAX_TAGS inline tags for a row, prioritized: event > volume */
  function buildTags(item: WatchlistItem): JSX.Element[] {
    const tags: JSX.Element[] = [];
    const eventTag = formatEventTag(item);
    if (eventTag && tags.length < MAX_TAGS) {
      tags.push(
        <span
          key="ev"
          className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium leading-tight ${
            eventTag.urgent
              ? "bg-risk-high/12 text-risk-high border border-risk-high/25"
              : "bg-risk-medium/12 text-risk-medium border border-risk-medium/25"
          }`}
          title={item.upcoming_event?.label}
        >
          {eventTag.text}
        </span>
      );
    }
    if ((item.volume_ratio ?? 0) >= 2.0 && tags.length < MAX_TAGS) {
      tags.push(
        <span
          key="vol"
          className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium leading-tight bg-[var(--color-primary)]/10 text-[var(--color-primary)] border border-[var(--color-primary)]/20"
          title={`${(item.volume_ratio ?? 0).toFixed(1)}x avg`}
        >
          {t.watchlistPage.highVolume}
        </span>
      );
    }
    return tags;
  }

  function renderRow(item: WatchlistItem, idx: number) {
    const perfColor = (v: number) =>
      v > 0 ? "text-risk-low" : v < 0 ? "text-risk-high" : "text-[var(--color-text-muted)]";
    const tags = buildTags(item);
    const extPerf = marketSession === "pre_market" ? item.perf_premarket : item.perf_afterhours;
    const isSelected = selected.has(item.ticker);
    const isDragTarget = dragOverIdx === idx;
    return (
      <tr
        key={item.ticker}
        onClick={() => onRowClick(item.ticker)}
        draggable={isCustomSort && !grouped}
        onDragStart={() => handleDragStart(idx)}
        onDragOver={(e) => handleDragOver(e, idx)}
        onDragEnd={handleDragEnd}
        className={`group cursor-pointer transition-colors ${
          isDragTarget ? "border-t-2 border-[var(--color-primary)]" : "hover:bg-[var(--color-surface-overlay)]"
        } ${isSelected ? "bg-[var(--color-primary)]/5" : ""}`}
      >
        <td className="py-3 pr-1 w-8">
          <div className="flex items-center gap-1">
            {isCustomSort && !grouped && (
              <span className="text-[var(--color-text-muted)]/40 cursor-grab active:cursor-grabbing text-xs select-none" onMouseDown={(e) => e.stopPropagation()}>⠿</span>
            )}
            <input
              type="checkbox" checked={isSelected}
              onChange={(e) => { e.stopPropagation(); toggleSelect(item.ticker); }}
              onClick={(e) => e.stopPropagation()}
              className="w-3.5 h-3.5 rounded border-[var(--color-border)] text-[var(--color-primary)] focus:ring-[var(--color-primary)]/20 cursor-pointer"
            />
          </div>
        </td>
        <td className="py-3 pr-4">
          <div>
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="font-semibold text-[var(--color-text)]">{item.ticker}</span>
              {tags}
            </div>
            <span className="block text-xs text-[var(--color-text-muted)]">{item.company_name}</span>
          </div>
        </td>
        <td className="py-3 pr-4 text-[var(--color-text-muted)] hidden sm:table-cell">{tSector(t, item.sector)}</td>
        <td className="py-3 pr-4 text-right text-[var(--color-text)]">${item.current_price.toFixed(2)}</td>
        <td className="py-3 pr-2 hidden md:table-cell">
          {item.spark_7d && <Sparkline data={item.spark_7d} />}
        </td>
        <td className={`py-3 pr-4 text-right ${perfColor(item.perf_1d)}`}>
          {fmtPerf(item.perf_1d, item.current_price)}
        </td>
        {showExtended && (
          <td className={`py-3 pr-4 text-right hidden sm:table-cell ${extPerf != null ? perfColor(extPerf) : "text-[var(--color-text-muted)]"}`}>
            {extPerf != null ? fmtPerf(extPerf, item.current_price) : "—"}
          </td>
        )}
        <td className={`py-3 pr-4 text-right hidden sm:table-cell ${perfColor(item.perf_5d)}`}>
          {fmtPerf(item.perf_5d, item.current_price)}
        </td>
        <td className="py-3 pr-4"><RiskBadge level={item.risk_level} compact /></td>
        <td className="py-3 pr-4 hidden sm:table-cell"><TrendBadge trend={item.risk_trend} /></td>
        <td className="py-3 pr-2 max-w-[140px] hidden lg:table-cell">
          <div className="flex items-center gap-1" title={item.top_news_title}>
            <span className={`text-[11px] shrink-0 ${sentimentColor[item.top_news_sentiment]}`}>{sentimentIcon[item.top_news_sentiment]}</span>
            <span className="text-[11px] text-[var(--color-text-muted)]/70 truncate leading-tight">{item.top_news_title}</span>
          </div>
        </td>
        <td className="py-3 pl-1">
          <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
            {onCompare && (
              <button onClick={(e) => { e.stopPropagation(); onCompare(item.ticker); }}
                className="text-[11px] text-[var(--color-text-muted)]/50 hover:text-[var(--color-primary)] transition-colors">
                {t.common.compare}
              </button>
            )}
            <button onClick={(e) => { e.stopPropagation(); onRemove(item.ticker); }}
              className="text-[11px] text-[var(--color-text-muted)]/50 hover:text-risk-high transition-colors">
              {t.common.remove}
            </button>
          </div>
        </td>
      </tr>
    );
  }

  const allChecked = processed.length > 0 && selected.size === processed.length;

  const thead = (
    <thead>
      <tr className="text-left text-xs text-[var(--color-text-muted)] uppercase border-b border-[var(--color-border)]">
        <th className="pb-2 pr-1 w-8">
          <input type="checkbox" checked={allChecked} onChange={toggleAll}
            className="w-3.5 h-3.5 rounded border-[var(--color-border)] text-[var(--color-primary)] focus:ring-[var(--color-primary)]/20 cursor-pointer" />
        </th>
        <th className="pb-2 pr-4">{t.common.ticker}</th>
        <th className="pb-2 pr-4 hidden sm:table-cell">{t.common.sector}</th>
        <th className="pb-2 pr-4 text-right">{t.common.price}</th>
        <th className="pb-2 pr-2 hidden md:table-cell">{t.watchlistPage.sevenDayCol}</th>
        <th className="pb-2 pr-4 text-right">{t.watchlistPage.oneDayCol}</th>
        {showExtended && <th className="pb-2 pr-4 text-right hidden sm:table-cell">{extendedLabel}</th>}
        <th className="pb-2 pr-4 text-right hidden sm:table-cell">{t.watchlistPage.fiveDayCol}</th>
        <th className="pb-2 pr-4">{t.common.risk}</th>
        <th className="pb-2 pr-4 hidden sm:table-cell">{t.common.trend}</th>
        <th className="pb-2 pr-4 hidden lg:table-cell">{t.watchlistPage.topNews}</th>
        <th className="pb-2"></th>
      </tr>
    </thead>
  );

  const groups = grouped ? groupBySector(processed) : null;

  return (
    <div className="relative">
      {/* ── Control bar ── */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
        {/* Left: filter tabs + count */}
        <div className="flex items-center gap-1 flex-wrap">
          {filterOptions.map((opt) => (
            <button
              key={opt.key}
              onClick={() => onFilter(opt.key)}
              className={`px-3 py-1.5 text-xs rounded-md transition-colors ${
                filterBy === opt.key
                  ? "bg-[var(--color-primary)]/15 text-[var(--color-primary)] font-medium"
                  : "text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
              }`}
            >
              {opt.label}
            </button>
          ))}
          {filterBy !== "all" && (
            <span className="text-xs text-[var(--color-text-muted)] ml-1">
              {t.watchlistPage.filterCount.replace("{count}", String(filtered.length)).replace("{total}", String(items.length))}
            </span>
          )}
        </div>

        {/* Right: sort dropdown + group toggle + %/$ */}
        <div className="flex items-center gap-3 text-xs">
          {/* Sort as readable dropdown */}
          <div className="relative">
            <button
              onClick={() => setSortOpen((v) => !v)}
              className="flex items-center gap-1 text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
            >
              <span className="text-[var(--color-text-muted)]">{t.watchlistPage.sortLabel}</span>
              <span className="text-[var(--color-text)] font-medium">{activeSortLabel}{dirArrow}</span>
              <span className="text-[8px] ml-0.5">▾</span>
            </button>
            {sortOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setSortOpen(false)} />
                <div className="absolute right-0 top-full mt-1 z-20 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg shadow-lg py-1 min-w-[140px]">
                  {sortOptions.map((opt) => (
                    <button
                      key={opt.key}
                      onClick={() => { onSort(opt.key); setSortOpen(false); }}
                      className={`w-full text-left px-3 py-1.5 text-xs transition-colors ${
                        sortBy === opt.key
                          ? "text-[var(--color-primary)] font-medium bg-[var(--color-primary)]/5"
                          : "text-[var(--color-text-muted)] hover:bg-[var(--color-surface-overlay)]"
                      }`}
                    >
                      {opt.label}{sortBy === opt.key && opt.key !== "custom" ? dirArrow : ""}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Group toggle as readable label */}
          <button
            onClick={() => setGrouped((prev) => !prev)}
            className="flex items-center gap-1 text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
          >
            <span>{t.watchlistPage.groupLabel}</span>
            <span className={`font-medium ${grouped ? "text-[var(--color-primary)]" : "text-[var(--color-text)]"}`}>
              {grouped ? t.watchlistPage.groupSector : t.watchlistPage.groupNone}
            </span>
          </button>

          {/* %/$ segmented toggle */}
          <div className="inline-flex rounded-md border border-[var(--color-border)] overflow-hidden" title={perfDisplay === "percent" ? "Showing % change" : "Showing $ change"}>
            <button
              onClick={() => setPerfDisplay("percent")}
              className={`px-2.5 py-1 text-[11px] font-medium transition-colors ${
                perfDisplay === "percent"
                  ? "bg-[var(--color-primary)] text-white"
                  : "text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-surface-overlay)]"
              }`}
            >
              %
            </button>
            <button
              onClick={() => setPerfDisplay("absolute")}
              className={`px-2.5 py-1 text-[11px] font-medium border-l border-[var(--color-border)] transition-colors ${
                perfDisplay === "absolute"
                  ? "bg-[var(--color-primary)] text-white"
                  : "text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-surface-overlay)]"
              }`}
            >
              $
            </button>
          </div>
        </div>
      </div>

      {/* ── Table ── */}
      {processed.length === 0 ? (
        <p className="text-sm text-[var(--color-text-muted)] text-center py-8">{t.watchlistPage.noMatch}</p>
      ) : (
        <div className="overflow-x-auto">
          {groups ? (
            <div className="space-y-4">
              {groups.map((group) => (
                <div key={group.sector}>
                  <div className="flex items-center gap-2 mb-1 px-1">
                    <span className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wide">{tSector(t, group.sector)}</span>
                    <span className="text-[10px] text-[var(--color-text-muted)]/60">{group.items.length}</span>
                    <div className="flex-1 border-b border-[var(--color-border)]/50" />
                  </div>
                  <table className="w-full text-sm">{thead}<tbody className="divide-y divide-surface-border">{group.items.map((item, i) => renderRow(item, i))}</tbody></table>
                </div>
              ))}
            </div>
          ) : (
            <table className="w-full text-sm">{thead}<tbody className="divide-y divide-surface-border">{processed.map((item, i) => renderRow(item, i))}</tbody></table>
          )}
        </div>
      )}

      {/* ── Batch action bar ── */}
      {selected.size > 0 && (
        <div className="sticky bottom-20 sm:bottom-4 mt-4 flex items-center justify-center">
          <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] shadow-lg animate-slide-up">
            <span className="text-xs font-medium text-[var(--color-text)]">
              {t.watchlistPage.selectedCount.replace("{n}", String(selected.size))}
            </span>
            {onBatchCompare && selected.size >= 2 && selected.size <= 5 && (
              <button onClick={() => { onBatchCompare(Array.from(selected)); clearSelection(); }}
                className="px-3 py-1 text-xs rounded-lg bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white font-medium transition-colors">
                {t.watchlistPage.batchCompare}
              </button>
            )}
            {onBatchRemove && (
              <button onClick={() => { onBatchRemove(Array.from(selected)); clearSelection(); }}
                className="px-3 py-1 text-xs rounded-lg bg-risk-high/15 text-risk-high hover:bg-risk-high/25 font-medium transition-colors">
                {t.watchlistPage.batchRemove}
              </button>
            )}
            <button onClick={clearSelection} className="text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors">
              {t.watchlistPage.clearSelection}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export type { SortKey, SortDir, FilterKey };
