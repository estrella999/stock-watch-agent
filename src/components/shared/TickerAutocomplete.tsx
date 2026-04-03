"use client";

import { useState, useRef, useEffect, useMemo, useCallback } from "react";
import { mockQuotes } from "@/data/mock";
import { useLocale } from "@/i18n/context";
import { tSector } from "@/i18n/helpers";

interface StockOption {
  ticker: string;
  name: string;
  sector: string;
}

const ALL_STOCKS: StockOption[] = Object.values(mockQuotes).map((q) => ({
  ticker: q.ticker,
  name: q.company_name,
  sector: q.sector,
}));

/* ── Single-select mode ── */
interface SingleProps {
  mode?: "single";
  onSelect: (ticker: string) => void;
  placeholder?: string;
  large?: boolean;
  /** Tickers to exclude from suggestions */
  exclude?: string[];
  /** If false, keep the selected ticker displayed after selection (default: true) */
  clearOnSelect?: boolean;
}

/* ── Multi-select mode (chip input) ── */
interface MultiProps {
  mode: "multi";
  value: string[];
  onChange: (tickers: string[]) => void;
  placeholder?: string;
  large?: boolean;
  exclude?: string[];
}

type Props = SingleProps | MultiProps;

export default function TickerAutocomplete(props: Props) {
  const { placeholder, large, exclude = [] } = props;
  const isMulti = props.mode === "multi";

  const { t } = useLocale();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [highlightIdx, setHighlightIdx] = useState(0);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const selectedSet = useMemo(() => {
    const s = new Set(exclude);
    if (isMulti) (props as MultiProps).value.forEach((t) => s.add(t));
    return s;
  }, [isMulti, exclude, isMulti ? (props as MultiProps).value : null]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const pool = ALL_STOCKS.filter((s) => !selectedSet.has(s.ticker));
    if (!q) return pool.slice(0, 8);
    return pool
      .filter(
        (s) =>
          s.ticker.toLowerCase().includes(q) ||
          s.name.toLowerCase().includes(q)
      )
      .slice(0, 8);
  }, [query, selectedSet]);

  // close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // scroll highlighted item into view
  useEffect(() => {
    if (!open || !listRef.current) return;
    const el = listRef.current.children[highlightIdx] as HTMLElement | undefined;
    el?.scrollIntoView({ block: "nearest" });
  }, [highlightIdx, open]);

  const selectTicker = useCallback(
    (ticker: string) => {
      if (isMulti) {
        const mp = props as MultiProps;
        if (!mp.value.includes(ticker)) {
          mp.onChange([...mp.value, ticker]);
        }
        setQuery("");
      } else {
        const sp = props as SingleProps;
        sp.onSelect(ticker);
        const shouldClear = sp.clearOnSelect !== false;
        setQuery(shouldClear ? "" : ticker);
      }
      setOpen(false);
      setHighlightIdx(0);
    },
    [isMulti, props]
  );

  const removeTicker = useCallback(
    (ticker: string) => {
      if (!isMulti) return;
      const mp = props as MultiProps;
      mp.onChange(mp.value.filter((t) => t !== ticker));
    },
    [isMulti, props]
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!open && e.key !== "Escape") {
      if (query.trim()) setOpen(true);
      return;
    }
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setHighlightIdx((i) => Math.min(i + 1, filtered.length - 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        setHighlightIdx((i) => Math.max(i - 1, 0));
        break;
      case "Enter":
        e.preventDefault();
        if (filtered[highlightIdx]) {
          selectTicker(filtered[highlightIdx].ticker);
        }
        break;
      case "Escape":
        setOpen(false);
        break;
    }
  };

  const inputSize = large ? "px-5 py-3 text-base" : "px-3 py-2 text-sm";

  return (
    <div ref={wrapperRef} className="relative w-full">
      {/* Multi-mode chips */}
      {isMulti && (props as MultiProps).value.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-2">
          {(props as MultiProps).value.map((tk) => {
            const stock = ALL_STOCKS.find((s) => s.ticker === tk);
            return (
              <span
                key={tk}
                className="inline-flex items-center gap-1 px-2 py-0.5 text-xs rounded-md bg-[var(--color-surface-overlay)] border border-[var(--color-border)] text-[var(--color-text)]"
              >
                <span className="font-medium">{tk}</span>
                {stock && (
                  <span className="text-[var(--color-text-muted)]">{stock.name}</span>
                )}
                <button
                  type="button"
                  onClick={() => removeTicker(tk)}
                  className="text-[var(--color-text-muted)]/60 hover:text-risk-high transition-colors ml-0.5"
                >
                  &times;
                </button>
              </span>
            );
          })}
        </div>
      )}

      {/* Input */}
      <input
        type="text"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
          setHighlightIdx(0);
        }}
        onFocus={() => { if (query.trim() || filtered.length > 0) setOpen(true); }}
        onKeyDown={handleKeyDown}
        placeholder={placeholder ?? t.nav.searchTicker}
        className={`w-full rounded-lg bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text)] placeholder-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 transition-all duration-200 ${inputSize}`}
      />

      {/* Dropdown */}
      {open && filtered.length > 0 && (
        <ul
          ref={listRef}
          className="absolute z-50 mt-1 w-full max-h-64 overflow-y-auto rounded-lg bg-[var(--color-surface)] border border-[var(--color-border)] shadow-lg py-1"
        >
          {filtered.map((stock, idx) => (
            <li
              key={stock.ticker}
              onMouseDown={(e) => {
                e.preventDefault();
                selectTicker(stock.ticker);
              }}
              onMouseEnter={() => setHighlightIdx(idx)}
              className={`flex items-center gap-3 px-3 py-2 cursor-pointer transition-colors ${
                idx === highlightIdx
                  ? "bg-[var(--color-primary)]/10"
                  : "hover:bg-[var(--color-surface-overlay)]"
              }`}
            >
              <span className="text-sm font-semibold text-[var(--color-text)] w-14 shrink-0">
                {stock.ticker}
              </span>
              <span className="text-sm text-[var(--color-text-muted)] truncate flex-1">
                {stock.name}
              </span>
              <span className="text-[10px] text-[var(--color-text-muted)]/60 shrink-0">
                {tSector(t, stock.sector)}
              </span>
            </li>
          ))}
        </ul>
      )}

      {/* No results */}
      {open && query.trim() && filtered.length === 0 && (
        <div className="absolute z-50 mt-1 w-full rounded-lg bg-[var(--color-surface)] border border-[var(--color-border)] shadow-lg px-3 py-3">
          <p className="text-sm text-[var(--color-text-muted)]">
            {t.common.noResults}
          </p>
        </div>
      )}
    </div>
  );
}
