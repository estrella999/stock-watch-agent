"use client";

import { Suspense, useState, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import SectionCard from "@/components/cards/SectionCard";
import CompareTable from "@/components/compare/CompareTable";
import type { CompareStock } from "@/components/compare/CompareTable";
import TickerChip from "@/components/shared/TickerChip";
import TickerAutocomplete from "@/components/shared/TickerAutocomplete";
import { getComputedRiskProfile, getQuote, getNews, getSupportedTickers } from "@/services/overviewService";
import { useLocale } from "@/i18n/context";

const AVAILABLE = getSupportedTickers();
const MAX_COMPARE = 5;

export default function ComparePage() {
  return (
    <Suspense fallback={<div className="text-[var(--color-text-muted)] text-sm py-20 text-center" />}>
      <ComparePageInner />
    </Suspense>
  );
}

function ComparePageInner() {
  const { t } = useLocale();
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialTicker = searchParams.get("add")?.toUpperCase() ?? "";
  const validInitial = AVAILABLE.includes(initialTicker) ? initialTicker : "";
  const [selectedTickers, setSelectedTickers] = useState<string[]>(
    validInitial ? [validInitial] : []
  );

  const addTicker = useCallback(
    (ticker: string) => {
      const tk = ticker.toUpperCase();
      if (
        selectedTickers.length < MAX_COMPARE &&
        !selectedTickers.includes(tk) &&
        AVAILABLE.includes(tk)
      ) {
        setSelectedTickers([...selectedTickers, tk]);
      }
    },
    [selectedTickers]
  );

  const removeTicker = useCallback(
    (ticker: string) => {
      setSelectedTickers(selectedTickers.filter((tk) => tk !== ticker));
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
    (tk) => !selectedTickers.includes(tk)
  );

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-[var(--color-text)]">{t.comparePage.title}</h1>
        <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
          {t.comparePage.subtitle}
        </p>
      </div>

      {/* Search to add stocks */}
      {selectedTickers.length < MAX_COMPARE && (
        <div className="mb-4 max-w-md">
          <TickerAutocomplete
            onSelect={addTicker}
            placeholder={t.comparePage.addPlaceholder}
            exclude={selectedTickers}
          />
        </div>
      )}

      {/* Ticker selector chips */}
      {availableToAdd.length > 0 && (
        <div className="mb-6">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-[var(--color-text-muted)]">{t.comparePage.quickAdd}</span>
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
        <p className="text-xs text-[var(--color-text-muted)] mb-4">
          {t.comparePage.maxReached}
        </p>
      )}

      {/* Selected tickers bar */}
      {selectedTickers.length > 0 && (
        <div className="flex items-center gap-2 mb-4 flex-wrap">
          <span className="text-xs text-[var(--color-text-muted)]">{t.comparePage.comparing}</span>
          {selectedTickers.map((ticker) => (
            <span
              key={ticker}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[var(--color-primary)]/15 text-[var(--color-primary)] text-xs"
            >
              {ticker}
              <button
                onClick={() => removeTicker(ticker)}
                className="hover:text-[var(--color-text)] ml-0.5"
              >
                &times;
              </button>
            </span>
          ))}
        </div>
      )}

      <SectionCard title={t.comparePage.comparison}>
        <CompareTable stocks={compareData} onRemove={removeTicker} />
      </SectionCard>
    </div>
  );
}
