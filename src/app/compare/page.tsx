"use client";

import { Suspense, useState, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import SectionCard from "@/components/cards/SectionCard";
import CompareTable from "@/components/compare/CompareTable";
import type { CompareStock } from "@/components/compare/CompareTable";
import TickerChip from "@/components/shared/TickerChip";
import SearchInput from "@/components/shared/SearchInput";
import { getComputedRiskProfile, getQuote, getNews, getSupportedTickers } from "@/services/overviewService";

const AVAILABLE = getSupportedTickers();
const MAX_COMPARE = 5;

export default function ComparePage() {
  return (
    <Suspense fallback={<div className="text-slate-500 text-sm py-20 text-center">Loading...</div>}>
      <ComparePageInner />
    </Suspense>
  );
}

function ComparePageInner() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialTicker = searchParams.get("add")?.toUpperCase() ?? "";
  const validInitial = AVAILABLE.includes(initialTicker) ? initialTicker : "";
  const [selectedTickers, setSelectedTickers] = useState<string[]>(
    validInitial ? [validInitial] : []
  );

  const addTicker = useCallback(
    (ticker: string) => {
      const t = ticker.toUpperCase();
      if (
        selectedTickers.length < MAX_COMPARE &&
        !selectedTickers.includes(t) &&
        AVAILABLE.includes(t)
      ) {
        setSelectedTickers([...selectedTickers, t]);
      }
    },
    [selectedTickers]
  );

  const removeTicker = useCallback(
    (ticker: string) => {
      setSelectedTickers(selectedTickers.filter((t) => t !== ticker));
    },
    [selectedTickers]
  );

  const compareData: CompareStock[] = selectedTickers
    .map((ticker) => {
      const quote = getQuote(ticker);
      const risk = getComputedRiskProfile(ticker);
      const news = getNews(ticker);
      if (!quote || !risk) return null;
      return {
        quote,
        risk,
        highImportanceNewsCount: news.filter((n) => n.importance === "high").length,
        bearishNewsCount: news.filter((n) => n.sentiment === "bearish").length,
      };
    })
    .filter((d): d is CompareStock => d !== null);

  const availableToAdd = AVAILABLE.filter(
    (t) => !selectedTickers.includes(t)
  );

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-white">Compare Stocks</h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Select 2–5 stocks for side-by-side comparison
        </p>
      </div>

      {/* Search to add stocks */}
      {selectedTickers.length < MAX_COMPARE && (
        <div className="mb-4 max-w-md">
          <SearchInput
            onSubmit={addTicker}
            placeholder="Add a stock to compare..."
          />
        </div>
      )}

      {/* Ticker selector chips */}
      {availableToAdd.length > 0 && (
        <div className="mb-6">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-slate-500">Quick add:</span>
            {availableToAdd.map((ticker) => (
              <TickerChip
                key={ticker}
                ticker={ticker}
                onClick={addTicker}
              />
            ))}
          </div>
        </div>
      )}

      {selectedTickers.length >= MAX_COMPARE && (
        <p className="text-xs text-slate-500 mb-4">
          Maximum {MAX_COMPARE} stocks reached
        </p>
      )}

      {/* Selected tickers bar */}
      {selectedTickers.length > 0 && (
        <div className="flex items-center gap-2 mb-4 flex-wrap">
          <span className="text-xs text-slate-500">Comparing:</span>
          {selectedTickers.map((ticker) => (
            <span
              key={ticker}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-accent/15 text-accent-hover text-xs"
            >
              {ticker}
              <button
                onClick={() => removeTicker(ticker)}
                className="hover:text-white ml-0.5"
              >
                &times;
              </button>
            </span>
          ))}
        </div>
      )}

      <SectionCard title="Comparison">
        <CompareTable stocks={compareData} onRemove={removeTicker} />
      </SectionCard>
    </div>
  );
}
