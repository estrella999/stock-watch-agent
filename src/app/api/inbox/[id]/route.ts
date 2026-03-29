import { NextResponse } from "next/server";
import { inboxTasks, missions } from "@/lib/db";

interface RouteParams {
  params: { id: string };
}

/**
 * GET /api/inbox/[id]
 *
 * Returns full task detail including full_payload.
 * This provides everything needed to drive the stock detail
 * Task Context Banner and evidence panel:
 *   - why surfaced (trigger_reason, what_changed, why_it_matters)
 *   - linked mission (mission_id → mission name)
 *   - full risk/brief/signal payload for detail page
 *   - data_source and audit_status
 */
export async function GET(_request: Request, { params }: RouteParams) {
  const task = inboxTasks.findById(params.id);
  if (!task) {
    return NextResponse.json({ error: "Task not found" }, { status: 404 });
  }

  // Resolve mission name for the task context banner
  const mission = missions.findById(task.mission_id);

  return NextResponse.json({
    task: {
      ...task,
      mission_name: mission?.name ?? null,
    },
  });
}
