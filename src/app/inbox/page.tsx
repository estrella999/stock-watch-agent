"use client";

import { useState, useEffect, useCallback } from "react";
import TaskCard from "@/components/inbox/TaskCard";
import TaskFilters from "@/components/inbox/TaskFilters";
import { useLocale } from "@/i18n/context";
import { useToast } from "@/components/shared/Toast";

interface MissionBasic {
  id: string;
  name: string;
}

interface InboxTask {
  id: string;
  mission_id: string;
  ticker: string;
  priority: string;
  priority_reason: string | null;
  status: string;
  snoozed_until: string | null;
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
  action_taken: string | null;
  created_at: string;
}

type PageState = "loading" | "loaded" | "error";

const priorityOrder: Record<string, number> = { high: 0, medium: 1, low: 2 };

export default function InboxPage() {
  const { t } = useLocale();
  const { toast } = useToast();
  const [tasks, setTasks] = useState<InboxTask[]>([]);
  const [total, setTotal] = useState(0);
  const [pageState, setPageState] = useState<PageState>("loading");
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState("pending");
  const [counts, setCounts] = useState({ all: 0, pending: 0, snoozed: 0, dismissed: 0 });
  const [showLow, setShowLow] = useState(false);
  const [missionNameMap, setMissionNameMap] = useState<Record<string, string>>({});

  // Fetch missions for name lookup
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/missions/");
        if (res.ok) {
          const data = await res.json();
          const map: Record<string, string> = {};
          (data.missions as MissionBasic[]).forEach((m) => { map[m.id] = m.name; });
          setMissionNameMap(map);
        }
      } catch {
        // silent
      }
    })();
  }, []);

  // Single fetch: tasks + counts returned together by GET /api/inbox
  const fetchTasks = useCallback(async (filter: string) => {
    try {
      const statusParam = filter === "all" ? "" : `status=${filter}`;
      const res = await fetch(`/api/inbox/?${statusParam}&limit=50`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setTasks(data.tasks);
      setTotal(data.total);
      if (data.counts) setCounts(data.counts);
      setPageState("loaded");
    } catch (e) {
      setFetchError(e instanceof Error ? e.message : t.common.error);
      setPageState("error");
    }
  }, []);

  useEffect(() => {
    fetchTasks(activeFilter);
  }, [activeFilter, fetchTasks]);

  const handleFilterChange = useCallback((filter: string) => {
    setActiveFilter(filter);
    setPageState("loading");
    setShowLow(false);
  }, []);

  const handleAction = useCallback(async (taskId: string, action: "snooze" | "dismiss") => {
    try {
      const res = await fetch(`/api/inbox/${taskId}/action/`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        // Vercel read-only filesystem → demo mode
        if (data.error?.includes?.("read-only") || data.error?.includes?.("EROFS")) {
          toast("演示模式下操作已模拟完成", "info");
        } else {
          console.error("Action failed:", data.error);
          toast("操作失败，请稍后重试", "error");
        }
        return;
      }

      toast("已处理", "success");
      // Refresh current view (includes counts)
      await fetchTasks(activeFilter);
    } catch (e) {
      console.error("Action failed:", e);
      toast("操作失败，请稍后重试", "error");
    }
  }, [activeFilter, fetchTasks, toast]);

  // For pending filter: split out low priority tasks, sort high > medium
  const isPending = activeFilter === "pending";
  const mainTasks = isPending
    ? tasks
        .filter((t) => t.priority !== "low")
        .sort((a, b) => (priorityOrder[a.priority] ?? 2) - (priorityOrder[b.priority] ?? 2))
    : tasks;
  const lowTasks = isPending ? tasks.filter((t) => t.priority === "low") : [];

  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-5 py-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-[var(--color-text)]">{t.inbox.title}</h1>
        <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
          {t.inbox.subtitle}
        </p>
      </div>

      {/* Filters */}
      <TaskFilters
        activeFilter={activeFilter}
        onFilterChange={handleFilterChange}
        counts={counts}
      />

      {/* Loading */}
      {pageState === "loading" && (
        <div className="text-center py-12">
          <p className="text-sm text-[var(--color-text-muted)]">{t.inbox.loadingTasks}</p>
        </div>
      )}

      {/* Error */}
      {pageState === "error" && (
        <div className="rounded-xl bg-[var(--color-surface)] border border-risk-high/30 p-5 text-center">
          <p className="text-sm text-risk-high">{fetchError}</p>
          <button
            onClick={() => { setPageState("loading"); fetchTasks(activeFilter); }}
            className="mt-2 text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
          >
            {t.common.retry}
          </button>
        </div>
      )}

      {/* Empty state */}
      {pageState === "loaded" && tasks.length === 0 && (
        <div className="rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] p-8 text-center">
          <p className="text-sm text-[var(--color-text-muted)]">
            {activeFilter === "pending"
              ? t.inbox.noPending
              : activeFilter === "snoozed"
                ? t.inbox.noSnoozed
                : activeFilter === "dismissed"
                  ? t.inbox.noDismissed
                  : t.inbox.noTasks}
          </p>
        </div>
      )}

      {/* Task list */}
      {pageState === "loaded" && mainTasks.length > 0 && (
        <div className="space-y-3">
          {mainTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onAction={handleAction}
              missionName={missionNameMap[task.mission_id]}
            />
          ))}

          {/* Collapsible low-priority section */}
          {lowTasks.length > 0 && (
            <div className="pt-2">
              <button
                onClick={() => setShowLow(!showLow)}
                className="text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors flex items-center gap-1"
              >
                <span className={`inline-block transition-transform ${showLow ? "rotate-90" : ""}`}>▸</span>
                {t.inbox.otherReminders} ({lowTasks.length})
              </button>
              {showLow && (
                <div className="space-y-3 mt-3">
                  {lowTasks.map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onAction={handleAction}
                      missionName={missionNameMap[task.mission_id]}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Footer count */}
          <p className="text-[10px] text-[var(--color-text-muted)]/60 text-center pt-1">
            {t.inbox.showing} {tasks.length} {t.inbox.of} {total} {t.inbox.tasks}
          </p>
        </div>
      )}
    </div>
  );
}
