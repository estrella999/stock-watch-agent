"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect, useCallback } from "react";
import SearchInput from "@/components/shared/SearchInput";
import TickerChip from "@/components/shared/TickerChip";
import RiskBadge from "@/components/badges/RiskBadge";
import TrendBadge from "@/components/badges/TrendBadge";
import MarketStressPanel from "@/components/portfolio/MarketStressPanel";
import { mockPortfolioHoldings } from "@/data/mock";
import { getComputedRiskProfile, getQuote, getSupportedTickers, getTopStressOverview } from "@/services/overviewService";
import { useWatchlist } from "@/hooks/useWatchlist";
import type { MarketStressItem, PortfolioHolding } from "@/types";

const EXAMPLE_TICKERS = ["AAPL", "NVDA", "TSLA", "MSFT", "META"];
const AVAILABLE_TICKERS = getSupportedTickers();
const RECENT_KEY = "swa-recent-viewed";
const PORTFOLIO_KEY = "swa-portfolio";

export default function HomePage() {
  const router = useRouter();
  const watchlist = useWatchlist();
  const [recentTickers, setRecentTickers] = useState<string[]>([]);
  const [stressItems, setStressItems] = useState<MarketStressItem[]>([]);
  const [hasHoldings, setHasHoldings] = useState<boolean | null>(null);
  const [searchError, setSearchError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(RECENT_KEY);
      if (stored) setRecentTickers(JSON.parse(stored));
    } catch {
      // ignore
    }

    // Load portfolio from localStorage and compute stress items
    try {
      const storedPortfolio = localStorage.getItem(PORTFOLIO_KEY);
      if (storedPortfolio) {
        const holdings: PortfolioHolding[] = JSON.parse(storedPortfolio);
        if (holdings.length > 0) {
          setHasHoldings(true);
          setStressItems(getTopStressOverview(holdings, 3));
        } else {
          setHasHoldings(false);
        }
      } else {
        // Fall back to mock portfolio for demo
        setHasHoldings(true);
        setStressItems(getTopStressOverview(mockPortfolioHoldings, 3));
      }
    } catch {
      setHasHoldings(false);
    }
  }, []);

  // Validated search — only navigate if ticker is supported
  const handleSearch = useCallback(
    (ticker: string) => {
      setSearchError(null);
      if (AVAILABLE_TICKERS.includes(ticker)) {
        router.push(`/stock/${ticker}`);
      } else {
        setSearchError(ticker);
      }
    },
    [router]
  );

  // Navigate without adding to recently viewed (detail page handles that)
  const navigate = (ticker: string) => {
    setSearchError(null);
    router.push(`/stock/${ticker}`);
  };

  const toggleWatchlist = useCallback(
    (ticker: string, e: React.MouseEvent) => {
      e.stopPropagation();
      watchlist.has(ticker) ? watchlist.remove(ticker) : watchlist.add(ticker);
    },
    [watchlist]
  );

  const addToCompare = useCallback(
    (ticker: string, e: React.MouseEvent) => {
      e.stopPropagation();
      router.push(`/compare?add=${ticker}`);
    },
    [router]
  );

  return (
    <div className="max-w-2xl mx-auto flex flex-col items-center gap-6 py-6 sm:gap-10 sm:py-12 animate-fade-in">
      {/* Hero */}
      <div className="text-center">
        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
          Stock Watch Agent
        </h1>
        <p className="text-slate-400 text-sm max-w-md">
          AI-powered stock monitoring and risk dashboard. Track stocks,
          understand risk changes, and stay on top of important events.
        </p>
      </div>

      {/* Search */}
      <div className="w-full">
        <SearchInput onSubmit={handleSearch} large />
        {/* Search error: unsupported ticker */}
        {searchError && (
          <div className="mt-3 rounded-lg bg-surface-raised border border-surface-border px-4 py-3">
            <p className="text-sm text-slate-400 mb-2">
              <span className="font-semibold text-white">{searchError}</span> is not available in this demo.
            </p>
            <div className="flex flex-wrap gap-2">
              {EXAMPLE_TICKERS.map((t) => (
                <TickerChip key={t} ticker={t} onClick={navigate} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Example tickers */}
      {!searchError && (
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs text-slate-500 uppercase tracking-wider">
            Try an example
          </span>
          <div className="flex flex-wrap justify-center gap-2">
            {EXAMPLE_TICKERS.map((t) => (
              <TickerChip key={t} ticker={t} onClick={navigate} />
            ))}
          </div>
        </div>
      )}

      {/* ── Needs Attention Now — main module ── */}
      {hasHoldings === true && (
        <div className="w-full">
          <MarketStressPanel
            items={stressItems}
            variant="compact"
            onItemAction={(ticker, action) => {
              if (action === "details") router.push(`/stock/${ticker}`);
              else if (action === "watchlist") {
                watchlist.has(ticker) ? watchlist.remove(ticker) : watchlist.add(ticker);
              }
              else if (action === "compare") router.push(`/compare?add=${ticker}`);
            }}
          />
        </div>
      )}
      {hasHoldings === false && (
        <div className="w-full rounded-xl bg-surface-raised border border-surface-border p-4">
          <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">
            Stress Monitoring
          </p>
          <p className="text-sm text-slate-400">
            Add holdings to your portfolio to enable stress monitoring.
            Visit any stock detail page and use &quot;Add to Portfolio&quot; to get started.
          </p>
        </div>
      )}

      {/* ── Market Preview — discovery module ── */}
      <div className="w-full">
        <div className="mb-3">
          <h2 className="text-xs text-slate-500 uppercase tracking-wider">
            Market Preview
          </h2>
          <p className="text-[10px] text-slate-600 mt-0.5">
            Discover stocks to track
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {EXAMPLE_TICKERS.slice(0, 4).map((ticker) => {
            const quote = getQuote(ticker);
            const risk = getComputedRiskProfile(ticker);
            if (!quote || !risk) return null;
            const perfColor =
              quote.perf_1d > 0
                ? "text-risk-low"
                : quote.perf_1d < 0
                  ? "text-risk-high"
                  : "text-slate-400";
            const inWl = watchlist.has(ticker);
            return (
              <div
                key={ticker}
                onClick={() => navigate(ticker)}
                className="flex flex-col gap-2 p-4 rounded-xl bg-surface-raised border border-surface-border hover:border-accent/30 transition-colors cursor-pointer group"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-sm font-semibold text-white">
                      {quote.ticker}
                    </span>
                    <span className="text-xs text-slate-500 ml-2">
                      {quote.sector}
                      {quote.theme && (
                        <span className="hidden sm:inline text-slate-600"> · {quote.theme}</span>
                      )}
                    </span>
                  </div>
                  <RiskBadge level={risk.risk_level} compact />
                </div>
                <div className="flex items-end justify-between">
                  <span className="text-lg font-bold text-white">
                    ${quote.current_price.toFixed(2)}
                  </span>
                  <span className={`text-sm font-medium ${perfColor}`} title="1 Day Return">
                    {quote.perf_1d > 0 ? "+" : ""}
                    {quote.perf_1d.toFixed(2)}%
                  </span>
                </div>
                {/* Quick actions */}
                <div className="flex items-center gap-2 pt-2 border-t border-surface-border">
                  <button
                    onClick={(e) => { e.stopPropagation(); navigate(ticker); }}
                    className="px-3 py-2 text-xs rounded-md border text-slate-500 border-surface-border hover:text-slate-300 hover:border-slate-500 transition-colors active:scale-[0.96]"
                  >
                    Details
                  </button>
                  <button
                    onClick={(e) => toggleWatchlist(ticker, e)}
                    className={`px-3 py-2 text-xs rounded-md border transition-colors active:scale-[0.96] ${
                      inWl
                        ? "bg-accent/15 text-accent-hover border-accent/30"
                        : "text-slate-500 border-surface-border hover:text-slate-300 hover:border-slate-500"
                    }`}
                  >
                    {inWl ? "★ Watching" : "☆ Watch"}
                  </button>
                  <button
                    onClick={(e) => addToCompare(ticker, e)}
                    className="px-3 py-2 text-xs rounded-md border text-slate-500 border-surface-border hover:text-slate-300 hover:border-slate-500 transition-colors active:scale-[0.96]"
                  >
                    Compare
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Recently Viewed — compact strip, only if 2+ visits ── */}
      {recentTickers.length >= 2 && (
        <div className="w-full">
          <h2 className="text-xs text-slate-500 uppercase tracking-wider mb-2">
            Recently Viewed
          </h2>
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-thin">
            {recentTickers.map((ticker) => {
              const quote = getQuote(ticker);
              const risk = getComputedRiskProfile(ticker);
              if (!quote) return null;
              return (
                <button
                  key={ticker}
                  onClick={() => navigate(ticker)}
                  className="shrink-0 flex items-center gap-2 px-3 py-2 rounded-lg bg-surface-raised border border-surface-border hover:border-accent/30 transition-colors"
                >
                  <span className="text-xs font-semibold text-white">
                    {quote.ticker}
                  </span>
                  <span className="text-xs text-slate-400">
                    ${quote.current_price.toFixed(2)}
                  </span>
                  {risk && <RiskBadge level={risk.risk_level} compact />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
