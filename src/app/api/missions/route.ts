import { NextResponse } from "next/server";
import { newId, missions, pipelineRuns } from "@/lib/db";
import type { MissionRow } from "@/lib/db";

/**
 * GET /api/missions
 *
 * Returns all missions, most recent first.
 * Includes recent run count for each mission.
 */
export async function GET() {
  const all = missions.findAll();
  const sorted = [...all].sort((a, b) => b.created_at.localeCompare(a.created_at));

  const result = sorted.map((m) => {
    const runs = pipelineRuns.findAll({ mission_id: m.id, limit: 1 });
    return {
      ...m,
      last_run: runs[0] ?? null,
    };
  });

  return NextResponse.json({ missions: result });
}

/**
 * POST /api/missions
 *
 * Creates a new monitoring mission.
 *
 * Body:
 *   name: string (required)
 *   scope_type: "custom" | "watchlist" (required)
 *   scope_tickers: string[] (required — for watchlist, frontend resolves and submits tickers)
 *   trigger_types: string[] (required, at least one of: "risk_up", "event_window", "any_change")
 *   frequency: "manual" | "hourly" (optional, default "manual")
 */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  // ── Validate name ──────────────────────────────────────────
  const name = typeof body.name === "string" ? body.name.trim() : "";
  if (!name || name.length > 100) {
    return NextResponse.json(
      { error: "name is required (1-100 characters)" },
      { status: 400 }
    );
  }

  // ── Validate scope_type ────────────────────────────────────
  const scopeType = body.scope_type;
  if (scopeType !== "custom" && scopeType !== "watchlist") {
    return NextResponse.json(
      { error: "scope_type must be 'custom' or 'watchlist'" },
      { status: 400 }
    );
  }

  // ── Validate scope_tickers ─────────────────────────────────
  const scopeTickers = body.scope_tickers;
  if (!Array.isArray(scopeTickers) || scopeTickers.length === 0) {
    return NextResponse.json(
      { error: "scope_tickers must be a non-empty array of ticker strings" },
      { status: 400 }
    );
  }
  const tickers = scopeTickers
    .filter((t): t is string => typeof t === "string" && t.trim().length > 0)
    .map((t) => t.trim().toUpperCase());

  if (tickers.length === 0) {
    return NextResponse.json(
      { error: "scope_tickers must contain at least one valid ticker" },
      { status: 400 }
    );
  }
  if (tickers.length > 50) {
    return NextResponse.json(
      { error: "scope_tickers may contain at most 50 tickers" },
      { status: 400 }
    );
  }

  // ── Validate signals + thresholds (new) or trigger_types (legacy) ──
  const validSignals = ["risk_up", "event_window", "abnormal_volatility", "any_change"];
  const validThresholdTypes = ["daily_drop_pct", "bearish_news_count", "risk_score"];

  let signals: Array<{ type: string }> = [];
  let thresholds: Array<{ type: string; op: string; value: number }> = [];
  let triggerTypes: string[] = [];
  const profile = (typeof body.profile === "string" ? body.profile : "custom") as string;

  if (Array.isArray(body.signals)) {
    // New format
    signals = (body.signals as Array<{ type: string }>).filter(
      (s) => s.type && validSignals.includes(s.type)
    );
    thresholds = Array.isArray(body.thresholds)
      ? (body.thresholds as Array<{ type: string; op: string; value: number }>).filter(
          (t) => t.type && validThresholdTypes.includes(t.type) && typeof t.value === "number"
        )
      : [];
    // Also populate trigger_types for backward compat with pipeline
    triggerTypes = signals.map((s) => s.type);
    if (thresholds.length > 0 && !triggerTypes.includes("any_change")) {
      triggerTypes.push("any_change");
    }
  } else if (Array.isArray(body.trigger_types)) {
    // Legacy format
    triggerTypes = (body.trigger_types as string[]).filter((t) => validSignals.includes(t) || t === "risk_change");
    signals = triggerTypes.map((t) => ({ type: t === "risk_change" ? "risk_up" : t }));
  }

  if (signals.length === 0 && thresholds.length === 0) {
    return NextResponse.json(
      { error: "At least one signal or threshold condition is required" },
      { status: 400 }
    );
  }

  // ── Validate frequency ─────────────────────────────────────
  const frequency = body.frequency ?? "manual";
  if (frequency !== "manual" && frequency !== "hourly" && frequency !== "daily") {
    return NextResponse.json(
      { error: "frequency must be 'manual', 'hourly', or 'daily'" },
      { status: 400 }
    );
  }

  // ── Create monitor ─────────────────────────────────────────
  const now = new Date().toISOString();
  const mission: MissionRow = {
    id: newId(),
    name,
    scope_type: scopeType,
    scope_tickers: tickers,
    trigger_types: triggerTypes.length > 0 ? triggerTypes : ["any_change"],
    frequency: frequency as "manual" | "hourly",
    status: "active",
    created_at: now,
    updated_at: now,
    signals: signals as MissionRow["signals"],
    thresholds: thresholds as MissionRow["thresholds"],
    profile: profile as MissionRow["profile"],
  };

  missions.insert(mission);

  return NextResponse.json({ mission }, { status: 201 });
}
