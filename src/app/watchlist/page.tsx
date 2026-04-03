"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import SectionCard from "@/components/cards/SectionCard";
import WatchlistTable from "@/components/watchlist/WatchlistTable";
import type { SortKey, SortDir, FilterKey } from "@/components/watchlist/WatchlistTable";
import StateWrapper from "@/components/shared/StateWrapper";
import { useToast } from "@/components/shared/Toast";
import type { WatchlistItem, PageState } from "@/types";
import { mockWatchlistItems } from "@/data/mock";
import { useLocale } from "@/i18n/context";
import { useTranslateWatchlistItems } from "@/i18n/useContentZh";
import { getMarketSession, EVALUATION_DATE, formatDateShortUTC } from "@/lib/marketTime";

const STORAGE_KEY = "swa-watchlist";

export default function WatchlistPage() {
  const router = useRouter();
  const { t } = useLocale();
  const { toast } = useToast();
  const [state, setState] = useState<PageState>("loading");
  const [items, setItems] = useState<WatchlistItem[]>([]);
  const [sortBy, setSortBy] = useState<SortKey>("risk_level");
  const [sortDir, setSortDir] = useState<SortDir>("asc");
  const [filterBy, setFilterBy] = useState<FilterKey>("all");
  const tItems = useTranslateWatchlistItems(items);

  const undoRef = useRef<{ item: WatchlistItem; index: number } | null>(null);

  const session = getMarketSession(EVALUATION_DATE);
  const sessionLabel: Record<string, string> = {
    market_open: t.watchlistPage.marketOpen,
    pre_market: t.watchlistPage.preMarket,
    after_hours: t.watchlistPage.afterHours,
    weekend: t.watchlistPage.marketClosed,
  };
  const sessionDot: Record<string, string> = {
    market_open: "bg-risk-low",
    pre_market: "bg-risk-medium",
    after_hours: "bg-risk-medium",
    weekend: "bg-[var(--color-text-muted)]",
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        const tickers: string[] = stored ? JSON.parse(stored) : [];

        if (tickers.length === 0) {
          setItems(mockWatchlistItems);
        } else {
          const mapped = tickers
            .map((tk) => mockWatchlistItems.find((i) => i.ticker === tk))
            .filter(Boolean) as WatchlistItem[];
          setItems(mapped);
        }
        setState("success");
      } catch {
        setState("error");
      }
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  const persistItems = (next: WatchlistItem[]) => {
    setItems(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next.map((i) => i.ticker)));
  };

  const handleSort = (key: SortKey) => {
    if (key === "custom") {
      setSortBy("custom");
      return;
    }
    if (key === sortBy) {
      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortBy(key);
      setSortDir("asc");
    }
  };

  const handleRemove = (ticker: string) => {
    const idx = items.findIndex((i) => i.ticker === ticker);
    if (idx === -1) return;
    const removed = items[idx];
    const next = items.filter((i) => i.ticker !== ticker);
    persistItems(next);

    undoRef.current = { item: removed, index: idx };

    toast(
      t.watchlistPage.removedUndo.replace("{ticker}", ticker),
      {
        type: "info",
        action: {
          label: t.watchlistPage.undo,
          onClick: () => {
            const ref = undoRef.current;
            if (!ref) return;
            setItems((prev) => {
              const restored = [...prev];
              restored.splice(ref.index, 0, ref.item);
              localStorage.setItem(STORAGE_KEY, JSON.stringify(restored.map((i) => i.ticker)));
              return restored;
            });
            undoRef.current = null;
          },
        },
      }
    );
  };

  const handleBatchRemove = (tickers: string[]) => {
    const tickerSet = new Set(tickers);
    const next = items.filter((i) => !tickerSet.has(i.ticker));
    persistItems(next);
    toast(
      t.watchlistPage.batchRemoved.replace("{n}", String(tickers.length)),
      { type: "info" }
    );
  };

  const handleReorder = (reordered: WatchlistItem[]) => {
    persistItems(reordered);
  };

  const handleBatchCompare = (tickers: string[]) => {
    router.push(`/compare?add=${tickers.join(",")}`);
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Page header — title + market status only, no input */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-[var(--color-text)]">{t.watchlistPage.title}</h1>
          <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
            {items.length} {t.watchlistPage.stocksTracked}
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-[var(--color-text-muted)]">
          <span className="flex items-center gap-1.5">
            <span className={`inline-block w-1.5 h-1.5 rounded-full ${sessionDot[session]} ${session === "market_open" ? "animate-pulse" : ""}`} />
            {sessionLabel[session]}
          </span>
          <span className="hidden sm:inline text-[var(--color-text-muted)]/50">·</span>
          <span className="hidden sm:inline">
            {t.watchlistPage.dataAsOf} {formatDateShortUTC(EVALUATION_DATE)}
          </span>
        </div>
      </div>

      <StateWrapper
        state={state}
        emptyMessage={t.watchlistPage.emptyMessage}
        loadingMessage={t.watchlistPage.loadingMessage}
      >
        <SectionCard title={t.watchlistPage.watchedStocks}>
          <WatchlistTable
            items={tItems}
            sortBy={sortBy}
            sortDir={sortDir}
            filterBy={filterBy}
            marketSession={session}
            onSort={handleSort}
            onFilter={setFilterBy}
            onRowClick={(ticker) => router.push(`/stock/${ticker}`)}
            onRemove={handleRemove}
            onBatchRemove={handleBatchRemove}
            onReorder={handleReorder}
            onCompare={(ticker) => router.push(`/compare?add=${ticker}`)}
            onBatchCompare={handleBatchCompare}
          />
        </SectionCard>
      </StateWrapper>

      {/* Disclaimer — subtle, page-bottom, not a full-width banner */}
      <p className="text-[10px] text-[var(--color-text-muted)]/50 text-center mt-6 mb-2">
        {t.disclaimer.text}
      </p>
    </div>
  );
}
