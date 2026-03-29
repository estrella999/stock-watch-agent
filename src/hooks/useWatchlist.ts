"use client";

import { useState, useEffect, useCallback } from "react";
import { mockWatchlistItems } from "@/data/mock";

const STORAGE_KEY = "swa-watchlist";

// Default watchlist from mock data (used when localStorage is empty)
const DEFAULT_TICKERS = mockWatchlistItems.map((w) => w.ticker);

export function useWatchlist() {
  const [tickers, setTickers] = useState<string[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setTickers(parsed.length > 0 ? parsed : DEFAULT_TICKERS);
      } else {
        // First time — seed from mock data
        setTickers(DEFAULT_TICKERS);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_TICKERS));
      }
    } catch {
      setTickers(DEFAULT_TICKERS);
    }
  }, []);

  const persist = (next: string[]) => {
    setTickers(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const add = useCallback(
    (ticker: string) => {
      const t = ticker.toUpperCase();
      if (!tickers.includes(t)) persist([...tickers, t]);
    },
    [tickers]
  );

  const remove = useCallback(
    (ticker: string) => {
      persist(tickers.filter((t) => t !== ticker.toUpperCase()));
    },
    [tickers]
  );

  const has = useCallback(
    (ticker: string) => tickers.includes(ticker.toUpperCase()),
    [tickers]
  );

  return { tickers, add, remove, has };
}
