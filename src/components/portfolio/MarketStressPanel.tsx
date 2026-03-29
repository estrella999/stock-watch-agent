"use client";

import { useRouter } from "next/navigation";
import type { MarketStressItem, StressReason, SignalUrgency, InvestorContext } from "@/types";
import { getQuote } from "@/services/overviewService";
import SectionCard from "@/components/cards/SectionCard";
import RiskBadge from "@/components/badges/RiskBadge";
import TrendBadge from "@/components/badges/TrendBadge";
import InfoTooltip from "@/components/shared/InfoTooltip";
import { useLocale } from "@/i18n/context";
import { tSector, tRiskLevel } from "@/i18n/helpers";
import { translateWhyNow } from "@/i18n/contentZh";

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
    text: "text-[var(--color-text-muted)]",
    bg: "bg-[var(--color-neutral)]/10",
    border: "border-[var(--color-neutral)]/25",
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
  const { t, locale } = useLocale();
  const isZh = locale === "zh";

  if (items.length === 0) {
    return (
      <SectionCard title={t.stressPanel.title}>
        <p className="text-sm text-[var(--color-text-muted)]">
          {t.stressPanel.emptyCompact}
        </p>
      </SectionCard>
    );
  }

  const isCompact = variant === "compact";
  const helperText = isCompact
    ? t.stressPanel.helperCompact
    : t.stressPanel.helperFull;

  return (
    <SectionCard
      title={t.stressPanel.title}
      action={
        <span className="text-xs text-[var(--color-text-muted)]">
          {items.length} {isZh ? "项" : (items.length !== 1 ? "items" : "item")}
        </span>
      }
    >
      {/* Helper line */}
      <p className="text-xs text-[var(--color-text-muted)] mb-4">{helperText}</p>

      {/* Context indicator */}
      {investorContext && !isCompact && (
        <div className="flex items-center gap-2 mb-3 text-[10px]">
          <span className="font-semibold uppercase tracking-wider text-[var(--color-primary)] bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20 rounded px-1.5 py-0.5">
            {t.stressPanel.contextLabel}
          </span>
          <span className="text-[var(--color-text-muted)]">
            {isZh
              ? `${investorContext.risk_sensitivity === "conservative" ? "保守" : investorContext.risk_sensitivity === "aggressive" ? "激进" : "适中"}敏感度`
              : `${investorContext.risk_sensitivity.charAt(0).toUpperCase() + investorContext.risk_sensitivity.slice(1)} sensitivity`}
            {investorContext.focus_sectors.length > 0 && ` \u00B7 ${isZh ? "重点" : "Focus"}: ${investorContext.focus_sectors.map(s => tSector(t, s)).join(", ")}`}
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
              t={t}
            />
          );
        })}
      </div>

      {/* Portfolio version: before-next-close guidance */}
      {!isCompact && items.some((i) => i.urgency_score >= 35) && (
        <div className="mt-4 rounded-lg px-3 py-2.5 bg-[var(--color-surface-overlay)] border border-[var(--color-border)]">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] block mb-1">
            {t.stressPanel.reviewBefore}
          </span>
          <p className="text-sm text-[var(--color-text)] leading-relaxed">
            {items
              .filter((i) => i.urgency_score >= 35)
              .map(
                (i) =>
                  `${i.ticker} (${isZh ? "紧急度" : "urgency"} ${i.urgency_score}${i.reasons.includes("event_exposure") ? (isZh ? "，事件待决" : ", event pending") : ""}${i.reasons.includes("weekend_exposure") ? (isZh ? "，周末风险" : ", weekend exposure") : ""})`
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
  t,
}: {
  item: MarketStressItem;
  compact: boolean;
  isFocusSector?: boolean;
  onClick: () => void;
  onAction?: (action: "details" | "watchlist" | "compare") => void;
  t: import("@/i18n/types").Translations;
}) {
  const { locale } = useLocale();
  const isZh = locale === "zh";
  const uc = urgencyColor(item.urgency_score);

  const reasonLabels: Record<StressReason, string> = {
    risk_rising: t.stressPanel.riskRising,
    abnormal_move: t.stressPanel.abnormalMove,
    high_bearish_event: t.stressPanel.bearishEvent,
    weekend_exposure: t.stressPanel.weekendExposure,
    event_exposure: t.stressPanel.eventExposure,
  };

  const reasonTooltips: Record<StressReason, string> = {
    risk_rising: t.stressPanel.riskRisingTooltip,
    abnormal_move: t.stressPanel.abnormalMoveTooltip,
    high_bearish_event: t.stressPanel.bearishEventTooltip,
    weekend_exposure: t.stressPanel.weekendTooltip,
    event_exposure: t.stressPanel.eventTooltip,
  };

  return (
    <button
      onClick={onClick}
      className={`w-full text-left rounded-lg border px-3 py-3 transition-colors hover:border-[var(--color-primary)]/30 group ${uc.border} ${uc.bg}`}
    >
      {/* Row 1: Ticker + badges + urgency score + clickability hint */}
      <div className="flex items-center gap-2 mb-1.5 flex-wrap">
        <span className="text-sm font-semibold text-[var(--color-text)]">{item.ticker}</span>
        <span className="text-xs text-[var(--color-text-muted)] hidden sm:inline">{item.company_name}</span>
        <div className="flex items-center gap-1.5 ml-auto">
          <RiskBadge level={item.risk_level} compact />
          <TrendBadge trend={item.risk_trend} />
          <span
            className={`text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border ${uc.text} ${uc.border}`}
          >
            {uc.level === "high"
              ? t.stressPanel.urgent
              : uc.level === "medium"
                ? t.stressPanel.elevated
                : t.stressPanel.watchLevel}
          </span>
          <span className="opacity-0 group-hover:opacity-100 text-[var(--color-text-muted)] text-sm ml-1 transition-opacity">&rarr;</span>
        </div>
      </div>

      {/* Row 2: Reason tags with info tooltips */}
      <div className="flex flex-wrap gap-1.5 mb-1.5 items-center">
        {isFocusSector && (
          <span className="text-[10px] font-medium px-1.5 py-0.5 rounded border text-[var(--color-primary)] bg-[var(--color-primary)]/10 border-[var(--color-primary)]/20">
            {t.stressPanel.focusSector}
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
        <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wider text-[var(--color-primary)] bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20 rounded px-1.5 py-0.5 leading-tight self-start mt-px">
          {t.stressPanel.whySurfaced}
        </span>
        <p className="text-xs text-[var(--color-text-muted)] leading-relaxed">{isZh ? translateWhyNow(item.why_now) : item.why_now}</p>
      </div>

      {/* Row 4: Action buttons — compact variant with onAction */}
      {compact && onAction && (
        <div className="flex items-center gap-2 mt-2 pt-2 border-t border-[var(--color-border)]">
          <button
            onClick={(e) => { e.stopPropagation(); onAction("details"); }}
            className="px-3 py-2 text-xs rounded-md border text-[var(--color-text-muted)] border-[var(--color-border)] hover:text-[var(--color-text)] hover:border-[var(--color-text-muted)] transition-colors active:scale-[0.96]"
          >
            {t.common.details}
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onAction("watchlist"); }}
            className="px-3 py-2 text-xs rounded-md border text-[var(--color-text-muted)] border-[var(--color-border)] hover:text-[var(--color-text)] hover:border-[var(--color-text-muted)] transition-colors active:scale-[0.96]"
          >
            {t.stressPanel.watchlistBtn}
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onAction("compare"); }}
            className="px-3 py-2 text-xs rounded-md border text-[var(--color-text-muted)] border-[var(--color-border)] hover:text-[var(--color-text)] hover:border-[var(--color-text-muted)] transition-colors active:scale-[0.96]"
          >
            {t.common.compare}
          </button>
        </div>
      )}

      {/* Row 5: Urgency breakdown — only in full variant */}
      {!compact && (
        <div className="flex items-center gap-2 mt-2">
          <span className="text-[10px] text-[var(--color-text-muted)]/60 uppercase tracking-wider">
            {isZh ? "紧急度" : "Urgency"}
          </span>
          <div className="flex-1 h-1.5 rounded-full bg-[var(--color-surface)] overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${
                item.urgency_score >= 60
                  ? "bg-risk-high"
                  : item.urgency_score >= 35
                    ? "bg-risk-medium"
                    : "bg-[var(--color-neutral)]"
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
