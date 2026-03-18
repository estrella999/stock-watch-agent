"use client";

import { useState, useEffect } from "react";
import type { PrioritizedNewsItem, EventTier } from "@/types";
import SectionCard from "@/components/cards/SectionCard";
import SentimentBadge from "@/components/badges/SentimentBadge";
import ImportanceBadge from "@/components/badges/ImportanceBadge";
import WhyNowExplainer from "@/components/shared/WhyNowExplainer";

interface PrioritizedNewsListProps {
  items: PrioritizedNewsItem[];
}

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const hours = Math.floor(diff / 3_600_000);
  if (hours < 1) return "< 1h ago";
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

const tierConfig: Record<EventTier, { label: string; color: string }> = {
  top: {
    label: "Top Event",
    color: "text-risk-high bg-risk-high/10 border-risk-high/25",
  },
  secondary: {
    label: "Secondary",
    color: "text-risk-medium bg-risk-medium/10 border-risk-medium/25",
  },
  background: {
    label: "Background",
    color: "text-slate-400 bg-slate-500/10 border-slate-500/25",
  },
};

export default function PrioritizedNewsList({
  items,
}: PrioritizedNewsListProps) {
  const [showBackground, setShowBackground] = useState(false);
  // Default: expanded on desktop (≥640px), collapsed on mobile
  const [showSecondary, setShowSecondary] = useState(true);
  useEffect(() => {
    if (typeof window !== "undefined" && window.innerWidth < 640) {
      setShowSecondary(false);
    }
  }, []);

  if (items.length === 0) {
    return (
      <SectionCard title="Events & News">
        <p className="text-xs text-slate-500 mb-4">
          External events and news ranked by materiality. Explains why each event matters to your position.
        </p>
        <p className="text-sm text-slate-500">No recent events.</p>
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
      title="Events & News"
      action={
        <span className="text-xs text-slate-500">
          {items.length} event{items.length !== 1 ? "s" : ""} &middot;{" "}
          {topEvents.length} top
        </span>
      }
    >
      {/* Helper line */}
      <p className="text-xs text-slate-500 mb-4">
        External events and news ranked by materiality. Explains why each event matters to your position.
      </p>

      {/* ── Top Event ── */}
      {primaryTop && (
        <div className="mb-4">
          <TopEventItem item={primaryTop} />
        </div>
      )}

      {/* ── Also Critical (for tickers like TSLA with 2 top events) ── */}
      {alsoCritical.length > 0 && (
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-risk-high/70">
              Also Critical
            </span>
            <div className="flex-1 h-px bg-surface-border" />
          </div>
          <div className="flex flex-col gap-1">
            {alsoCritical.map((item) => (
              <CompactNewsItem key={item.id} item={item} />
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
            <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 group-hover:text-slate-400 transition-colors">
              Secondary Events ({secondaryEvents.length})
            </span>
            <div className="flex-1 h-px bg-surface-border" />
            <span className="text-xs text-slate-600 group-hover:text-slate-400 transition-colors">
              {showSecondary ? "Hide" : "Show"}
            </span>
          </button>
          {showSecondary && (
            <div className="flex flex-col gap-1">
              {secondaryEvents.map((item) => (
                <CompactNewsItem key={item.id} item={item} />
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
            <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-600 group-hover:text-slate-400 transition-colors">
              Background Noise ({backgroundEvents.length})
            </span>
            <div className="flex-1 h-px bg-surface-border" />
            <span className="text-xs text-slate-600 group-hover:text-slate-400 transition-colors">
              {showBackground ? "Hide" : "Show"}
            </span>
          </button>
          {showBackground && (
            <div className="flex flex-col gap-1">
              {backgroundEvents.map((item) => (
                <CompactNewsItem key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>
      )}
    </SectionCard>
  );
}

/** Prominent card for the primary top event */
function TopEventItem({ item }: { item: PrioritizedNewsItem }) {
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
      <p className="text-sm text-slate-200 font-medium leading-snug mb-1">
        {item.title}
      </p>

      {/* Source + time */}
      <p className="text-xs text-slate-500 mb-2">
        {item.source} &middot; {timeAgo(item.published_at)}
      </p>

      {/* Rationale */}
      <p className="text-xs text-slate-400 italic mb-1">{item.rationale}</p>

      {/* Why it matters */}
      <WhyNowExplainer text={item.why_it_matters} label="Why it matters" />
    </div>
  );
}

/** Compact row for secondary and background events */
function CompactNewsItem({ item }: { item: PrioritizedNewsItem }) {
  const tier = tierConfig[item.event_tier];
  return (
    <div className="rounded-lg px-3 py-2.5 bg-surface-overlay/50 border border-surface-border hover:border-surface-border/80 transition-colors">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          {/* Title */}
          <p className="text-sm text-slate-300 font-medium leading-snug">
            {item.title}
          </p>
          {/* Meta row */}
          <div className="flex items-center gap-2 mt-1 flex-wrap">
            <span className="text-xs text-slate-500">
              {item.source} &middot; {timeAgo(item.published_at)}
            </span>
            <span
              className={`inline-flex items-center px-1.5 py-px rounded text-[10px] font-medium border ${tier.color}`}
            >
              {tier.label}
            </span>
          </div>
          {/* Rationale */}
          <p className="text-xs text-slate-400 mt-1 italic">{item.rationale}</p>
          {/* Why it matters — shown for secondary, hidden for background */}
          {item.event_tier !== "background" && (
            <WhyNowExplainer
              text={item.why_it_matters}
              label="Why it matters"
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
