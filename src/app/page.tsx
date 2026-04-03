"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect, useCallback } from "react";
import TickerAutocomplete from "@/components/shared/TickerAutocomplete";
import TickerChip from "@/components/shared/TickerChip";
import RiskBadge from "@/components/badges/RiskBadge";
import RiskScoreLabel from "@/components/shared/RiskScoreLabel";
import InfoTooltip from "@/components/shared/InfoTooltip";
import { getComputedRiskProfile, getQuote, getSupportedTickers } from "@/services/overviewService";
import { useWatchlist } from "@/hooks/useWatchlist";
import { usePortfolio } from "@/hooks/usePortfolio";
import { useToast } from "@/components/shared/Toast";
import { useLocale } from "@/i18n/context";
import { tSector, tTheme } from "@/i18n/helpers";
import type { Translations } from "@/i18n/types";
import OnboardingDialog, { hasCompletedOnboarding, markOnboardingDone } from "@/components/onboarding/OnboardingDialog";

// ── Types ────────────────────────────────────────────────────

interface InboxTask {
  id: string;
  ticker: string;
  priority: string;
  what_changed: string;
  why_it_matters: string;
  risk_score: number | null;
  risk_score_prev: number | null;
  risk_level: string | null;
  risk_trend_7d: string | null;
  trigger_reason: string;
  data_source: string;
  audit_status: string;
  created_at: string;
}

interface InboxCounts {
  all: number;
  pending: number;
  snoozed: number;
  dismissed: number;
}

const EXAMPLE_TICKERS = ["AAPL", "NVDA", "TSLA", "GOOG", "AMD", "SMCI", "VOO", "COST"];
const AVAILABLE_TICKERS = getSupportedTickers();
const RECENT_KEY = "swa-recent-viewed";

// ── Priority selection (PRD §2.1) ────────────────────────────

function selectTopPriorities(tasks: InboxTask[]): InboxTask[] {
  const pending = tasks.filter((t) => t.priority !== undefined);

  const highRisk = pending.filter(
    (t) => t.priority === "high" && (t.risk_trend_7d === "rising" || scoreDelta(t) >= 5)
  );
  const eventful = pending.filter(
    (t) =>
      t.priority !== "high" &&
      (t.trigger_reason === "event_window" || t.trigger_reason === "before_earnings")
  );
  const mediumRising = pending.filter(
    (t) => t.priority === "medium" && t.risk_trend_7d === "rising" && !highRisk.includes(t)
  );

  const ordered = [...highRisk, ...eventful, ...mediumRising];
  // Dedupe + fill with remaining (sorted by priority: high > medium > low)
  const priorityOrder: Record<string, number> = { high: 0, medium: 1, low: 2 };
  const remaining = [...pending].sort((a, b) => (priorityOrder[a.priority] ?? 3) - (priorityOrder[b.priority] ?? 3));
  const seen = new Set<string>();
  const result: InboxTask[] = [];
  for (const task of [...ordered, ...remaining]) {
    if (!seen.has(task.id)) {
      seen.add(task.id);
      result.push(task);
    }
    if (result.length >= 3) break;
  }
  return result;
}

function scoreDelta(t: InboxTask): number {
  if (t.risk_score == null || t.risk_score_prev == null) return 0;
  return t.risk_score - t.risk_score_prev;
}

// ── Conversational copy (PRD §2.3) ──────────────────────────

function renderRiskNowLine(task: InboxTask, t: Translations): string {
  const p = task.priority;
  const trend = task.risk_trend_7d;
  if (p === "high" && trend === "rising") return t.home.riskHighRising;
  if (p === "high") return t.home.riskHighStable;
  if (p === "medium" && trend === "rising") return t.home.riskMediumRising;
  if (p === "medium") return t.home.riskMediumStable;
  return t.home.riskLow;
}

function renderWhyTodayLine(task: InboxTask, t: Translations): string {
  const p = task.priority;
  const trend = task.risk_trend_7d;
  const isEvent =
    task.trigger_reason === "event_window" || task.trigger_reason === "before_earnings";

  if (isEvent) return t.home.whyEventWindow;
  if (p === "high" && trend === "rising") return t.home.whyHighRising;
  if (p === "high") return t.home.whyHighRising; // high priority always warrants attention
  if (p === "medium" && trend === "rising") return t.home.whyMediumRising;
  if (p === "low") return t.home.whyLowMinor;
  return t.home.whyDefault;
}

// ── Component ────────────────────────────────────────────────

export default function HomePage() {
  const router = useRouter();
  const { t, locale } = useLocale();
  const watchlist = useWatchlist();
  const portfolio = usePortfolio();
  const { toast } = useToast();
  const [recentTickers, setRecentTickers] = useState<string[]>([]);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [showOnboarding, setShowOnboarding] = useState(false);

  // Check onboarding on mount
  useEffect(() => {
    if (!hasCompletedOnboarding()) {
      setShowOnboarding(true);
    }
  }, []);

  // Inbox data
  const [allTasks, setAllTasks] = useState<InboxTask[]>([]);
  const [inboxCounts, setInboxCounts] = useState<InboxCounts | null>(null);
  const [loaded, setLoaded] = useState(false);

  const fetchInbox = useCallback(async () => {
    try {
      const res = await fetch("/api/inbox/?status=pending&limit=20");
      if (res.ok) {
        const data = await res.json();
        setAllTasks(data.tasks ?? []);
        if (data.counts) setInboxCounts(data.counts);
      }
    } catch {
      // Silently degrade — home page still usable without inbox data
      setAllTasks([]);
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    fetchInbox();
  }, [fetchInbox]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(RECENT_KEY);
      if (stored) setRecentTickers(JSON.parse(stored));
    } catch {
      // ignore
    }
  }, []);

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

  const navigate = (ticker: string) => {
    setSearchError(null);
    router.push(`/stock/${ticker}`);
  };

  const toggleWatchlist = useCallback(
    (ticker: string, e: React.MouseEvent) => {
      e.stopPropagation();
      if (watchlist.has(ticker)) {
        watchlist.remove(ticker);
        toast("已从关注列表移除", "info");
      } else {
        watchlist.add(ticker);
        toast("已加入关注列表", "success");
      }
    },
    [watchlist, toast]
  );

  const topPriorities = selectTopPriorities(allTasks);
  const pendingCount = inboxCounts?.pending ?? allTasks.length;

  const handleOnboardingComplete = useCallback(() => {
    setShowOnboarding(false);
    // Re-fetch inbox to pick up tasks from the onboarding mission run
    setLoaded(false);
    fetchInbox();
  }, [fetchInbox]);

  return (
    <>
    {showOnboarding && (
      <OnboardingDialog
        onComplete={handleOnboardingComplete}
        onSkip={() => setShowOnboarding(false)}
      />
    )}
    <div className="max-w-2xl mx-auto flex flex-col items-center gap-6 py-6 sm:gap-10 sm:py-12 animate-fade-in">
      {/* ── Hero (PRD §1) ── */}
      <div className="text-center">
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--color-text)] mb-2">
          {t.home.title}
        </h1>
        <p className="text-[var(--color-text-muted)] text-sm max-w-md">
          {t.home.subtitle}
        </p>
      </div>

      {/* ── Search ── */}
      <div className="w-full">
        <TickerAutocomplete onSelect={handleSearch} large />
        {searchError && (
          <div className="mt-3 rounded-lg bg-[var(--color-surface)] border border-[var(--color-border)] px-4 py-3">
            <p className="text-sm text-[var(--color-text-muted)] mb-2">
              <span className="font-semibold text-[var(--color-text)]">{searchError}</span> {t.home.notAvailable}
            </p>
            <div className="flex flex-wrap gap-2">
              {EXAMPLE_TICKERS.map((tk) => (
                <TickerChip key={tk} ticker={tk} onClick={navigate} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Recently Viewed — right below search */}
      {recentTickers.length >= 2 && (
        <div className="w-full">
          <h2 className="text-xs text-[var(--color-text-muted)] uppercase tracking-wider mb-2">
            {t.home.recentlyViewed}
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
                  className="shrink-0 flex items-center gap-2 px-3 py-2 rounded-lg bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-primary)]/30 transition-colors"
                >
                  <span className="text-xs font-semibold text-[var(--color-text)]">{quote.ticker}</span>
                  <span className="text-xs text-[var(--color-text-muted)]">${quote.current_price.toFixed(2)}</span>
                  {risk && <RiskBadge level={risk.risk_level} compact />}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ── Today's Priorities (PRD §2) ── */}
      {loaded && topPriorities.length > 0 && (
        <div className="w-full space-y-3">
          <h2 className="text-xs text-[var(--color-text-muted)] uppercase tracking-wider flex items-center gap-1.5">
            {t.home.todaysPriorities}
            <InfoTooltip text={t.missions.homeMonitoringNote} />
          </h2>
          <div className="space-y-2">
            {topPriorities.map((task) => (
              <Link
                key={task.id}
                href={`/stock/${task.ticker}?task_id=${task.id}`}
                className={`block rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-primary)]/30 transition-colors p-4 border-l-4 ${
                  task.priority === "high" ? "border-l-risk-high" :
                  task.priority === "medium" ? "border-l-yellow-500" : "border-l-[var(--color-text-muted)]"
                }`}
              >
                {/* Row 1: ticker + risk badge + data source */}
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-[var(--color-text)]">{task.ticker}</span>
                    {portfolio.has(task.ticker) ? (
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-[var(--color-primary)]/10 text-[var(--color-primary)] border border-[var(--color-primary)]/20 inline-flex items-center gap-0.5" title={locale === "zh" ? "在你的持仓中" : "In your portfolio"}>
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
                        {locale === "zh" ? "持仓" : "Held"}
                      </span>
                    ) : watchlist.has(task.ticker) ? (
                      <span className="text-[10px] text-yellow-500" title={locale === "zh" ? "在你的关注列表中" : "On your watchlist"}>★</span>
                    ) : null}
                    {task.risk_level && <RiskBadge level={task.risk_level as any} compact />}
                    {task.risk_score != null && (
                      <RiskScoreLabel score={task.risk_score} size="sm" />
                    )}
                  </div>
                  <span className={`text-[9px] ${task.data_source === "live" ? "text-risk-low" : "text-yellow-500"}`}>
                    {task.data_source === "live" ? t.home.live : t.home.demo}
                  </span>
                </div>

                {/* Row 2: risk now line — conversational */}
                <p className="text-xs text-[var(--color-text-muted)] mb-1">
                  {renderRiskNowLine(task, t)}
                </p>

                {/* Row 3: why today line — conversational */}
                <p className="text-sm text-[var(--color-text)] leading-relaxed">
                  {renderWhyTodayLine(task, t)}
                </p>

                {/* Row 4: CTA */}
                <p className="text-xs text-[var(--color-primary)] mt-2">
                  {t.home.viewDetails}
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Monitoring note — now in todaysPriorities tooltip */}

      {/* Empty state */}
      {loaded && topPriorities.length === 0 && (
        <div className="w-full rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] p-4 text-center">
          <p className="text-sm text-[var(--color-text-muted)]">{t.home.nothingToWorry}</p>
        </div>
      )}

      {/* ── Inbox summary (PRD §3) — only show when there are MORE tasks than displayed ── */}
      {loaded && pendingCount > topPriorities.length && (
        <div className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)]">
          <p className="text-sm text-[var(--color-text-muted)]">
            {t.home.inboxSummary.replace("{count}", String(pendingCount))}
          </p>
          <Link
            href="/inbox/"
            className="shrink-0 px-3 py-1.5 text-xs rounded-md border border-[var(--color-border)] text-[var(--color-primary)] hover:text-[var(--color-primary)] hover:border-[var(--color-primary)]/30 transition-colors"
          >
            {t.home.goToInbox}
          </Link>
        </div>
      )}

      {/* ── Market Preview ── */}
      <div className="w-full">
        <div className="mb-3">
          <h2 className="text-xs text-[var(--color-text-muted)] uppercase tracking-wider">
            {t.home.marketPreview}
          </h2>
          <p className="text-[10px] text-[var(--color-text-muted)]/60 mt-0.5">
            {t.home.discoverStocks}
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
                  : "text-[var(--color-text-muted)]";
            const inWl = watchlist.has(ticker);
            return (
              <div
                key={ticker}
                onClick={() => navigate(ticker)}
                className="flex flex-col gap-2 p-4 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-primary)]/30 transition-colors cursor-pointer group"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-sm font-semibold text-[var(--color-text)]">
                      {quote.ticker}
                    </span>
                    <span className="text-xs text-[var(--color-text-muted)] ml-2">
                      {tSector(t, quote.sector)}
                      {quote.theme && (
                        <span className="hidden sm:inline text-[var(--color-text-muted)]/60"> · {tTheme(t, quote.theme)}</span>
                      )}
                    </span>
                  </div>
                  <RiskBadge level={risk.risk_level} compact />
                </div>
                <div className="flex items-end justify-between">
                  <span className="text-lg font-bold text-[var(--color-text)]">
                    ${quote.current_price.toFixed(2)}
                  </span>
                  <span className={`text-sm font-medium ${perfColor}`} title={t.stock.oneDayReturn}>
                    {quote.perf_1d > 0 ? "+" : ""}
                    {quote.perf_1d.toFixed(2)}%
                  </span>
                </div>
                <div className="flex items-center gap-2 pt-2 border-t border-[var(--color-border)]">
                  <button
                    onClick={(e) => { e.stopPropagation(); navigate(ticker); }}
                    className="px-3 py-2 text-xs rounded-md border text-[var(--color-text-muted)] border-[var(--color-border)] hover:text-[var(--color-text)] hover:border-[var(--color-text-muted)] transition-colors active:scale-[0.96]"
                  >
                    {t.common.details}
                  </button>
                  <button
                    onClick={(e) => toggleWatchlist(ticker, e)}
                    className={`px-3 py-2 text-xs rounded-md border transition-colors active:scale-[0.96] ${
                      inWl
                        ? "bg-[var(--color-primary)]/15 text-[var(--color-primary)] border-[var(--color-primary)]/30"
                        : "text-[var(--color-text-muted)] border-[var(--color-border)] hover:text-[var(--color-text)] hover:border-[var(--color-text-muted)]"
                    }`}
                  >
                    {inWl ? t.home.watching : t.home.watch}
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); router.push(`/compare?add=${ticker}`); }}
                    className="px-3 py-2 text-xs rounded-md border text-[var(--color-text-muted)] border-[var(--color-border)] hover:text-[var(--color-text)] hover:border-[var(--color-text-muted)] transition-colors active:scale-[0.96]"
                  >
                    {t.common.compare}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recently viewed moved above (below search) */}
    </div>
    </>
  );
}
