import { NextResponse } from "next/server";
import { missions } from "@/lib/db";
import { runPipeline } from "@/pipeline/runner";

interface RouteParams {
  params: { id: string };
}

/**
 * POST /api/missions/[id]/run
 *
 * Manually triggers a pipeline run for the given mission.
 *
 * Execution model (v1.1 — demo):
 *   Synchronous. The pipeline runs inline and the response includes
 *   the completed result. This is acceptable for demo usage where
 *   runs process ≤50 tickers in <5 seconds.
 *
 * Future async model:
 *   POST returns { run_id, status: "started" } immediately.
 *   Frontend polls GET /api/runs/[run_id] for completion.
 *   Pipeline executes in a background worker or queue.
 *
 * The current synchronous model must not be presented as a true
 * background job trigger — it blocks the HTTP request until done.
 */
export async function POST(_request: Request, { params }: RouteParams) {
  const mission = missions.findById(params.id);
  if (!mission) {
    return NextResponse.json({ error: "Mission not found" }, { status: 404 });
  }

  if (mission.status !== "active") {
    return NextResponse.json(
      { error: `Mission is ${mission.status}. Only active missions can be run.` },
      { status: 409 }
    );
  }

  if (!mission.scope_tickers || mission.scope_tickers.length === 0) {
    return NextResponse.json(
      { error: "Mission has no tickers in scope" },
      { status: 400 }
    );
  }

  try {
    const result = await runPipeline(mission, "manual");

    return NextResponse.json({
      run_id: result.runId,
      status: result.status,
      tickers_scanned: result.tickersScanned,
      tasks_created: result.tasksCreated,
      tasks_updated: result.tasksUpdated,
      tasks_skipped: result.tasksSkipped,
      errors: result.errors,
      duration_ms: result.durationMs,
    });
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Pipeline execution failed" },
      { status: 500 }
    );
  }
}
