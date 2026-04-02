"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useLocale } from "@/i18n/context";
import { translateWhyItMatters, translateBriefThesis } from "@/i18n/contentZh";
import { useInvestorContext } from "@/hooks/useInvestorContext";
import { usePortfolio } from "@/hooks/usePortfolio";
import { useWatchlist } from "@/hooks/useWatchlist";

interface TaskCardProps {
  task: {
    id: string;
    ticker: string;
    priority: string;
    priority_reason: string | null;
    status: string;
    what_changed: string;
    why_it_matters: string;
    evidence_summary: string[];
    trigger_reason: string;
    risk_score: number | null;
    risk_score_prev: number | null;
    risk_level: string | null;
    risk_trend_7d: string | null;
    current_price: number | null;
    brief_thesis: string | null;
    brief_confidence: string | null;
    brief_source: string | null;
    data_source: string;
    audit_status: string;
    suggested_action: string;
    created_at: string;
  };
  onAction: (taskId: string, action: "snooze" | "dismiss") => Promise<void>;
  missionName?: string;
}

function getAttentionLabel(priority: string, trend: string | null): { text: string; className: string } {
  if (priority === "high" && trend === "rising") {
    return { text: "重点关注", className: "bg-risk-high/15 text-risk-high border-risk-high/30" };
  }
  if (priority === "high") {
    return { text: "警惕", className: "bg-orange-500/15 text-orange-500 border-orange-500/30" };
  }
  if (priority === "medium") {
    return { text: "留意", className: "bg-yellow-500/15 text-yellow-500 border-yellow-500/30" };
  }
  return { text: "平稳", className: "bg-risk-low/15 text-risk-low border-risk-low/30" };
}

export default function TaskCard({ task, onAction, missionName }: TaskCardProps) {
  const router = useRouter();
  const [acting, setActing] = useState<string | null>(null);
  const { t, locale } = useLocale();
  const { context: investorContext } = useInvestorContext();
  const portfolio = usePortfolio();
  const watchlist = useWatchlist();
  const isZh = locale === "zh";
  const inPortfolio = portfolio.has(task.ticker);
  const inWatchlist = watchlist.has(task.ticker);

  const dataSourceLabels: Record<string, { label: string; className: string }> = {
    live: { label: t.common.liveData, className: "text-risk-low" },
    mock: { label: t.common.demoData, className: "text-yellow-500" },
    mixed: { label: t.common.mixedData, className: "text-yellow-500" },
  };

  const handleAction = async (action: "snooze" | "dismiss") => {
    setActing(action);
    const timeout = setTimeout(() => {
      setActing(null);
    }, 10000);
    try {
      await onAction(task.id, action);
    } finally {
      clearTimeout(timeout);
      setActing(null);
    }
  };

  const navigateToDetail = () => {
    router.push(`/stock/${task.ticker}?task_id=${task.id}`);
  };

  const attention = getAttentionLabel(task.priority, task.risk_trend_7d);
  const dsInfo = dataSourceLabels[task.data_source] ?? dataSourceLabels.mock;
  const isDismissed = task.status === "dismissed";
  const isSnoozed = task.status === "snoozed";

  // Translate pipeline-generated content when locale is zh
  const whyItMatters = isZh ? translateWhyItMatters(task.why_it_matters) : task.why_it_matters;
  const briefThesis = task.brief_thesis ? (isZh ? translateBriefThesis(task.ticker, task.brief_thesis) : task.brief_thesis) : null;

  return (
    <div
      className={`rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] p-4 transition-colors border-l-4 ${
        task.priority === "high" ? "border-l-risk-high" :
        task.priority === "medium" ? "border-l-yellow-500" : "border-l-[var(--color-neutral)]"
      } ${
        isDismissed ? "opacity-60" : "hover:border-[var(--color-primary)]/20"
      }`}
    >
      {/* Top row: Ticker + attention label + price + data source */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <button
            onClick={navigateToDetail}
            className="text-sm font-bold text-[var(--color-text)] hover:text-[var(--color-primary)] transition-colors"
          >
            {task.ticker}
          </button>
          {inPortfolio && (
            <span className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-[var(--color-primary)]/10 text-[var(--color-primary)] border border-[var(--color-primary)]/20 inline-flex items-center gap-0.5" title={isZh ? "在你的持仓中" : "In your portfolio"}>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
              {isZh ? "持仓" : "Held"}
            </span>
          )}
          {!inPortfolio && inWatchlist && (
            <span className="text-[10px] text-yellow-500" title={isZh ? "在你的关注列表中" : "On your watchlist"}>★</span>
          )}
          <span className={`px-2 py-0.5 rounded text-[10px] font-medium border ${attention.className}`}>
            {attention.text}
          </span>
          {isSnoozed && (
            <span className="px-2 py-0.5 rounded text-[10px] text-[var(--color-text-muted)] border border-[var(--color-border)]">
              {t.common.snoozed}
            </span>
          )}
          {isDismissed && (
            <span className="px-2 py-0.5 rounded text-[10px] text-[var(--color-text-muted)]/60 border border-[var(--color-border)]">
              {t.common.dismissed}
            </span>
          )}
        </div>

        {/* Price + meta */}
        <div className="flex items-center gap-2 shrink-0">
          {task.current_price != null && (
            <span className="text-sm font-semibold text-[var(--color-text)]">${task.current_price.toFixed(2)}</span>
          )}
          <span className={`text-[10px] ${dsInfo.className}`}>{dsInfo.label}</span>
          {task.audit_status === "pass" && (
            <span className="text-[10px] text-risk-low" title={t.common.verified}>🛡</span>
          )}
        </div>
      </div>

      {/* Why today (1 sentence) */}
      <p className="mt-2 text-xs text-[var(--color-text)] leading-relaxed">
        {whyItMatters}
      </p>

      {/* So what (brief thesis) */}
      {briefThesis && (
        <p className="mt-1.5 text-[11px] text-[var(--color-text-muted)] leading-relaxed line-clamp-2">
          {briefThesis}
        </p>
      )}

      {/* Conservative note */}
      {investorContext.risk_sensitivity === "conservative" && task.priority === "high" && t.plan.conservativeNote && (
        <p className="mt-1 text-[10px] text-[var(--color-primary)] leading-relaxed">
          {t.plan.conservativeNote}
        </p>
      )}

      {/* Actions */}
      {!isDismissed && (
        <div className="flex items-center gap-2 mt-3 pt-2.5 border-t border-[var(--color-border)]">
          <button
            onClick={navigateToDetail}
            className="px-3 py-1.5 text-xs rounded-md bg-[var(--color-primary)]/10 text-[var(--color-primary)] border border-[var(--color-primary)]/20 hover:bg-[var(--color-primary)]/20 transition-colors font-medium"
          >
            {t.taskCard.viewDetail}
          </button>
          <button
            onClick={() => handleAction("snooze")}
            disabled={acting !== null || isSnoozed}
            className="px-3 py-1.5 text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors disabled:opacity-40"
          >
            {acting === "snooze" ? "..." : isSnoozed ? t.taskCard.snoozedLabel : t.taskCard.snooze}
          </button>
        </div>
      )}

      {/* Mission source label */}
      {missionName && (
        <p className="text-[10px] text-[var(--color-text-muted)] mt-1">
          {t.missions.fromMissionPrefix}{missionName}
        </p>
      )}
    </div>
  );
}
