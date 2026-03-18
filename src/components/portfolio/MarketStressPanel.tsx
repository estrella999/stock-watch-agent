"use client";

import { useRouter } from "next/navigation";
import type { MarketStressItem, StressReason, SignalUrgency, InvestorContext } from "@/types";
import { getQuote } from "@/services/overviewService";
import SectionCard from "@/components/cards/SectionCard";
import RiskBadge from "@/components/badges/RiskBadge";
import TrendBadge from "@/components/badges/TrendBadge";
import InfoTooltip from "@/components/shared/InfoTooltip";

const reasonLabels: Record<StressReason, string> = {
  risk_rising: "Risk Rising",
  abnormal_move: "Abnormal Move",
  high_bearish_event: "Bearish Event",
  weekend_exposure: "Weekend Exposure",
  event_exposure: "Event Exposure",
};

const reasonTooltips: Record<StressReason, string> = {
  risk_rising: "The stock\u2019s risk signals have become stronger over the last 7 days.",
  abnormal_move: "The stock price moved much more than it usually does in a short period.",
  high_bearish_event: "A recent event that may increase risk or put pressure on the stock price.",
  weekend_exposure: "This position carries risk over the weekend when markets are closed and you cannot react to news.",
  event_exposure: "An upcoming scheduled event (earnings, FDA decision, etc.) that could cause a significant price move.",
};

const reasonColors: Record<StressReason, string> = {
  risk_rising: "text-risk-high bg-risk-high/10 border-risk-high/25",
  abnormal_move: "text-risk-high bg-risk-high/10 border-risk-high/25",
  high_bearish_event: "text-risk-high bg-risk-high/10 border-risk-high/25",
  weekend_exposure: "text-risk-medium bg-risk-medium/10 border-risk-medium/25",
  event_exposure: "text-risk-medium bg-risk-medium/10 border-risk-medium/25",
};

function urgencyColor(score: number): {
  text: string;
  bg: string;
  border: string;
  level: SignalUrgency;
} {
  if (score >= 60)
    return {
      text: "text-risk-high",
      bg: "bg-risk-high/10",
      border: "border-risk-high/25",
      level: "high",
    };
  if (score >= 35)
    return {
      text: "text-risk-medium",
      bg: "bg-risk-medium/10",
      border: "border-risk-medium/25",
      level: "medium",
    };
  return {
    text: "text-slate-400",
    bg: "bg-slate-500/10",
    border: "border-slate-500/25",
    level: "low",
  };
}

interface MarketStressPanelProps {
  items: MarketStressItem[];
  /** "compact" for home page, "full" for portfolio page */
  variant: "compact" | "full";
  investorContext?: InvestorContext;
  /** Callback for action buttons on compact cards (homepage) */
  onItemAction?: (ticker: string, action: "details" | "watchlist" | "compare") => void;
}

export default function MarketStressPanel({
  items,
  variant,
  investorContext,
  onItemAction,
}: MarketStressPanelProps) {
  const router = useRouter();

  if (items.length === 0) {
    return (
      <SectionCard title="Needs Attention Now">
        <p className="text-sm text-slate-400">
          No holdings require immediate attention. All positions are within
          normal monitoring parameters.
        </p>
      </SectionCard>
    );
  }

  const isCompact = variant === "compact";
  const helperText = isCompact
    ? "Holdings with elevated urgency based on risk changes, events, and time-sensitive signals."
    : "Holdings ranked by urgency. Urgency reflects decision-relevant factors: risk trend changes, pending events, abnormal moves, and time-sensitive exposure \u2014 not just risk score.";

  return (
    <SectionCard
      title="Needs Attention Now"
      action={
        <span className="text-xs text-slate-500">
          {items.length} item{items.length !== 1 ? "s" : ""}
        </span>
      }
    >
      {/* Helper line */}
      <p className="text-xs text-slate-500 mb-4">{helperText}</p>

      {/* Context indicator */}
      {investorContext && !isCompact && (
        <div className="flex items-center gap-2 mb-3 text-[10px]">
          <span className="font-semibold uppercase tracking-wider text-accent bg-accent/10 border border-accent/20 rounded px-1.5 py-0.5">
            Context
          </span>
          <span className="text-slate-500">
            {investorContext.risk_sensitivity.charAt(0).toUpperCase() + investorContext.risk_sensitivity.slice(1)} sensitivity
            {investorContext.focus_sectors.length > 0 && ` \u00B7 Focus: ${investorContext.focus_sectors.join(", ")}`}
          </span>
        </div>
      )}

      <div className="flex flex-col gap-2">
        {items.map((item) => {
          const quote = getQuote(item.ticker);
          const isFocus = investorContext && quote
            ? investorContext.focus_sectors.includes(quote.sector)
            : false;
          return (
            <StressItemCard
              key={item.ticker}
              item={item}
              compact={isCompact}
              isFocusSector={isFocus}
              onClick={() => router.push(`/stock/${item.ticker}`)}
              onAction={onItemAction ? (action) => onItemAction(item.ticker, action) : undefined}
            />
          );
        })}
      </div>

      {/* Portfolio version: before-next-close guidance */}
      {!isCompact && items.some((i) => i.urgency_score >= 35) && (
        <div className="mt-4 rounded-lg px-3 py-2.5 bg-surface-overlay border border-surface-border">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 block mb-1">
            Review Before Next Session
          </span>
          <p className="text-sm text-slate-300 leading-relaxed">
            {items
              .filter((i) => i.urgency_score >= 35)
              .map(
                (i) =>
                  `${i.ticker} (urgency ${i.urgency_score}${i.reasons.includes("event_exposure") ? ", event pending" : ""}${i.reasons.includes("weekend_exposure") ? ", weekend exposure" : ""})`
              )
              .join(" \u00B7 ")}
          </p>
        </div>
      )}
    </SectionCard>
  );
}

function StressItemCard({
  item,
  compact,
  isFocusSector,
  onClick,
  onAction,
}: {
  item: MarketStressItem;
  compact: boolean;
  isFocusSector?: boolean;
  onClick: () => void;
  onAction?: (action: "details" | "watchlist" | "compare") => void;
}) {
  const uc = urgencyColor(item.urgency_score);

  return (
    <button
      onClick={onClick}
      className={`w-full text-left rounded-lg border px-3 py-3 transition-colors hover:border-accent/30 group ${uc.border} ${uc.bg}`}
    >
      {/* Row 1: Ticker + badges + urgency score + clickability hint */}
      <div className="flex items-center gap-2 mb-1.5 flex-wrap">
        <span className="text-sm font-semibold text-white">{item.ticker}</span>
        <span className="text-xs text-slate-500 hidden sm:inline">{item.company_name}</span>
        <div className="flex items-center gap-1.5 ml-auto">
          <RiskBadge level={item.risk_level} compact />
          <TrendBadge trend={item.risk_trend} />
          <span
            className={`text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border ${uc.text} ${uc.border}`}
          >
            {uc.level === "high"
              ? "Urgent"
              : uc.level === "medium"
                ? "Elevated"
                : "Watch"}
          </span>
          <span className="text-slate-600 group-hover:text-slate-400 text-sm ml-1 transition-colors">&rarr;</span>
        </div>
      </div>

      {/* Row 2: Reason tags with info tooltips */}
      <div className="flex flex-wrap gap-1.5 mb-1.5 items-center">
        {isFocusSector && (
          <span className="text-[10px] font-medium px-1.5 py-0.5 rounded border text-accent bg-accent/10 border-accent/20">
            Focus Sector
          </span>
        )}
        {item.reasons.map((reason) => (
          <span
            key={reason}
            className={`inline-flex items-center gap-1 text-[10px] font-medium px-1.5 py-0.5 rounded border ${reasonColors[reason]}`}
          >
            {reasonLabels[reason]}
            <InfoTooltip text={reasonTooltips[reason]} />
          </span>
        ))}
      </div>

      {/* Row 3: Why this surfaced */}
      <div className="flex gap-2">
        <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wider text-accent bg-accent/10 border border-accent/20 rounded px-1.5 py-0.5 leading-tight self-start mt-px">
          Why this surfaced
        </span>
        <p className="text-xs text-slate-400 leading-relaxed">{item.why_now}</p>
      </div>

      {/* Row 4: Action buttons — compact variant with onAction */}
      {compact && onAction && (
        <div className="flex items-center gap-2 mt-2 pt-2 border-t border-surface-border/50">
          <button
            onClick={(e) => { e.stopPropagation(); onAction("details"); }}
            className="px-3 py-2 text-xs rounded-md border text-slate-500 border-surface-border hover:text-slate-300 hover:border-slate-500 transition-colors active:scale-[0.96]"
          >
            Details
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onAction("watchlist"); }}
            className="px-3 py-2 text-xs rounded-md border text-slate-500 border-surface-border hover:text-slate-300 hover:border-slate-500 transition-colors active:scale-[0.96]"
          >
            Watchlist
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onAction("compare"); }}
            className="px-3 py-2 text-xs rounded-md border text-slate-500 border-surface-border hover:text-slate-300 hover:border-slate-500 transition-colors active:scale-[0.96]"
          >
            Compare
          </button>
        </div>
      )}

      {/* Row 5: Urgency breakdown — only in full variant */}
      {!compact && (
        <div className="flex items-center gap-2 mt-2">
          <span className="text-[10px] text-slate-600 uppercase tracking-wider">
            Urgency
          </span>
          <div className="flex-1 h-1.5 rounded-full bg-surface-raised overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${
                item.urgency_score >= 60
                  ? "bg-risk-high"
                  : item.urgency_score >= 35
                    ? "bg-risk-medium"
                    : "bg-slate-500"
              }`}
              style={{ width: `${item.urgency_score}%` }}
            />
          </div>
          <span className={`text-xs font-semibold ${uc.text}`}>
            {item.urgency_score}
          </span>
        </div>
      )}
    </button>
  );
}
