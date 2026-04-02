"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useLocale } from "@/i18n/context";
import { tPriority, tAudit } from "@/i18n/helpers";
import { translateWhatChanged, translateWhyItMatters } from "@/i18n/contentZh";

interface TaskContext {
  id: string;
  ticker: string;
  priority: string;
  priority_reason: string | null;
  status: string;
  what_changed: string;
  why_it_matters: string;
  trigger_reason: string;
  data_source: string;
  audit_status: string;
  brief_thesis: string | null;
  mission_name: string | null;
}

interface TaskContextBannerProps {
  taskId: string;
  onTaskLoaded?: (task: TaskContext) => void;
}

const priorityColors: Record<string, string> = {
  high: "border-risk-high/30 bg-risk-high/5 border-l-4 border-l-risk-high",
  medium: "border-yellow-500/30 bg-yellow-500/5 border-l-4 border-l-yellow-500",
  low: "border-[var(--color-border)] bg-[var(--color-surface)] border-l-4 border-l-[var(--color-neutral)]",
};

/**
 * Task Context Banner — shown at the top of stock detail when navigated
 * from inbox/home via ?task_id=. Provides context for why this stock was
 * surfaced and offers inline actions.
 *
 * If taskId is invalid or fetch fails, the banner silently doesn't render.
 */
/** Map trigger_reason to the accordion section ID the user should look at */
function triggerToSection(trigger: string): string {
  if (trigger.includes("news") || trigger.includes("bearish") || trigger.includes("event") || trigger.includes("earnings")) {
    return "research";
  }
  return "overview";
}

export default function TaskContextBanner({ taskId, onTaskLoaded }: TaskContextBannerProps) {
  const router = useRouter();
  const { t, locale } = useLocale();
  const isZh = locale === "zh";
  const [task, setTask] = useState<TaskContext | null>(null);
  const [loading, setLoading] = useState(true);
  const [acting, setActing] = useState<string | null>(null);
  const [actionDone, setActionDone] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchTask() {
      try {
        const res = await fetch(`/api/inbox/${taskId}/`);
        if (!res.ok) return;
        const data = await res.json();
        setTask(data.task);
        onTaskLoaded?.(data.task);
      } catch {
        // Silently fail — banner just doesn't render
      } finally {
        setLoading(false);
      }
    }
    fetchTask();
  }, [taskId, onTaskLoaded]);

  const handleAction = useCallback(async (action: "snooze" | "dismiss") => {
    if (!task) return;
    setActing(action);
    setActionError(null);
    try {
      const res = await fetch(`/api/inbox/${task.id}/action/`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      });
      if (res.ok) {
        setActionDone(action);
        // Remove task_id from URL so refresh won't re-show a handled task
        const url = new URL(window.location.href);
        url.searchParams.delete("task_id");
        router.replace(url.pathname + url.search);
      } else {
        setActionError(`${t.taskBanner.failedTo} ${action}${t.taskBanner.pleaseTryAgain}`);
      }
    } catch {
      setActionError(`${t.taskBanner.failedTo} ${action}${t.taskBanner.pleaseTryAgain}`);
    } finally {
      setActing(null);
    }
  }, [task, router]);

  // Skeleton while loading
  if (loading) {
    return (
      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 mb-4 animate-pulse">
        <div className="flex items-center gap-2 mb-2">
          <div className="h-3 w-28 rounded bg-[var(--color-border)]" />
          <div className="h-4 w-16 rounded bg-[var(--color-border)]" />
        </div>
        <div className="h-4 w-3/4 rounded bg-[var(--color-border)] mb-1.5" />
        <div className="h-3 w-1/2 rounded bg-[var(--color-border)]" />
      </div>
    );
  }

  if (!task) return null;

  const borderClass = priorityColors[task.priority] ?? priorityColors.low;
  const isDone = actionDone !== null;
  const isActivable = task.status === "pending" || task.status === "snoozed";

  return (
    <div className={`rounded-xl border p-4 mb-4 ${borderClass}`}>
      {/* Header */}
      <div className="flex items-center justify-between gap-3 mb-2">
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider">{t.taskBanner.whySurfaced}</span>
          <span className={`px-1.5 py-0.5 rounded text-[9px] font-medium uppercase ${
            task.priority === "high" ? "bg-risk-high/15 text-risk-high" :
            task.priority === "medium" ? "bg-yellow-500/15 text-yellow-500" :
            "bg-[var(--color-neutral)]/15 text-[var(--color-text-muted)]"
          }`}>{tPriority(t, task.priority)} {t.taskBanner.priority}</span>
        </div>
        <div className="flex items-center gap-2 text-[10px]">
          <span className={task.data_source === "live" ? "text-risk-low" : "text-yellow-500"}>
            {task.data_source === "live" ? t.common.liveData : t.common.demoData}
          </span>
          <span className={task.audit_status === "pass" ? "text-risk-low" : "text-yellow-500"}>
            {task.audit_status === "pass" ? t.common.verified : tAudit(t, task.audit_status)}
          </span>
        </div>
      </div>

      {/* Content */}
      <p className="text-sm text-[var(--color-text)] leading-relaxed">{isZh ? translateWhatChanged(task.what_changed) : task.what_changed}</p>
      <p className="text-xs text-[var(--color-text-muted)] mt-1">{isZh ? translateWhyItMatters(task.why_it_matters) : task.why_it_matters}</p>

      {/* Jump to relevant section */}
      <button
        onClick={() => {
          const sectionId = triggerToSection(task.trigger_reason);
          const el = document.getElementById(`section-${sectionId}`);
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }}
        className="mt-2.5 inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--color-primary)]/10 text-[var(--color-primary)] border border-[var(--color-primary)]/20 hover:bg-[var(--color-primary)]/20 transition-colors"
      >
        {isZh ? "↓ 看详细分析" : "↓ See detailed analysis"}
      </button>

      {/* Mission link */}
      {task.mission_name && (
        <p className="text-[10px] text-[var(--color-text-muted)]/60 mt-2">
          {t.taskBanner.fromMission} <span className="text-[var(--color-text-muted)]">{task.mission_name}</span>
        </p>
      )}

      {/* Actions */}
      {isActivable && !isDone && (
        <div className="mt-3 pt-2.5 border-t border-[var(--color-border)]">
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleAction("snooze")}
              disabled={acting !== null}
              className="px-3 py-1.5 text-xs rounded-md border text-[var(--color-text-muted)] border-[var(--color-border)] hover:text-[var(--color-text)] hover:border-[var(--color-text-muted)] transition-colors disabled:opacity-40"
            >
              {acting === "snooze" ? "..." : t.taskBanner.snoozeUntilTomorrow}
            </button>
            <button
              onClick={() => handleAction("dismiss")}
              disabled={acting !== null}
              className="px-3 py-1.5 text-xs rounded-md border text-[var(--color-text-muted)] border-[var(--color-border)] hover:text-risk-high hover:border-risk-high/30 transition-colors disabled:opacity-40"
            >
              {acting === "dismiss" ? "..." : t.taskBanner.dismiss}
            </button>
            <button
              onClick={() => router.push("/inbox/")}
              className="ml-auto px-3 py-1.5 text-xs rounded-md text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
            >
              {t.taskBanner.backToInbox}
            </button>
          </div>
          {actionError && (
            <p className="text-xs text-risk-high mt-2">{actionError}</p>
          )}
        </div>
      )}

      {/* Action confirmation */}
      {isDone && (
        <div className="flex items-center gap-2 mt-3 pt-2.5 border-t border-[var(--color-border)]">
          <span className="text-xs text-risk-low">
            {actionDone === "snooze" ? t.taskBanner.snoozedUntilTomorrow : t.taskBanner.dismissedLabel}
          </span>
          <button
            onClick={() => router.push("/inbox/")}
            className="ml-auto px-3 py-1.5 text-xs rounded-md text-[var(--color-primary)] hover:text-[var(--color-primary)] transition-colors"
          >
            {t.taskBanner.backToInbox}
          </button>
        </div>
      )}
    </div>
  );
}
