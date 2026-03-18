"use client";

import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "swa-watchlist";

export function useWatchlist() {
  const [tickers, setTickers] = useState<string[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setTickers(JSON.parse(stored));
    } catch {
      // ignore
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
