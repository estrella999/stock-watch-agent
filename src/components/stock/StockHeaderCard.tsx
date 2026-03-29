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
      <div className="mt-4 pt-4 border-t border-[var(--color-border)]">
        <button
          onClick={onSetAlert}
          className="w-full sm:w-auto px-4 py-2.5 rounded-btn bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white text-sm font-medium transition-colors mb-2"
        >
          {t.stock.setAlert}
        </button>
        <div className="flex items-center gap-4 text-xs">
          <button onClick={onAddWatchlist} className="text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors">
            {inWatchlist ? t.stock.inWatchlist : t.stock.addToWatchlist}
          </button>
          <button onClick={onAddCompare} className="text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors">
            {t.common.compare}
          </button>
          <button onClick={onAddPortfolio} className="text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors">
            {inPortfolio ? t.stock.inPortfolio : t.stock.addToPortfolio}
          </button>
        </div>
      </div>
    </div>
  );
}

