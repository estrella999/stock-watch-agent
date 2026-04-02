"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import MissionCreateForm from "@/components/mission/MissionCreateForm";
import { useLocale } from "@/i18n/context";
import { tStatus, tTrigger, tFrequency } from "@/i18n/helpers";

interface MissionLastRun {
  id: string;
  status: string;
  tickers_scanned: number;
  tasks_created: number;
  tasks_updated: number;
  tasks_skipped: number;
  duration_ms: number | null;
  finished_at: string | null;
}

interface Mission {
  id: string;
  name: string;
  scope_type: string;
  scope_tickers: string[];
  trigger_types: string[];
  frequency: string;
  status: string;
  created_at: string;
  updated_at: string;
  last_run: MissionLastRun | null;
}

interface RunResult {
  run_id: string;
  status: string;
  tickers_scanned: number;
  tasks_created: number;
  tasks_updated: number;
  tasks_skipped: number;
  errors: Array<{ ticker: string; error: string }>;
  duration_ms: number;
}

type PageState = "loading" | "loaded" | "error";

export default function MissionsPage() {
  const { t } = useLocale();
  const [missions, setMissions] = useState<Mission[]>([]);
  const [pageState, setPageState] = useState<PageState>("loading");
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [runningMissions, setRunningMissions] = useState<Set<string>>(new Set());
  const [runResults, setRunResults] = useState<Record<string, RunResult>>({});

  const fetchMissions = useCallback(async () => {
    try {
      const res = await fetch("/api/missions/");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setMissions(data.missions);
      setPageState("loaded");
    } catch (e) {
      setFetchError(e instanceof Error ? e.message : t.missions.failedToLoad);
      setPageState("error");
    }
  }, []);

  useEffect(() => {
    fetchMissions();
  }, [fetchMissions]);

  const handleRunMission = useCallback(async (missionId: string) => {
    setRunningMissions((prev) => new Set(prev).add(missionId));
    setRunResults((prev) => {
      const next = { ...prev };
      delete next[missionId];
      return next;
    });

    try {
      const res = await fetch(`/api/missions/${missionId}/run/`, {
        method: "POST",
      });
      const data = await res.json();

      if (!res.ok) {
        setRunResults((prev) => ({
          ...prev,
          [missionId]: { ...data, status: "error", errors: [{ ticker: "", error: data.error }] } as RunResult,
        }));
      } else {
        setRunResults((prev) => ({ ...prev, [missionId]: data as RunResult }));
      }

      // Refresh mission list to get updated last_run
      await fetchMissions();
    } catch (e) {
      setRunResults((prev) => ({
        ...prev,
        [missionId]: {
          run_id: "",
          status: "error",
          tickers_scanned: 0,
          tasks_created: 0,
          tasks_updated: 0,
          tasks_skipped: 0,
          errors: [{ ticker: "", error: e instanceof Error ? e.message : t.common.networkError }],
          duration_ms: 0,
        },
      }));
    } finally {
      setRunningMissions((prev) => {
        const next = new Set(prev);
        next.delete(missionId);
        return next;
      });
    }
  }, [fetchMissions]);

  const handleCreated = useCallback(() => {
    setShowCreate(false);
    fetchMissions();
  }, [fetchMissions]);

  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-6 py-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-[var(--color-text)]">{t.missions.title}</h1>
          <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
            {t.missions.missionPageDesc}
          </p>
        </div>
        <button
          onClick={() => setShowCreate(!showCreate)}
          className="px-4 py-2 rounded-lg bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white text-sm font-medium transition-colors"
        >
          {showCreate ? t.common.cancel : t.missions.newMission}
        </button>
      </div>

      {/* Create form */}
      {showCreate && (
        <div className="rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] p-5">
          <h2 className="text-sm font-semibold text-[var(--color-text)] mb-4">{t.missions.createMission}</h2>
          <MissionCreateForm onCreated={handleCreated} />
        </div>
      )}

      {/* Loading */}
      {pageState === "loading" && (
        <div className="text-center py-12">
          <p className="text-sm text-[var(--color-text-muted)]">{t.missions.loadingMissions}</p>
        </div>
      )}

      {/* Error */}
      {pageState === "error" && (
        <div className="rounded-xl bg-[var(--color-surface)] border border-risk-high/30 p-5 text-center">
          <p className="text-sm text-risk-high">{fetchError}</p>
          <button
            onClick={fetchMissions}
            className="mt-2 text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
          >
            {t.common.retry}
          </button>
        </div>
      )}

      {/* Empty state */}
      {pageState === "loaded" && missions.length === 0 && !showCreate && (
        <div className="rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] p-8 text-center">
          <p className="text-sm text-[var(--color-text-muted)] mb-3">
            {t.missions.noMissions}
          </p>
          <button
            onClick={() => setShowCreate(true)}
            className="px-4 py-2 rounded-lg bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white text-sm font-medium transition-colors"
          >
            {t.missions.createFirst}
          </button>
        </div>
      )}

      {/* Mission list */}
      {pageState === "loaded" && missions.length > 0 && (
        <div className="space-y-3">
          {missions.map((mission) => (
            <MissionCard
              key={mission.id}
              mission={mission}
              isRunning={runningMissions.has(mission.id)}
              runResult={runResults[mission.id] ?? null}
              onRun={() => handleRunMission(mission.id)}
              onRefresh={fetchMissions}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ── Trigger description helper ───────────────────────────────

function triggerDescription(t: ReturnType<typeof useLocale>["t"], triggerTypes: string[]): string {
  const map: Record<string, string> = {
    risk_up: t.missions.triggerRiskUp,
    risk_change: t.missions.triggerRiskUp,
    event_window: t.missions.triggerEventWindow,
    any_change: t.missions.triggerAnyChange,
  };
  return triggerTypes.map((tr) => map[tr] ?? tTrigger(t, tr)).join(" · ");
}

// ── Time ago helper ──────────────────────────────────────────

function timeAgoShort(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "<1m";
  if (mins < 60) return `${mins}m`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h`;
  const days = Math.floor(hrs / 24);
  return `${days}d`;
}

// ── Mission Card ─────────────────────────────────────────────

interface MissionCardProps {
  mission: Mission;
  isRunning: boolean;
  runResult: RunResult | null;
  onRun: () => void;
  onRefresh: () => void;
}

function MissionCard({ mission, isRunning, runResult, onRun, onRefresh }: MissionCardProps) {
  const { t } = useLocale();
  const [stepIndex, setStepIndex] = useState(-1);
  const [toast, setToast] = useState<{ type: "success" | "error"; msg: string } | null>(null);
  const statusColor = mission.status === "active" ? "text-risk-low" : "text-[var(--color-text-muted)]";
  const lastRun = mission.last_run;

  const STEPS = [
    t.missions.stepScan,
    t.missions.stepRisk,
    t.missions.stepBrief,
    t.missions.stepPriority,
    t.missions.stepAudit,
    t.missions.stepWrite,
  ];

  // Simulate step progression while API is running
  useEffect(() => {
    if (!isRunning) {
      if (stepIndex >= 0) setStepIndex(STEPS.length); // mark all done when API returns
      return;
    }
    setStepIndex(0);
    setToast(null);
    const intervals = [0, 600, 1400, 2400, 3200, 4000];
    const timers = intervals.map((delay, i) =>
      setTimeout(() => setStepIndex(i), delay)
    );
    return () => timers.forEach(clearTimeout);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isRunning]);

  // Show toast when result arrives
  useEffect(() => {
    if (!runResult) return;
    if (runResult.status === "error") {
      setToast({ type: "error", msg: t.missions.runFailed });
    } else {
      setToast({ type: "success", msg: t.missions.runComplete });
    }
    const timer = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(timer);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [runResult]);

  const handlePauseResume = async () => {
    const newStatus = mission.status === "active" ? "paused" : "active";
    try {
      const res = await fetch(`/api/missions/${mission.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) onRefresh();
    } catch {
      // silent
    }
  };

  const handleDelete = async () => {
    if (!confirm(t.missions.deleteConfirm)) return;
    try {
      const res = await fetch(`/api/missions/${mission.id}`, { method: "DELETE" });
      if (res.ok) onRefresh();
    } catch {
      // silent
    }
  };

  return (
    <div className="rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] p-4">
      {/* Block 1: Title area */}
      <div className="flex items-center gap-2">
        <h3 className="text-sm font-semibold text-[var(--color-text)] truncate">{mission.name}</h3>
        <span className={`text-[10px] uppercase tracking-wider font-medium ${statusColor}`}>
          {tStatus(t, mission.status)}
        </span>
      </div>
      <p className="text-[10px] text-[var(--color-text-muted)] mt-0.5">
        {mission.scope_tickers.length} {t.home.tickers} · {triggerDescription(t, mission.trigger_types)}
      </p>

      {/* Block 2: Scope (ticker chips) */}
      <div className="flex flex-wrap gap-1 mt-2.5">
        {mission.scope_tickers.slice(0, 10).map((tk) => (
          <span
            key={tk}
            className="px-2 py-0.5 rounded bg-[var(--color-surface-overlay)] text-[10px] text-[var(--color-text-muted)] font-medium"
          >
            {tk}
          </span>
        ))}
        {mission.scope_tickers.length > 10 && (
          <span className="px-2 py-0.5 text-[10px] text-[var(--color-text-muted)]">
            +{mission.scope_tickers.length - 10} {t.common.nMore}
          </span>
        )}
      </div>

      {/* Block 3: Run info */}
      {lastRun && !isRunning && (
        <div className="mt-3 pt-2.5 border-t border-[var(--color-border)] text-[10px] text-[var(--color-text-muted)]">
          <span>
            {t.missions.lastRun}{" "}
            <span className={lastRun.status === "success" ? "text-risk-low" : lastRun.status === "error" ? "text-risk-high" : "text-yellow-500"}>
              {tStatus(t, lastRun.status)}
            </span>
            {lastRun.finished_at && <> · {timeAgoShort(lastRun.finished_at)}</>}
            {" · "}{t.missions.scannedLabel}{lastRun.tickers_scanned}
            {" · "}{t.missions.createdLabel}{lastRun.tasks_created}
          </span>
        </div>
      )}

      {/* Pipeline progress stepper */}
      {isRunning && stepIndex >= 0 && (
        <div className="mt-3 pt-3 border-t border-[var(--color-border)]">
          <div className="flex items-center gap-1">
            {STEPS.map((label, i) => {
              const isDone = i < stepIndex;
              const isCurrent = i === stepIndex;
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-bold transition-all duration-300 ${
                    isDone
                      ? "bg-risk-low text-white"
                      : isCurrent
                        ? "bg-[var(--color-primary)] text-white animate-pulse"
                        : "bg-[var(--color-surface-overlay)] text-[var(--color-text-muted)]"
                  }`}>
                    {isDone ? "✓" : i + 1}
                  </div>
                  <span className={`text-[9px] text-center leading-tight ${
                    isCurrent ? "text-[var(--color-primary)] font-medium" : "text-[var(--color-text-muted)]"
                  }`}>
                    {label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Toast notification */}
      {toast && (
        <div className={`mt-2 px-3 py-2 rounded-lg text-xs animate-fade-in ${
          toast.type === "success"
            ? "bg-risk-low/10 border border-risk-low/20 text-risk-low"
            : "bg-risk-high/10 border border-risk-high/20 text-risk-high"
        }`}>
          {toast.msg}
        </div>
      )}

      {/* Inline run result */}
      {runResult && !isRunning && runResult.status !== "error" && (
        <div className="mt-2 px-3 py-2 rounded-lg text-xs bg-risk-low/10 border border-risk-low/20 text-risk-low">
          {tStatus(t, runResult.status)}: {runResult.tasks_created} {t.common.created}, {runResult.tasks_updated} {t.common.updated}, {runResult.tasks_skipped} {t.common.skipped} ({runResult.duration_ms}ms)
          {runResult.tasks_created > 0 && (
            <Link href="/inbox/" className="mt-1 block text-xs text-[var(--color-primary)] hover:underline">
              {t.missions.viewInboxAlerts} →
            </Link>
          )}
        </div>
      )}

      {/* Block 4: Actions */}
      <div className="mt-3 pt-3 border-t border-[var(--color-border)] flex flex-wrap items-center gap-2">
        <button
          onClick={onRun}
          disabled={isRunning || mission.status !== "active"}
          className="px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white flex items-center gap-1.5"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="5 3 19 12 5 21 5 3"/></svg>
          {isRunning ? t.missions.running : t.missions.runNow}
        </button>
        <Link
          href="/inbox/"
          className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 border bg-[var(--color-surface-overlay)] text-[var(--color-text-muted)] border-[var(--color-border)] hover:border-[var(--color-primary)]/40 hover:text-[var(--color-primary)]"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>
          {t.missions.viewInboxAlerts}
        </Link>
        <button
          onClick={handlePauseResume}
          className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 border bg-[var(--color-surface-overlay)] text-[var(--color-text-muted)] border-[var(--color-border)] hover:border-[var(--color-primary)]/40 hover:text-[var(--color-primary)]"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {mission.status === "active"
              ? <><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></>
              : <polygon points="5 3 19 12 5 21 5 3"/>}
          </svg>
          {mission.status === "active" ? t.missions.pauseMission : t.missions.resumeMission}
        </button>
        <button
          onClick={handleDelete}
          className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 border bg-[var(--color-surface-overlay)] text-[var(--color-text-muted)] border-[var(--color-border)] hover:border-risk-high/40 hover:text-risk-high"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
          {t.missions.deleteMission}
        </button>
      </div>
    </div>
  );
}
