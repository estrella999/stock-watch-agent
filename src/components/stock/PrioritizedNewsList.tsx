"use client";

import { useState, useEffect } from "react";
import type { PrioritizedNewsItem, EventTier } from "@/types";
import SectionCard from "@/components/cards/SectionCard";
import SentimentBadge from "@/components/badges/SentimentBadge";
import { useLocale } from "@/i18n/context";
import { tTimeAgo } from "@/i18n/helpers";

interface PrioritizedNewsListProps {
  items: PrioritizedNewsItem[];
}

export default function PrioritizedNewsList({ items }: PrioritizedNewsListProps) {
  const { t } = useLocale();
  const [showBackground, setShowBackground] = useState(false);

  if (items.length === 0) {
    return (
      <SectionCard title={t.news.title}>
        <p className="text-sm text-[var(--color-text-muted)]">{t.news.noEvents}</p>
      </SectionCard>
    );
  }

  const topEvents = items.filter((i) => i.event_tier === "top");
  const secondaryEvents = items.filter((i) => i.event_tier === "secondary");
  const backgroundEvents = items.filter((i) => i.event_tier === "background");

  return (
    <SectionCard
      title={t.news.title}
      action={
        <span className="text-xs text-[var(--color-text-muted)]">
          {topEvents.length > 0 && <span className="text-risk-high">{topEvents.length} {t.news.top}</span>}
          {topEvents.length > 0 && secondaryEvents.length > 0 && " · "}
          {secondaryEvents.length > 0 && `${secondaryEvents.length} ${t.news.secondary}`}
        </span>
      }
    >
      <p className="text-xs text-[var(--color-text-muted)] mb-3">{t.news.helperText}</p>

      {/* ── Top Events — prominent ── */}
      {topEvents.length > 0 && (
        <div className="flex flex-col gap-2 mb-3">
          {topEvents.map((item) => (
            <TopNewsItem key={item.id} item={item} />
          ))}
        </div>
      )}

      {/* ── Secondary Events — compact list ── */}
      {secondaryEvents.length > 0 && (
        <div className="flex flex-col gap-0 mb-3 rounded-xl border border-[var(--color-border)] divide-y divide-[var(--color-border)] overflow-hidden">
          {secondaryEvents.map((item) => (
            <CompactNewsRow key={item.id} item={item} />
          ))}
        </div>
      )}

      {/* ── Background — collapsed by default ── */}
      {backgroundEvents.length > 0 && (
        <div>
          <button
            onClick={() => setShowBackground(!showBackground)}
            className="flex items-center gap-2 w-full text-left group"
          >
            <span className="text-[10px] text-[var(--color-text-muted)]/50 group-hover:text-[var(--color-text-muted)] transition-colors">
              {t.news.backgroundNoise} ({backgroundEvents.length})
            </span>
            <div className="flex-1 h-px bg-[var(--color-border)]" />
            <span className="text-[10px] text-[var(--color-text-muted)]/50 group-hover:text-[var(--color-text-muted)] transition-colors">
              {showBackground ? t.common.hide : t.common.show}
            </span>
          </button>
          {showBackground && (
            <div className="mt-2 flex flex-col gap-0 rounded-xl border border-[var(--color-border)] divide-y divide-[var(--color-border)] overflow-hidden">
              {backgroundEvents.map((item) => (
                <CompactNewsRow key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>
      )}
    </SectionCard>
  );
}

/** Top event — card with left border accent */
function TopNewsItem({ item }: { item: PrioritizedNewsItem }) {
  const { t } = useLocale();
  return (
    <div className="rounded-lg border-l-4 border-l-risk-high border border-[var(--color-border)] bg-risk-high/5 px-4 py-3">
      {/* Title line with sentiment */}
      <div className="flex items-start gap-2 mb-1.5">
        <p className="text-sm text-[var(--color-text)] font-medium leading-snug flex-1">{item.title}</p>
        <SentimentBadge sentiment={item.sentiment} />
      </div>

      {/* Why it matters — the key line */}
      {item.why_it_matters && (
        <p className="text-xs text-[var(--color-text-muted)] leading-relaxed mb-1.5">
          {item.why_it_matters}
        </p>
      )}

      {/* Source + time — de-emphasized */}
      <p className="text-[10px] text-[var(--color-text-muted)]/50">
        {item.source} · {tTimeAgo(t, item.published_at)}
      </p>
    </div>
  );
}

/** Compact row for secondary and background — no per-item border, just table rows */
function CompactNewsRow({ item }: { item: PrioritizedNewsItem }) {
  const { t } = useLocale();
  return (
    <div className="px-3 py-2.5 hover:bg-[var(--color-surface-overlay)] transition-colors">
      {/* Title + sentiment inline */}
      <div className="flex items-start gap-2">
        <p className="text-xs text-[var(--color-text)] leading-snug flex-1">{item.title}</p>
        <SentimentBadge sentiment={item.sentiment} />
      </div>

      {/* Why it matters — if secondary */}
      {item.event_tier === "secondary" && item.why_it_matters && (
        <p className="text-[11px] text-[var(--color-text-muted)] leading-relaxed mt-1">{item.why_it_matters}</p>
      )}

      {/* Source + time — very small */}
      <p className="text-[10px] text-[var(--color-text-muted)]/40 mt-0.5">
        {item.source} · {tTimeAgo(t, item.published_at)}
      </p>
    </div>
  );
}
