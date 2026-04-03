/**
 * JSON file store — demo-grade persistence for v1.1.
 *
 * Architecture:
 *   Typed collections stored in a single JSON file at <project>/data/db.json.
 *   Persisted to disk on every write via flush().
 *   Provides repository helpers (find, insert, update, remove) per collection.
 *
 * Limitations (intentional for demo scope):
 *   - Single-process only. No locking, no concurrent write safety.
 *   - Not suitable for production or multi-user deployment.
 *   - Entire DB is loaded into memory. Fine for demo-scale data (<1000 records).
 *   - No transactions. Writes are immediate and not atomic across collections.
 *
 * To swap for a real database later, replace this file's exports while
 * keeping the same MissionRow/InboxTaskRow/etc. interfaces. Pipeline and
 * API code never reads or writes the JSON file directly.
 */
import fs from "fs";
import path from "path";
import crypto from "crypto";

// ── Row types ────────────────────────────────────────────────

export interface MissionRow {
  id: string;
  name: string;
  scope_type: "custom" | "watchlist";
  scope_tickers: string[];
  trigger_types: string[];
  frequency: "manual" | "hourly";
  status: "active" | "paused";
  created_at: string;
  updated_at: string;
  // v1.3+ monitor fields (coexist with trigger_types for migration)
  signals?: import("@/types").MonitorSignal[];
  thresholds?: import("@/types").MonitorThreshold[];
  profile?: import("@/types").MonitorProfile;
}

export interface PipelineRunRow {
  id: string;
  mission_id: string;
  trigger_type: "manual" | "scheduled";
  status: "running" | "success" | "error" | "partial";
  tickers_scanned: number;
  tasks_created: number;
  tasks_updated: number;
  tasks_skipped: number;
  error_message: string | null;
  started_at: string;
  finished_at: string | null;
  duration_ms: number | null;
}

export interface InboxTaskRow {
  id: string;
  mission_id: string;
  run_id: string;
  ticker: string;
  priority: "high" | "medium" | "low";
  priority_reason: string | null;
  status: "pending" | "snoozed" | "dismissed";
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
  price_prev: number | null;

  brief_thesis: string | null;
  brief_confidence: string | null;
  brief_source: string | null;

  suggested_action: string;
  action_taken: string | null;
  action_taken_at: string | null;

  audit_status: "pending" | "pass" | "warn" | "fail";
  audit_issues: unknown[] | null;

  full_payload: unknown | null;
  data_source: "live" | "mock" | "mixed";
  created_at: string;
  updated_at: string;
}

export interface DataSnapshotRow {
  id: string;
  ticker: string;
  run_id: string;
  price: number | null;
  risk_score: number | null;
  risk_level: string | null;
  risk_trend_7d: string | null;
  volatility_1y: number | null;
  news_hash: string | null;
  snapshot_data: unknown | null;
  created_at: string;
}

// ── Store shape ──────────────────────────────────────────────

interface StoreData {
  missions: MissionRow[];
  pipeline_runs: PipelineRunRow[];
  inbox_tasks: InboxTaskRow[];
  data_snapshots: DataSnapshotRow[];
}

// ── Singleton (HMR-safe via globalThis) ──────────────────────

const globalRef = globalThis as typeof globalThis & {
  __store_data?: StoreData;
  __store_path?: string;
};

function getStorePath(): string {
  if (!globalRef.__store_path) {
    const dataDir = path.join(process.cwd(), "data");
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    globalRef.__store_path = path.join(dataDir, "db.json");
  }
  return globalRef.__store_path;
}

function emptyStore(): StoreData {
  return { missions: [], pipeline_runs: [], inbox_tasks: [], data_snapshots: [] };
}

function loadStore(): StoreData {
  if (globalRef.__store_data) return globalRef.__store_data;

  const storePath = getStorePath();
  if (fs.existsSync(storePath)) {
    try {
      const raw = fs.readFileSync(storePath, "utf-8");
      globalRef.__store_data = JSON.parse(raw) as StoreData;
    } catch {
      globalRef.__store_data = emptyStore();
    }
  } else {
    globalRef.__store_data = emptyStore();
  }

  // Ensure all collections exist
  const s = globalRef.__store_data!;
  if (!s.missions) s.missions = [];
  if (!s.pipeline_runs) s.pipeline_runs = [];
  if (!s.inbox_tasks) s.inbox_tasks = [];
  if (!s.data_snapshots) s.data_snapshots = [];

  // Migrate old missions to monitor format (v1.3)
  let migrated = false;
  for (const m of s.missions) {
    if (!m.signals) {
      const triggerToSignal: Record<string, string> = {
        risk_up: "risk_up", risk_change: "risk_up",
        event_window: "event_window", any_change: "any_change",
      };
      m.signals = (m.trigger_types ?? [])
        .map((t: string) => ({ type: triggerToSignal[t] ?? t }))
        .filter((s: { type: string }) => ["risk_up", "event_window", "abnormal_volatility", "any_change"].includes(s.type)) as MissionRow["signals"];
      m.thresholds = m.thresholds ?? [];
      m.profile = m.profile ?? "custom";
      migrated = true;
    }
  }
  if (migrated) flush();

  return s;
}

/** Persist current store state to disk. Call after any mutation. */
function flush(): void {
  const data = globalRef.__store_data;
  if (!data) return;
  fs.writeFileSync(getStorePath(), JSON.stringify(data, null, 2), "utf-8");
}

/** Generate a UUID. */
export function newId(): string {
  return crypto.randomUUID();
}

// ── Repository: Missions ─────────────────────────────────────

export const missions = {
  findAll(): MissionRow[] {
    return loadStore().missions;
  },

  findById(id: string): MissionRow | null {
    return loadStore().missions.find((m) => m.id === id) ?? null;
  },

  insert(row: MissionRow): void {
    loadStore().missions.push(row);
    flush();
  },

  update(id: string, fields: Partial<MissionRow>): MissionRow | null {
    const store = loadStore();
    const idx = store.missions.findIndex((m) => m.id === id);
    if (idx === -1) return null;
    store.missions[idx] = { ...store.missions[idx], ...fields };
    flush();
    return store.missions[idx];
  },

  remove(id: string): boolean {
    const store = loadStore();
    const idx = store.missions.findIndex((m) => m.id === id);
    if (idx === -1) return false;
    store.missions.splice(idx, 1);
    flush();
    return true;
  },
};

// ── Repository: Pipeline Runs ────────────────────────────────

export const pipelineRuns = {
  findAll(filters?: { mission_id?: string; limit?: number }): PipelineRunRow[] {
    let rows = loadStore().pipeline_runs;
    if (filters?.mission_id) {
      rows = rows.filter((r) => r.mission_id === filters.mission_id);
    }
    // Most recent first
    rows = [...rows].sort((a, b) => b.started_at.localeCompare(a.started_at));
    if (filters?.limit) {
      rows = rows.slice(0, filters.limit);
    }
    return rows;
  },

  findById(id: string): PipelineRunRow | null {
    return loadStore().pipeline_runs.find((r) => r.id === id) ?? null;
  },

  insert(row: PipelineRunRow): void {
    loadStore().pipeline_runs.push(row);
    flush();
  },

  update(id: string, fields: Partial<PipelineRunRow>): PipelineRunRow | null {
    const store = loadStore();
    const idx = store.pipeline_runs.findIndex((r) => r.id === id);
    if (idx === -1) return null;
    store.pipeline_runs[idx] = { ...store.pipeline_runs[idx], ...fields };
    flush();
    return store.pipeline_runs[idx];
  },
};

// ── Repository: Inbox Tasks ──────────────────────────────────

export const inboxTasks = {
  findAll(filters?: { status?: string; mission_id?: string; limit?: number; offset?: number }): { tasks: InboxTaskRow[]; total: number } {
    let rows = loadStore().inbox_tasks;
    if (filters?.mission_id) {
      rows = rows.filter((t) => t.mission_id === filters.mission_id);
    }
    if (filters?.status) {
      rows = rows.filter((t) => t.status === filters.status);
    }
    // Auto-unsnooze: restore expired snoozed tasks to pending.
    //
    // v1.1 note: This is a read-time side effect — unsnooze happens when
    // the inbox is queried, not via a background job. Acceptable for
    // single-process demo usage. A future version should move this to
    // a scheduled cleanup step so reads have no write side effects.
    const now = new Date().toISOString();
    for (const task of rows) {
      if (task.status === "snoozed" && task.snoozed_until && task.snoozed_until <= now) {
        task.status = "pending";
        task.snoozed_until = null;
        flush();
      }
    }
    // Re-filter after un-snoozing
    if (filters?.status) {
      rows = rows.filter((t) => t.status === filters.status);
    }
    const total = rows.length;
    // Most recent first
    rows = [...rows].sort((a, b) => b.created_at.localeCompare(a.created_at));
    if (filters?.offset) {
      rows = rows.slice(filters.offset);
    }
    if (filters?.limit) {
      rows = rows.slice(0, filters.limit);
    }
    return { tasks: rows, total };
  },

  findById(id: string): InboxTaskRow | null {
    return loadStore().inbox_tasks.find((t) => t.id === id) ?? null;
  },

  /** Find the active (pending or snoozed) task for a given mission+ticker. */
  findActiveMissionTicker(missionId: string, ticker: string): InboxTaskRow | null {
    return loadStore().inbox_tasks.find(
      (t) => t.mission_id === missionId && t.ticker === ticker && (t.status === "pending" || t.status === "snoozed")
    ) ?? null;
  },

  /** Find the most recently dismissed task for a given mission+ticker, if any. */
  findRecentlyDismissed(missionId: string, ticker: string): InboxTaskRow | null {
    const dismissed = loadStore().inbox_tasks
      .filter((t) => t.mission_id === missionId && t.ticker === ticker && t.status === "dismissed")
      .sort((a, b) => b.updated_at.localeCompare(a.updated_at));
    return dismissed[0] ?? null;
  },

  insert(row: InboxTaskRow): void {
    loadStore().inbox_tasks.push(row);
    flush();
  },

  update(id: string, fields: Partial<InboxTaskRow>): InboxTaskRow | null {
    const store = loadStore();
    const idx = store.inbox_tasks.findIndex((t) => t.id === id);
    if (idx === -1) return null;
    store.inbox_tasks[idx] = { ...store.inbox_tasks[idx], ...fields };
    flush();
    return store.inbox_tasks[idx];
  },

  /** Count tasks by status. Returns counts for all statuses in one call. */
  countsByStatus(): { all: number; pending: number; snoozed: number; dismissed: number } {
    const rows = loadStore().inbox_tasks;
    // Auto-unsnooze expired tasks before counting
    const now = new Date().toISOString();
    for (const task of rows) {
      if (task.status === "snoozed" && task.snoozed_until && task.snoozed_until <= now) {
        task.status = "pending";
        task.snoozed_until = null;
        flush();
      }
    }
    return {
      all: rows.length,
      pending: rows.filter((t) => t.status === "pending").length,
      snoozed: rows.filter((t) => t.status === "snoozed").length,
      dismissed: rows.filter((t) => t.status === "dismissed").length,
    };
  },
};

// ── Repository: Data Snapshots ───────────────────────────────

export const dataSnapshots = {
  /** Get the most recent snapshot for a ticker. */
  findLatest(ticker: string): DataSnapshotRow | null {
    const rows = loadStore().data_snapshots
      .filter((s) => s.ticker === ticker)
      .sort((a, b) => b.created_at.localeCompare(a.created_at));
    return rows[0] ?? null;
  },

  insert(row: DataSnapshotRow): void {
    loadStore().data_snapshots.push(row);
    flush();
  },
};

// ── Health check ─────────────────────────────────────────────

export function checkDbHealth(): {
  ok: boolean;
  storeType: string;
  collections: string[];
  recordCounts: Record<string, number>;
  limitations: string;
  error?: string;
} {
  try {
    const store = loadStore();
    return {
      ok: true,
      storeType: "JSON file store (single-process, demo only)",
      collections: ["missions", "pipeline_runs", "inbox_tasks", "data_snapshots"],
      recordCounts: {
        missions: store.missions.length,
        pipeline_runs: store.pipeline_runs.length,
        inbox_tasks: store.inbox_tasks.length,
        data_snapshots: store.data_snapshots.length,
      },
      limitations: "Single-process only. Not safe for concurrent writes or production use.",
    };
  } catch (e) {
    return {
      ok: false,
      storeType: "JSON file store",
      collections: [],
      recordCounts: {},
      limitations: "",
      error: e instanceof Error ? e.message : String(e),
    };
  }
}
