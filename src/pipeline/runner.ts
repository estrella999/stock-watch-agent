/**
 * Pipeline Runner — orchestrates the full monitoring pipeline for a mission.
 *
 * Flow:
 *   1. Monitoring Job → fetch data, detect changes, produce candidates
 *   2. Risk Logic Service → assemble canonical, compute event state, protocol, signals
 *   3. Research Brief Agent → generate explanation (or fallback)
 *   4. Priority Rules → assign priority level
 *   5. Audit Service → validate task content
 *   6. Write Path → dedup check, insert or update inbox task, save snapshot
 *
 * All dedup/update logic is centralized in the write path (step 6).
 * Pipeline is provider-agnostic and calls only public service interfaces.
 */
import type {
  MissionRow,
  PipelineRunRow,
  InboxTaskRow,
  DataSnapshotRow,
} from "@/lib/db";
import {
  newId,
  pipelineRuns,
  inboxTasks,
  dataSnapshots,
} from "@/lib/db";
import { runMonitoringJob, getNewsForTicker, type TickerScanResult } from "./monitoringJob";
import { assignPriority, isEscalation } from "./priorityRules";
import { auditTask, type TaskAuditInput } from "./taskAudit";

// Existing risk logic modules (reused as-is)
import { assembleCanonical } from "@/services/canonicalService";
import { computeEventState } from "@/services/eventMonitoring";
import { buildProtocol } from "@/services/protocolAssignment";
import { detectChanges as detectWhatChanged } from "@/services/whatChangedService";
import { detectSignals } from "@/services/signalDetectionService";
import { deriveFacts, filterExpiredSignals } from "@/services/derivedFacts";
import { enforceWordingPolicy } from "@/lib/wordingPolicy";
import {
  validateAndSanitizeProse,
  sanitizeBriefEvidence,
  type ClaimContext,
} from "@/services/claimValidation";
import { mockUpcomingEvents, mockSparklines } from "@/data/mock";
import { mockResearchBriefs } from "@/data/mockResearchBriefs";
import type {
  ResearchBrief,
  StockCanonical,
  RiskProtocol,
  EventMonitoringState,
  StockDerivedFacts,
  StockPagePayload,
} from "@/types";

// Research Brief generator (server-side, direct import — not via HTTP)
import {
  generateResearchBrief,
  type BriefGenerationInput,
} from "@/services/researchBriefGenerator";

// ── Public types ─────────────────────────────────────────────

export interface PipelineResult {
  runId: string;
  status: "success" | "error" | "partial";
  tickersScanned: number;
  tasksCreated: number;
  tasksUpdated: number;
  tasksSkipped: number;
  errors: Array<{ ticker: string; error: string }>;
  durationMs: number;
}

// ── Main entry point ─────────────────────────────────────────

export async function runPipeline(
  mission: MissionRow,
  triggerType: "manual" | "scheduled"
): Promise<PipelineResult> {
  const startTime = Date.now();
  const runId = newId();

  // Create pipeline run record
  const run: PipelineRunRow = {
    id: runId,
    mission_id: mission.id,
    trigger_type: triggerType,
    status: "running",
    tickers_scanned: 0,
    tasks_created: 0,
    tasks_updated: 0,
    tasks_skipped: 0,
    error_message: null,
    started_at: new Date().toISOString(),
    finished_at: null,
    duration_ms: null,
  };
  pipelineRuns.insert(run);

  const tickers = mission.scope_tickers;
  if (!tickers || tickers.length === 0) {
    return finalizeRun(runId, "error", 0, 0, 0, 0, startTime, [{ ticker: "(none)", error: "Mission has no tickers in scope" }]);
  }

  try {
    // ── Step 1: Monitoring Job ────────────────────────────────
    console.log(`[Pipeline] Running monitoring job for ${tickers.length} ticker(s)...`);
    const monResult = await runMonitoringJob(tickers, mission.trigger_types, mission.thresholds ?? undefined);

    let tasksCreated = 0;
    let tasksUpdated = 0;
    let tasksSkipped = 0;
    const errors = [...monResult.errors];

    // ── Steps 2-6: Process each candidate ─────────────────────
    for (const candidate of monResult.candidates) {
      try {
        const writeResult = await processCandidate(candidate, mission.id, runId);
        if (writeResult === "created") tasksCreated++;
        else if (writeResult === "updated") tasksUpdated++;
        else tasksSkipped++;
      } catch (e) {
        errors.push({
          ticker: candidate.ticker,
          error: e instanceof Error ? e.message : String(e),
        });
      }
    }

    // Save snapshots for ALL scanned tickers (not just candidates)
    for (const scan of monResult.scanned) {
      saveSnapshot(scan, runId);
    }

    // Tickers with no changes
    tasksSkipped += monResult.skipped.length;

    const status = errors.length > 0
      ? (tasksCreated > 0 || tasksUpdated > 0 ? "partial" : "error")
      : "success";

    return finalizeRun(runId, status, monResult.scanned.length, tasksCreated, tasksUpdated, tasksSkipped, startTime, errors);
  } catch (e) {
    const errMsg = e instanceof Error ? e.message : String(e);
    return finalizeRun(runId, "error", 0, 0, 0, 0, startTime, [{ ticker: "(pipeline)", error: errMsg }]);
  }
}

// ── Process a single candidate through the full pipeline ─────

async function processCandidate(
  candidate: TickerScanResult,
  missionId: string,
  runId: string
): Promise<"created" | "updated" | "skipped"> {
  const ticker = candidate.ticker;
  const today = new Date();

  // ── Step 2: Risk Logic Service ─────────────────────────────
  const news = getNewsForTicker(ticker);
  const events = mockUpcomingEvents[ticker.toUpperCase()] ?? [];
  const sparkline = mockSparklines[ticker.toUpperCase()] ?? [];
  const previousScore = sparkline.length > 0 ? sparkline[0] : null;

  const canonical = assembleCanonical(
    candidate.quote, candidate.risk, news, events, null, null
  );

  const eventState = computeEventState(canonical, today);
  const protocol = buildProtocol(canonical, eventState);
  const whatChanged = detectWhatChanged(canonical, previousScore, today);
  const rawSignals = detectSignals(canonical, eventState, today);
  const validSignals = filterExpiredSignals(rawSignals, today);
  const facts = deriveFacts(canonical, previousScore, protocol, validSignals, today, eventState);

  // ── Step 3: Research Brief Agent ───────────────────────────
  const { brief, briefSource } = await generateBrief(canonical, protocol, previousScore);

  // Apply wording policy and claim validation to brief
  const sanitizedBrief = brief ? sanitizeBrief(brief, briefSource, canonical, facts, eventState) : null;

  // ── Step 4: Priority Rules ─────────────────────────────────
  const priority = assignPriority(candidate.risk, candidate.changes, eventState);

  // ── Step 5: Audit Service ──────────────────────────────────
  const auditInput: TaskAuditInput = {
    whatChanged: candidate.changes.map((c) => c.description).join("; "),
    whyItMatters: buildWhyItMatters(candidate, protocol, eventState),
    priorityReason: priority.reason,
    brief: sanitizedBrief,
    briefSource,
    canonical,
    facts,
    dataSource: candidate.combinedDataSource,
  };
  const audit = auditTask(auditInput);

  // ── Step 6: Write Path (dedup logic) ───────────────────────
  const taskData = buildTaskData(
    candidate, missionId, runId, priority, audit,
    sanitizedBrief, briefSource, canonical, facts, eventState,
    protocol, whatChanged, validSignals
  );

  return writeTaskWithDedup(missionId, ticker, taskData);
}

// ── Brief generation with fallback ───────────────────────────

async function generateBrief(
  canonical: StockCanonical,
  protocol: RiskProtocol,
  previousScore: number | null
): Promise<{ brief: ResearchBrief | null; briefSource: string }> {
  // Try LLM generation first
  const briefInput: BriefGenerationInput = {
    ticker: canonical.ticker,
    company_name: canonical.company_name,
    sector: canonical.sector,
    current_price: canonical.current_price,
    perf_1d: canonical.perf_1d,
    perf_5d: canonical.perf_5d,
    perf_1m: canonical.perf_1m,
    perf_1y: canonical.perf_1y,
    risk_score: canonical.risk_score,
    risk_level: canonical.risk_level,
    risk_trend_7d: canonical.risk_trend_7d,
    risk_trend_30d: canonical.risk_trend_30d,
    risk_score_delta_7d: previousScore !== null ? canonical.risk_score - previousScore : 0,
    volatility_1y: canonical.volatility_1y,
    max_drawdown_1y: canonical.max_drawdown_1y,
    short_term_vol_shift: canonical.short_term_vol_shift,
    abnormal_move_flag: canonical.abnormal_move_flag,
    protocol: protocol.protocol,
    protocol_trigger: protocol.why_triggered_now,
    news: canonical.news.map((n) => ({
      title: n.title,
      sentiment: n.sentiment,
      importance: n.importance,
      published_at: n.published_at,
    })),
    upcoming_events: canonical.upcoming_events,
  };

  try {
    const result = await generateResearchBrief(briefInput);
    if (result.brief) {
      return { brief: result.brief, briefSource: result.source };
    }
  } catch (e) {
    console.warn(`[Pipeline] Brief generation failed for ${canonical.ticker}:`, e instanceof Error ? e.message : e);
  }

  // Fallback to mock brief
  const mockBrief = mockResearchBriefs[canonical.ticker.toUpperCase()] ?? null;
  return {
    brief: mockBrief,
    briefSource: mockBrief ? "mock" : "unavailable",
  };
}

// ── Brief sanitization (reuses existing pipeline) ────────────

function sanitizeBrief(
  brief: ResearchBrief,
  source: string,
  canonical: StockCanonical,
  facts: StockDerivedFacts,
  eventState: EventMonitoringState
): ResearchBrief {
  const wc = { eventState };
  const claimCtx: ClaimContext = { facts, canonical };

  let thesis = enforceWordingPolicy(brief.thesis, wc);
  let changedSummary = enforceWordingPolicy(brief.what_changed_summary, wc);
  const checkSummary = brief.check_summary
    ? enforceWordingPolicy(brief.check_summary, wc)
    : undefined;

  // Claim validation for mock briefs
  if (source === "mock") {
    const { text: fixedThesis } = validateAndSanitizeProse(thesis, claimCtx);
    const { text: fixedChanged } = validateAndSanitizeProse(changedSummary, claimCtx);
    thesis = fixedThesis;
    changedSummary = fixedChanged;
  }

  let result: ResearchBrief = {
    ...brief,
    thesis,
    what_changed_summary: changedSummary,
    check_summary: checkSummary,
  };

  result = sanitizeBriefEvidence(result, claimCtx);
  return result;
}

// ── Build task content ───────────────────────────────────────

function buildWhyItMatters(
  candidate: TickerScanResult,
  protocol: RiskProtocol,
  eventState: EventMonitoringState
): string {
  const parts: string[] = [];

  if (candidate.risk.risk_level === "high") {
    parts.push("Risk level is high");
  }
  if (candidate.risk.risk_trend_7d === "rising") {
    parts.push("risk trend is rising");
  }
  if (eventState.event_is_imminent) {
    parts.push(`${eventState.event_label} is imminent`);
  } else if (eventState.event_within_watch_window) {
    parts.push(`${eventState.event_label} approaching`);
  }
  if (protocol.protocol === "elevated") {
    parts.push("elevated monitoring protocol active");
  }

  if (parts.length === 0) {
    parts.push("Change detected during routine monitoring");
  }

  return parts.join("; ") + ".";
}

function buildTaskData(
  candidate: TickerScanResult,
  missionId: string,
  runId: string,
  priority: ReturnType<typeof assignPriority>,
  audit: ReturnType<typeof auditTask>,
  brief: ResearchBrief | null,
  briefSource: string,
  canonical: StockCanonical,
  facts: StockDerivedFacts,
  eventState: EventMonitoringState,
  protocol: RiskProtocol,
  whatChanged: { changes: unknown[] },
  validSignals: unknown[]
): Omit<InboxTaskRow, "id" | "created_at" | "updated_at"> {
  const now = new Date().toISOString();

  // Build a minimal StockPagePayload for the detail expand view
  const fullPayload = {
    quote: candidate.quote,
    risk: candidate.risk,
    canonical,
    event_monitoring: eventState,
    risk_protocol: protocol,
    what_changed_7d: whatChanged,
    time_sensitive_signals: validSignals,
    derived_facts: facts,
    research_brief: brief,
    research_brief_source: briefSource,
  };

  return {
    mission_id: missionId,
    run_id: runId,
    ticker: candidate.ticker,
    priority: priority.priority,
    priority_reason: priority.reason,
    status: "pending",
    snoozed_until: null,

    what_changed: candidate.changes.map((c) => c.description).join("; "),
    why_it_matters: buildWhyItMatters(candidate, protocol, eventState),
    evidence_summary: candidate.changes.map((c) => c.description),
    trigger_reason: candidate.changes[0]?.type ?? "unknown",

    risk_score: candidate.risk.risk_score,
    risk_score_prev: candidate.previousSnapshot?.risk_score ?? null,
    risk_level: candidate.risk.risk_level,
    risk_trend_7d: candidate.risk.risk_trend_7d,
    current_price: candidate.quote.current_price,
    price_prev: candidate.previousSnapshot?.price ?? null,

    brief_thesis: brief?.thesis ?? null,
    brief_confidence: brief?.overall_confidence ?? null,
    brief_source: briefSource,

    suggested_action: priority.suggestedAction,
    action_taken: null,
    action_taken_at: null,

    audit_status: audit.status,
    audit_issues: audit.issues.length > 0 ? audit.issues : null,

    full_payload: fullPayload,
    data_source: candidate.combinedDataSource,
  };
}

// ── Write path with dedup ────────────────────────────────────

/**
 * Dedup logic — centralized here, not scattered across modules.
 *
 * Rules for the same mission_id + ticker:
 *
 * 1. ACTIVE TASK EXISTS (pending or snoozed):
 *    - If escalation threshold met (priority up OR risk_score +5): UPDATE.
 *      A snoozed task is re-surfaced to pending on escalation.
 *    - Otherwise: SKIP.
 *
 * 2. NO ACTIVE TASK, BUT RECENTLY DISMISSED:
 *    - Dismissed tasks are NOT auto-reopened by the pipeline.
 *    - A new task is created ONLY if the candidate meets escalation
 *      criteria (high priority or risk_score jump ≥5 vs dismissed task).
 *    - This prevents trivial re-creation immediately after user dismisses.
 *
 * 3. NO ACTIVE OR DISMISSED TASK:
 *    - INSERT new task.
 *
 * Guarantee: at most one active task per mission+ticker at any time.
 */
function writeTaskWithDedup(
  missionId: string,
  ticker: string,
  taskData: Omit<InboxTaskRow, "id" | "created_at" | "updated_at">
): "created" | "updated" | "skipped" {
  // ── Case 1: Active task exists ─────────────────────────────
  const existing = inboxTasks.findActiveMissionTicker(missionId, ticker);

  if (existing) {
    const priorityEscalated = isEscalation(
      existing.priority as "high" | "medium" | "low",
      taskData.priority
    );
    const riskScoreJumped = (taskData.risk_score ?? 0) - (existing.risk_score ?? 0) >= 5;

    if (priorityEscalated || riskScoreJumped) {
      const now = new Date().toISOString();
      inboxTasks.update(existing.id, {
        ...taskData,
        status: "pending", // Re-surface snoozed tasks on escalation
        snoozed_until: null,
        updated_at: now,
      });
      console.log(`[Pipeline] Updated task ${existing.id} for ${ticker} (${priorityEscalated ? "priority escalation" : "risk score jump"})`);
      return "updated";
    }

    console.log(`[Pipeline] Skipped ${ticker}: active task exists, no escalation`);
    return "skipped";
  }

  // ── Case 2: No active task, check for recently dismissed ───
  const dismissed = inboxTasks.findRecentlyDismissed(missionId, ticker);

  if (dismissed) {
    // Only create a new task if this candidate meets escalation criteria
    // relative to the dismissed task. This prevents the pipeline from
    // immediately re-creating what the user just dismissed.
    const priorityEscalated = isEscalation(
      dismissed.priority as "high" | "medium" | "low",
      taskData.priority
    );
    const riskScoreJumped = (taskData.risk_score ?? 0) - (dismissed.risk_score ?? 0) >= 5;

    if (!priorityEscalated && !riskScoreJumped) {
      console.log(`[Pipeline] Skipped ${ticker}: recently dismissed, no escalation vs dismissed state`);
      return "skipped";
    }
    // Escalation met — fall through to insert a new task
    console.log(`[Pipeline] Creating new task for ${ticker} despite prior dismiss (escalation met)`);
  }

  // ── Case 3: No active or blocking dismissed task — insert ──
  const now = new Date().toISOString();
  const task: InboxTaskRow = {
    ...taskData,
    id: newId(),
    created_at: now,
    updated_at: now,
  };
  inboxTasks.insert(task);
  console.log(`[Pipeline] Created task ${task.id} for ${ticker} (priority: ${task.priority})`);
  return "created";
}

// ── Snapshot persistence ─────────────────────────────────────

function saveSnapshot(scan: TickerScanResult, runId: string): void {
  const snapshot: DataSnapshotRow = {
    id: newId(),
    ticker: scan.ticker,
    run_id: runId,
    price: scan.quote.current_price,
    risk_score: scan.risk.risk_score,
    risk_level: scan.risk.risk_level,
    risk_trend_7d: scan.risk.risk_trend_7d,
    volatility_1y: scan.risk.volatility_1y,
    news_hash: null, // News hashing deferred to v1.2
    snapshot_data: {
      quote: scan.quote,
      risk_summary: {
        score: scan.risk.risk_score,
        level: scan.risk.risk_level,
        trend_7d: scan.risk.risk_trend_7d,
      },
    },
    created_at: new Date().toISOString(),
  };
  dataSnapshots.insert(snapshot);
}

// ── Finalize pipeline run ────────────────────────────────────

function finalizeRun(
  runId: string,
  status: "success" | "error" | "partial",
  tickersScanned: number,
  tasksCreated: number,
  tasksUpdated: number,
  tasksSkipped: number,
  startTime: number,
  errors: Array<{ ticker: string; error: string }>
): PipelineResult {
  const durationMs = Date.now() - startTime;

  pipelineRuns.update(runId, {
    status,
    tickers_scanned: tickersScanned,
    tasks_created: tasksCreated,
    tasks_updated: tasksUpdated,
    tasks_skipped: tasksSkipped,
    error_message: errors.length > 0 ? errors.map((e) => `${e.ticker}: ${e.error}`).join("; ") : null,
    finished_at: new Date().toISOString(),
    duration_ms: durationMs,
  });

  console.log(`[Pipeline] Run ${runId} complete: ${status} | scanned=${tickersScanned} created=${tasksCreated} updated=${tasksUpdated} skipped=${tasksSkipped} errors=${errors.length} (${durationMs}ms)`);

  return {
    runId,
    status,
    tickersScanned,
    tasksCreated,
    tasksUpdated,
    tasksSkipped,
    errors,
    durationMs,
  };
}
