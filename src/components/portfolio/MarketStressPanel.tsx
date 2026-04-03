"use client";

import { useRouter } from "next/navigation";
import type { MarketStressItem, InvestorContext } from "@/types";
import SectionCard from "@/components/cards/SectionCard";
import RiskBadge from "@/components/badges/RiskBadge";
import { useLocale } from "@/i18n/context";
import { translateWhyNow } from "@/i18n/contentZh";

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
    <SectionCard title={t.stressPanel.title}>
      {/* Helper line */}
      <p className="text-xs text-[var(--color-text-muted)] mb-4">{helperText}</p>

      <div className="flex flex-col gap-2">
        {items.map((item, index) => (
          <StressItemCard
            key={item.ticker}
            item={item}
            compact={isCompact}
            totalItems={items.length}
            index={index}
            onClick={() => router.push(`/stock/${item.ticker}`)}
            onAction={onItemAction ? (action) => onItemAction(item.ticker, action) : undefined}
            t={t}
          />
        ))}
      </div>
    </SectionCard>
  );
}

function StressItemCard({
  item,
  compact,
  totalItems,
  index,
  onClick,
  onAction,
  t,
}: {
  item: MarketStressItem;
  compact: boolean;
  totalItems: number;
  index: number;
  onClick: () => void;
  onAction?: (action: "details" | "watchlist" | "compare") => void;
  t: import("@/i18n/types").Translations;
}) {
  const { locale } = useLocale();
  const isZh = locale === "zh";

  // Determine border color based on risk level (subtle, not alarming)
  const borderColor =
    item.risk_level === "high"
      ? "border-risk-high/20 bg-risk-high/5"
      : item.risk_level === "medium"
        ? "border-risk-medium/20 bg-risk-medium/5"
        : "border-[var(--color-border)] bg-[var(--color-surface)]";

  // Contextual hint — avoid redundant "most important" when only 1 holding
  const hintText = isZh
    ? totalItems > 1 && index === 0
      ? "这只股票目前是你组合里最需要优先查看的一只。"
      : "这只股票最近变化较大，建议先看一下。"
    : totalItems > 1 && index === 0
      ? "This is the top-priority holding in your portfolio right now."
      : "This stock has seen notable recent changes — worth a look.";

  return (
    <button
      onClick={onClick}
      className={`w-full text-left rounded-lg border px-4 py-3 transition-colors hover:border-[var(--color-primary)]/30 group ${borderColor}`}
    >
      {/* Row 1: Ticker + company + risk badge + CTA */}
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-[var(--color-text)]">{item.ticker}</span>
          <span className="text-xs text-[var(--color-text-muted)] hidden sm:inline">{item.company_name}</span>
          <RiskBadge level={item.risk_level} compact />
        </div>
        <span className="text-xs text-[var(--color-primary)] font-medium opacity-60 group-hover:opacity-100 transition-opacity">
          {isZh ? "去看看 \u2192" : "View \u2192"}
        </span>
      </div>

      {/* Row 2: Conclusion + evidence (may be two lines) */}
      {(isZh ? translateWhyNow(item.why_now) : item.why_now).split("\n").map((line, i) => (
        <p key={i} className={`text-xs leading-relaxed ${i === 0 ? "text-[var(--color-text-muted)]" : "text-[var(--color-text-muted)]/70"}`}>
          {line}
        </p>
      ))}

      {/* Row 3: Contextual hint — only for first item (priority marker) */}
      {item.urgency_score >= 35 && totalItems > 1 && index === 0 && (
        <p className="text-[11px] text-[var(--color-text-muted)]/70 mt-1">
          {hintText}
        </p>
      )}

      {/* Compact variant: action buttons (homepage) */}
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
    </button>
  );
}
