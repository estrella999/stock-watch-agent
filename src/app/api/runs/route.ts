import { NextResponse } from "next/server";
import { pipelineRuns } from "@/lib/db";

/**
 * GET /api/runs
 *
 * Returns pipeline run history.
 * Query params:
 *   mission_id: filter by mission (optional)
 *   limit: max results (default 20, max 100)
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const missionId = searchParams.get("mission_id") ?? undefined;
  const limitParam = parseInt(searchParams.get("limit") ?? "20", 10);
  const limit = Math.min(Math.max(1, limitParam), 100);

  const runs = pipelineRuns.findAll({ mission_id: missionId, limit });

  return NextResponse.json({ runs });
}
