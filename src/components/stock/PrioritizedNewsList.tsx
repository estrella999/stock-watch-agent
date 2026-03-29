"use client";

import { useState, useEffect } from "react";
import type { PrioritizedNewsItem, EventTier } from "@/types";
import SectionCard from "@/components/cards/SectionCard";
import SentimentBadge from "@/components/badges/SentimentBadge";
import ImportanceBadge from "@/components/badges/ImportanceBadge";
import WhyNowExplainer from "@/components/shared/WhyNowExplainer";
import { useLocale } from "@/i18n/context";
import { tTimeAgo } from "@/i18n/helpers";

interface PrioritizedNewsListProps {
  items: PrioritizedNewsItem[];
}

const tierColors: Record<EventTier, string> = {
  top: "text-risk-high bg-risk-high/10 border-risk-high/25",
  secondary: "text-risk-medium bg-risk-medium/10 border-risk-medium/25",
  background: "text-[var(--color-text-muted)] bg-[var(--color-neutral)]/10 border-[var(--color-neutral)]/25",
};

export default function PrioritizedNewsList({
  items,
}: PrioritizedNewsListProps) {
  const { t } = useLocale();
  const [showBackground, setShowBackground] = useState(false);
  // Default: expanded on desktop (≥640px), collapsed on mobile
  const [showSecondary, setShowSecondary] = useState(true);
  useEffect(() => {
    if (typeof window !== "undefined" && window.innerWidth < 640) {
      setShowSecondary(false);
    }
  }, []);

  const tierConfig: Record<EventTier, { label: string; color: string }> = {
    top: { label: t.news.topEvent, color: tierColors.top },
    secondary: { label: t.news.secondary, color: tierColors.secondary },
    background: { label: t.news.background, color: tierColors.background },
  };

  if (items.length === 0) {
    return (
      <SectionCard title={t.news.title}>
        <p className="text-xs text-[var(--color-text-muted)] mb-4">
          {t.news.helperText}
        </p>
        <p className="text-sm text-[var(--color-text-muted)]">{t.news.noEvents}</p>
      </SectionCard>
    );
  }

  const topEvents = items.filter((i) => i.event_tier === "top");
  const secondaryEvents = items.filter((i) => i.event_tier === "secondary");
  const backgroundEvents = items.filter((i) => i.event_tier === "background");

  // For tickers with 2+ top events: first is primary, rest are "Also Critical"
  const primaryTop = topEvents[0] ?? null;
  const alsoCritical = topEvents.slice(1);

  return (
    <SectionCard
      title={t.news.title}
      action={
        <span className="text-xs text-[var(--color-text-muted)]">
          {items.length} {t.news.events} &middot;{" "}
          {topEvents.length} {t.news.top}
        </span>
      }
    >
      {/* Helper line */}
      <p className="text-xs text-[var(--color-text-muted)] mb-4">
        {t.news.helperText}
      </p>

      {/* ── Top Event ── */}
      {primaryTop && (
        <div className="mb-4">
          <TopEventItem item={primaryTop} tierConfig={tierConfig} />
        </div>
      )}

      {/* ── Also Critical (for tickers like TSLA with 2 top events) ── */}
      {alsoCritical.length > 0 && (
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-risk-high/70">
              {t.news.alsoCritical}
            </span>
            <div className="flex-1 h-px bg-[var(--color-border)]" />
          </div>
          <div className="flex flex-col gap-1">
            {alsoCritical.map((item) => (
              <CompactNewsItem key={item.id} item={item} tierConfig={tierConfig} whyItMattersLabel={t.news.whyItMatters} />
            ))}
          </div>
        </div>
      )}

      {/* ── Secondary Events ── */}
      {secondaryEvents.length > 0 && (
        <div className="mb-4">
          <button
            onClick={() => setShowSecondary(!showSecondary)}
            className="flex items-center gap-2 mb-2 w-full text-left group"
          >
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] group-hover:text-[var(--color-text)] transition-colors">
              {t.news.secondaryEvents} ({secondaryEvents.length})
            </span>
            <div className="flex-1 h-px bg-[var(--color-border)]" />
            <span className="text-xs text-[var(--color-text-muted)]/60 group-hover:text-[var(--color-text)] transition-colors">
              {showSecondary ? t.common.hide : t.common.show}
            </span>
          </button>
          {showSecondary && (
            <div className="flex flex-col gap-1">
              {secondaryEvents.map((item) => (
                <CompactNewsItem key={item.id} item={item} tierConfig={tierConfig} whyItMattersLabel={t.news.whyItMatters} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── Background Noise ── */}
      {backgroundEvents.length > 0 && (
        <div>
          <button
            onClick={() => setShowBackground(!showBackground)}
            className="flex items-center gap-2 mb-2 w-full text-left group"
          >
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]/60 group-hover:text-[var(--color-text)] transition-colors">
              {t.news.backgroundNoise} ({backgroundEvents.length})
            </span>
            <div className="flex-1 h-px bg-[var(--color-border)]" />
            <span className="text-xs text-[var(--color-text-muted)]/60 group-hover:text-[var(--color-text)] transition-colors">
              {showBackground ? t.common.hide : t.common.show}
            </span>
          </button>
          {showBackground && (
            <div className="flex flex-col gap-1">
              {backgroundEvents.map((item) => (
                <CompactNewsItem key={item.id} item={item} tierConfig={tierConfig} whyItMattersLabel={t.news.whyItMatters} />
              ))}
            </div>
          )}
        </div>
      )}
    </SectionCard>
  );
}

/** Prominent card for the primary top event */
function TopEventItem({ item, tierConfig }: { item: PrioritizedNewsItem; tierConfig: Record<EventTier, { label: string; color: string }> }) {
  const { t } = useLocale();
  const tier = tierConfig[item.event_tier];
  return (
    <div className="rounded-lg border border-risk-high/20 bg-risk-high/5 px-4 py-3">
      {/* Tier + badges row */}
      <div className="flex items-center gap-2 mb-2 flex-wrap">
        <span
          className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border ${tier.color}`}
        >
          {tier.label}
        </span>
        <ImportanceBadge importance={item.importance} />
        <SentimentBadge sentiment={item.sentiment} />
      </div>

      {/* Title */}
      <p className="text-sm text-[var(--color-text)] font-medium leading-snug mb-1">
        {item.title}
      </p>

      {/* Source + time */}
      <p className="text-xs text-[var(--color-text-muted)] mb-2">
        {item.source} &middot; {tTimeAgo(t, item.published_at)}
      </p>

      {/* Rationale */}
      <p className="text-xs text-[var(--color-text-muted)] italic mb-1">{item.rationale}</p>

      {/* Why it matters */}
      <WhyNowExplainer text={item.why_it_matters} label={t.news.whyItMatters} />
    </div>
  );
}

/** Compact row for secondary and background events */
function CompactNewsItem({ item, tierConfig, whyItMattersLabel }: { item: PrioritizedNewsItem; tierConfig: Record<EventTier, { label: string; color: string }>; whyItMattersLabel: string }) {
  const { t } = useLocale();
  const tier = tierConfig[item.event_tier];
  return (
    <div className="rounded-lg px-3 py-2.5 bg-[var(--color-surface-overlay)] border border-[var(--color-border)] hover:border-[var(--color-border)] transition-colors">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          {/* Title */}
          <p className="text-sm text-[var(--color-text)] font-medium leading-snug">
            {item.title}
          </p>
          {/* Meta row */}
          <div className="flex items-center gap-2 mt-1 flex-wrap">
            <span className="text-xs text-[var(--color-text-muted)]">
              {item.source} &middot; {tTimeAgo(t, item.published_at)}
            </span>
            <span
              className={`inline-flex items-center px-1.5 py-px rounded text-[10px] font-medium border ${tier.color}`}
            >
              {tier.label}
            </span>
          </div>
          {/* Rationale */}
          <p className="text-xs text-[var(--color-text-muted)] mt-1 italic">{item.rationale}</p>
          {/* Why it matters — shown for secondary, hidden for background */}
          {item.event_tier !== "background" && (
            <WhyNowExplainer
              text={item.why_it_matters}
              label={whyItMattersLabel}
            />
          )}
        </div>
        <div className="flex flex-col items-end gap-1 shrink-0">
          <ImportanceBadge importance={item.importance} />
          <SentimentBadge sentiment={item.sentiment} />
        </div>
      </div>
    </div>
  );
}
