import type { StockQuote, RiskLevel, RiskTrend } from "@/types";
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
        : "text-slate-400";
  const sign = value > 0 ? "+" : "";
  return (
    <div className="flex flex-col items-center gap-0.5" title={tooltip}>
      <span className="text-[10px] text-slate-500 uppercase">{label}</span>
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
  return (
    <div className="rounded-xl bg-surface-raised border border-surface-border p-4 sm:p-5">
      {/* Top row */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-xl sm:text-2xl font-bold text-white">{quote.ticker}</h1>
            <RiskBadge level={riskLevel} />
            <TrendBadge trend={riskTrend} />
          </div>
          <p className="text-sm text-slate-400 mt-0.5">
            {quote.company_name} &middot; {quote.sector}
            {quote.theme && (
              <span className="text-slate-500"> &middot; {quote.theme}</span>
            )}
          </p>
        </div>
        <div className="sm:text-right">
          <p className="text-xl sm:text-2xl font-bold text-white">
            ${quote.current_price.toFixed(2)}
          </p>
          <p className="text-xs text-slate-500 mt-0.5">
            Updated {new Date(quote.updated_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
          </p>
        </div>
      </div>

      {/* Performance row */}
      <div className="mt-4 pt-4 border-t border-surface-border">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 block mb-2">Price Performance</span>
      </div>
      <div className="flex items-center justify-between sm:justify-start sm:gap-6">
        <PerfCell label="1 Day" tooltip="1 Day Return" value={quote.perf_1d} />
        <PerfCell label="5 Day" tooltip="5 Day Return" value={quote.perf_5d} />
        <PerfCell label="1 Mo" tooltip="1 Month Return" value={quote.perf_1m} />
        <PerfCell label="1 Year" tooltip="1 Year Return" value={quote.perf_1y} />
      </div>

      {/* Actions — grid on mobile for better touch targets */}
      <div className="grid grid-cols-2 sm:flex sm:items-center gap-2 mt-4 pt-4 border-t border-surface-border">
        <ActionButton
          onClick={onAddWatchlist}
          active={inWatchlist}
          label={inWatchlist ? "★ In Watchlist" : "☆ Add to Watchlist"}
        />
        <ActionButton onClick={onAddCompare} label="Compare" />
        <ActionButton
          onClick={onAddPortfolio}
          active={inPortfolio}
          label={inPortfolio ? "In Portfolio" : "Add to Portfolio"}
        />
        <ActionButton onClick={onSetAlert} label="Set Alert" />
      </div>
    </div>
  );
}

function ActionButton({
  onClick,
  label,
  active,
}: {
  onClick?: () => void;
  label: string;
  active?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-2.5 sm:py-1.5 text-xs rounded-md border transition-all duration-150 active:scale-[0.96] ${
        active
          ? "bg-accent/15 text-accent-hover border-accent/30 hover:bg-accent/25"
          : "text-slate-400 border-surface-border hover:text-slate-200 hover:border-slate-500 hover:bg-surface-overlay/50"
      }`}
    >
      {label}
    </button>
  );
}
