"use client";

import { useState, useEffect, useCallback } from "react";
import type { InvestorContext } from "@/types";
import { defaultInvestorContext } from "@/data/mock";

const STORAGE_KEY = "swa-investor-context";

/** Merge stored (possibly outdated) context with defaults so new fields always exist. */
function mergeWithDefaults(stored: Partial<InvestorContext>): InvestorContext {
  return {
    ...defaultInvestorContext,
    ...stored,
    // Deep-merge objects that may be partially present
    target_allocations: {
      ...defaultInvestorContext.target_allocations,
      ...(stored.target_allocations ?? {}),
    },
    // Arrays: use stored if present, otherwise default
    focus_sectors: stored.focus_sectors ?? defaultInvestorContext.focus_sectors,
    muted_tickers: stored.muted_tickers ?? defaultInvestorContext.muted_tickers,
    restricted_sectors: stored.restricted_sectors ?? defaultInvestorContext.restricted_sectors,
    excluded_tickers: stored.excluded_tickers ?? defaultInvestorContext.excluded_tickers,
  };
}

export function useInvestorContext() {
  const [context, setContext] = useState<InvestorContext>(defaultInvestorContext);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setContext(mergeWithDefaults(JSON.parse(stored)));
    } catch {
      // use default
    }
  }, []);

  const update = useCallback((next: InvestorContext) => {
    setContext(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }, []);

  const isFocusSector = useCallback(
    (sector: string) => context.focus_sectors.includes(sector),
    [context.focus_sectors]
  );

  const isMuted = useCallback(
    (ticker: string) => context.muted_tickers.includes(ticker.toUpperCase()),
    [context.muted_tickers]
  );

  /** Whether user has ever saved a custom plan (vs. using defaults) */
  const hasCustomPlan = typeof window !== "undefined" && !!localStorage.getItem(STORAGE_KEY);

  return { context, update, isFocusSector, isMuted, hasCustomPlan };
}
