"use client";

import { useState, useEffect, useCallback } from "react";
import type { PortfolioHolding } from "@/types";

const STORAGE_KEY = "swa-portfolio";
const MAX_HOLDINGS = 20;

export function usePortfolio() {
  const [holdings, setHoldings] = useState<PortfolioHolding[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setHoldings(JSON.parse(stored));
    } catch {
      // ignore
    }
  }, []);

  const persist = (next: PortfolioHolding[]) => {
    setHoldings(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const add = useCallback(
    (ticker: string) => {
      const t = ticker.toUpperCase();
      if (holdings.length >= MAX_HOLDINGS) return;
      if (holdings.some((h) => h.ticker === t)) return;

      const next = [...holdings, { ticker: t, weight: 0 }];
      // Auto equal-weight
      const w = Math.round((1 / next.length) * 100) / 100;
      persist(next.map((h) => ({ ...h, weight: w })));
    },
    [holdings]
  );

  const remove = useCallback(
    (ticker: string) => {
      const next = holdings.filter((h) => h.ticker !== ticker.toUpperCase());
      if (next.length === 0) {
        persist([]);
        return;
      }
      const w = Math.round((1 / next.length) * 100) / 100;
      persist(next.map((h) => ({ ...h, weight: w })));
    },
    [holdings]
  );

  const updateWeight = useCallback(
    (ticker: string, weight: number) => {
      persist(
        holdings.map((h) =>
          h.ticker === ticker.toUpperCase() ? { ...h, weight } : h
        )
      );
    },
    [holdings]
  );

  const has = useCallback(
    (ticker: string) =>
      holdings.some((h) => h.ticker === ticker.toUpperCase()),
    [holdings]
  );

  return { holdings, add, remove, updateWeight, has, isFull: holdings.length >= MAX_HOLDINGS };
}
