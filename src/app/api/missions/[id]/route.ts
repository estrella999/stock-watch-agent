import { NextResponse } from "next/server";
import { missions, pipelineRuns, inboxTasks } from "@/lib/db";

interface RouteParams {
  params: { id: string };
}

/**
 * GET /api/missions/[id]
 *
 * Returns mission detail with recent runs and task count.
 */
export async function GET(_request: Request, { params }: RouteParams) {
  const mission = missions.findById(params.id);
  if (!mission) {
    return NextResponse.json({ error: "Mission not found" }, { status: 404 });
  }

  const recentRuns = pipelineRuns.findAll({ mission_id: mission.id, limit: 10 });
  const { total: pendingCount } = inboxTasks.findAll({ mission_id: mission.id, status: "pending" });

  return NextResponse.json({
    mission,
    recent_runs: recentRuns,
    pending_task_count: pendingCount,
  });
}

/**
 * PATCH /api/missions/[id]
 *
 * Updates mission fields. Allowed fields:
 *   - name: string
 *   - status: "active" | "paused"
 *   - scope_tickers: string[]
 *   - trigger_types: string[]
 *   - frequency: "manual" | "hourly"
 */
export async function PATCH(request: Request, { params }: RouteParams) {
  const mission = missions.findById(params.id);
  if (!mission) {
    return NextResponse.json({ error: "Mission not found" }, { status: 404 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const updates: Record<string, unknown> = {};

  // Name
  if (body.name !== undefined) {
    const name = typeof body.name === "string" ? body.name.trim() : "";
    if (!name || name.length > 100) {
      return NextResponse.json({ error: "name must be 1-100 characters" }, { status: 400 });
    }
    updates.name = name;
  }

  // Status
  if (body.status !== undefined) {
    if (body.status !== "active" && body.status !== "paused") {
      return NextResponse.json({ error: "status must be 'active' or 'paused'" }, { status: 400 });
    }
    updates.status = body.status;
  }

  // Scope tickers
  if (body.scope_tickers !== undefined) {
    if (!Array.isArray(body.scope_tickers) || body.scope_tickers.length === 0) {
      return NextResponse.json({ error: "scope_tickers must be a non-empty array" }, { status: 400 });
    }
    const tickers = (body.scope_tickers as unknown[])
      .filter((t): t is string => typeof t === "string" && t.trim().length > 0)
      .map((t) => t.trim().toUpperCase());
    if (tickers.length === 0 || tickers.length > 50) {
      return NextResponse.json({ error: "scope_tickers: 1-50 valid tickers required" }, { status: 400 });
    }
    updates.scope_tickers = tickers;
  }

  // Trigger types
  if (body.trigger_types !== undefined) {
    const validTriggers = ["risk_up", "event_window", "any_change"];
    if (!Array.isArray(body.trigger_types) || body.trigger_types.length === 0) {
      return NextResponse.json({ error: `trigger_types must be non-empty (valid: ${validTriggers.join(", ")})` }, { status: 400 });
    }
    const triggers = (body.trigger_types as unknown[]).filter((t): t is string =>
      typeof t === "string" && validTriggers.includes(t)
    );
    if (triggers.length === 0) {
      return NextResponse.json({ error: `trigger_types: no valid values` }, { status: 400 });
    }
    updates.trigger_types = triggers;
  }

  // Frequency
  if (body.frequency !== undefined) {
    if (body.frequency !== "manual" && body.frequency !== "hourly") {
      return NextResponse.json({ error: "frequency must be 'manual' or 'hourly'" }, { status: 400 });
    }
    updates.frequency = body.frequency;
  }

  // Add single ticker (from stock page drawer)
  if (body.add_ticker !== undefined) {
    const tk = typeof body.add_ticker === "string" ? body.add_ticker.trim().toUpperCase() : "";
    if (tk && !mission.scope_tickers.includes(tk) && mission.scope_tickers.length < 50) {
      updates.scope_tickers = [...mission.scope_tickers, tk];
    }
  }

  if (Object.keys(updates).length === 0) {
    return NextResponse.json({ error: "No valid fields to update" }, { status: 400 });
  }

  updates.updated_at = new Date().toISOString();
  const updated = missions.update(params.id, updates);

  return NextResponse.json({ mission: updated });
}

/**
 * DELETE /api/missions/[id]
 *
 * Removes a mission from the database.
 */
export async function DELETE(_request: Request, { params }: RouteParams) {
  const removed = missions.remove(params.id);
  if (!removed) {
    return NextResponse.json({ error: "Mission not found" }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
