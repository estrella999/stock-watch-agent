"use client";

import type { StockQuote, RiskLevel, RiskTrend } from "@/types";
import { useLocale } from "@/i18n/context";
import { tSector, tTheme } from "@/i18n/helpers";
import RiskBadge from "@/components/badges/RiskBadge";
import TrendBadge from "@/components/badges/TrendBadge";

interface StockHeaderCardProps {
  quote: StockQuote;
  riskLevel: RiskLevel;
  riskTrend: RiskTrend;
  onAddWatchlist?: () => void;
  onAddCompare?: () => void;
  onAddPortfolio?: () => void;
  onSetAlert?: () => void;
  inWatchlist?: boolean;
  inPortfolio?: boolean;
}

function PerfCell({ label, tooltip, value }: { label: string; tooltip: string; value: number }) {
  const color =
    value > 0
      ? "text-risk-low"
      : value < 0
        ? "text-risk-high"
        : "text-[var(--color-text-muted)]";
  const sign = value > 0 ? "+" : "";
  return (
    <div className="flex flex-col items-center gap-0.5" title={tooltip}>
      <span className="text-[10px] text-[var(--color-text-muted)] uppercase">{label}</span>
      <span className={`text-sm font-medium ${color}`}>
        {sign}
        {value.toFixed(2)}%
      </span>
    </div>
  );
}

export default function StockHeaderCard({
  quote,
  riskLevel,
  riskTrend,
  onAddWatchlist,
  onAddCompare,
  onAddPortfolio,
  onSetAlert,
  inWatchlist,
  inPortfolio,
}: StockHeaderCardProps) {
  const { t, locale } = useLocale();
  return (
    <div className="rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] p-4 sm:p-5">
      {/* Top row */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-xl sm:text-2xl font-bold text-[var(--color-text)]">{quote.ticker}</h1>
            <RiskBadge level={riskLevel} />
            <TrendBadge trend={riskTrend} />
          </div>
          <p className="text-sm text-[var(--color-text-muted)] mt-0.5">
            {quote.company_name} &middot; {tSector(t, quote.sector)}
            {quote.theme && (
              <span className="text-[var(--color-text-muted)]"> &middot; {tTheme(t, quote.theme)}</span>
            )}
          </p>
        </div>
        <div className="sm:text-right">
          <p className="text-xl sm:text-2xl font-bold text-[var(--color-text)]">
            ${quote.current_price.toFixed(2)}
          </p>
          <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
            {t.stock.updated} {new Date(quote.updated_at).toLocaleDateString(locale === "zh" ? "zh-CN" : "en-US", { month: "short", day: "numeric", year: "numeric" })}
          </p>
        </div>
      </div>

      {/* Performance row */}
      <div className="mt-4 pt-4 border-t border-[var(--color-border)]">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] block mb-2">{t.stock.pricePerformance}</span>
      </div>
      <div className="flex items-center justify-between sm:justify-start sm:gap-6">
        <PerfCell label={t.stock.oneDay} tooltip={t.stock.oneDayReturn} value={quote.perf_1d} />
        <PerfCell label={t.stock.fiveDay} tooltip={t.stock.fiveDayReturn} value={quote.perf_5d} />
        <PerfCell label={t.stock.oneMonth} tooltip={t.stock.oneMonthReturn} value={quote.perf_1m} />
        <PerfCell label={t.stock.oneYear} tooltip={t.stock.oneYearReturn} value={quote.perf_1y} />
      </div>

      {/* Actions */}
      <div className="mt-4 pt-4 border-t border-[var(--color-border)] flex flex-wrap items-center gap-2">
        <button
          onClick={onSetAlert}
          className="px-3.5 py-1.5 rounded-lg bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white text-xs font-medium transition-colors flex items-center gap-1.5"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
          {t.stock.setAlert}
        </button>
        <button
          onClick={onAddWatchlist}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 border ${
            inWatchlist
              ? "bg-[var(--color-primary)]/10 text-[var(--color-primary)] border-[var(--color-primary)]/25"
              : "bg-[var(--color-surface-overlay)] text-[var(--color-text-muted)] border-[var(--color-border)] hover:border-[var(--color-primary)]/40 hover:text-[var(--color-primary)]"
          }`}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill={inWatchlist ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          {inWatchlist ? t.stock.inWatchlist.replace("★ ", "") : t.stock.addToWatchlist.replace("☆ ", "")}
        </button>
        <button
          onClick={onAddPortfolio}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 border ${
            inPortfolio
              ? "bg-[var(--color-primary)]/10 text-[var(--color-primary)] border-[var(--color-primary)]/25"
              : "bg-[var(--color-surface-overlay)] text-[var(--color-text-muted)] border-[var(--color-border)] hover:border-[var(--color-primary)]/40 hover:text-[var(--color-primary)]"
          }`}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
          {inPortfolio ? t.stock.inPortfolio : t.stock.addToPortfolio}
        </button>
        <button
          onClick={onAddCompare}
          className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 border bg-[var(--color-surface-overlay)] text-[var(--color-text-muted)] border-[var(--color-border)] hover:border-[var(--color-primary)]/40 hover:text-[var(--color-primary)]"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
          {t.common.compare}
        </button>
      </div>
    </div>
  );
}

