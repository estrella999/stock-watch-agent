"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import SectionCard from "@/components/cards/SectionCard";
import WatchlistTable from "@/components/watchlist/WatchlistTable";
import type { SortKey, FilterKey } from "@/components/watchlist/WatchlistTable";
import StateWrapper from "@/components/shared/StateWrapper";
import type { WatchlistItem, PageState } from "@/types";
import { mockWatchlistItems } from "@/data/mock";

const STORAGE_KEY = "swa-watchlist";

export default function WatchlistPage() {
  const router = useRouter();
  const [state, setState] = useState<PageState>("loading");
  const [items, setItems] = useState<WatchlistItem[]>([]);
  const [sortBy, setSortBy] = useState<SortKey>("risk_level");
  const [filterBy, setFilterBy] = useState<FilterKey>("all");

  useEffect(() => {
    // Simulate load delay
    const timer = setTimeout(() => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        const tickers: string[] = stored ? JSON.parse(stored) : [];

        if (tickers.length === 0) {
          // Show all mock data if no watchlist saved
          setItems(mockWatchlistItems);
        } else {
          setItems(
            mockWatchlistItems.filter((i) => tickers.includes(i.ticker))
          );
        }
        setState("success");
      } catch {
        setState("error");
      }
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  const handleRemove = (ticker: string) => {
    const next = items.filter((i) => i.ticker !== ticker);
    setItems(next);
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(next.map((i) => i.ticker))
    );
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-white">Watchlist</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            {items.length} stock{items.length !== 1 ? "s" : ""} tracked
          </p>
        </div>
      </div>

      <StateWrapper
        state={state}
        emptyMessage="Your watchlist is empty. Search for a stock to add it."
        loadingMessage="Loading watchlist..."
      >
        <SectionCard title="Watched Stocks">
          <WatchlistTable
            items={items}
            sortBy={sortBy}
            filterBy={filterBy}
            onSort={setSortBy}
            onFilter={setFilterBy}
            onRowClick={(ticker) => router.push(`/stock/${ticker}`)}
            onRemove={handleRemove}
            onCompare={(ticker) => router.push(`/compare?add=${ticker}`)}
          />
        </SectionCard>
      </StateWrapper>
    </div>
  );
}
