import { NextResponse } from "next/server";
import { inboxTasks } from "@/lib/db";

/**
 * GET /api/inbox
 *
 * Returns inbox tasks with filtering, pagination, and status counts.
 *
 * Query params:
 *   status:     "pending" | "snoozed" | "dismissed" | omit for all
 *   mission_id: filter by mission (optional)
 *   limit:      max results (default 20, max 100)
 *   offset:     skip N results (default 0)
 *
 * Response:
 *   {
 *     tasks: InboxTask[] (without full_payload),
 *     total: number,
 *     limit: number,
 *     offset: number,
 *     counts: { all, pending, snoozed, dismissed }
 *   }
 *
 * The counts object is always included and reflects global status totals
 * (not filtered by mission_id). This allows the frontend to render
 * filter badges from a single API call.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const status = searchParams.get("status") ?? undefined;
  if (status && !["pending", "snoozed", "dismissed"].includes(status)) {
    return NextResponse.json(
      { error: "status must be 'pending', 'snoozed', or 'dismissed'" },
      { status: 400 }
    );
  }

  const missionId = searchParams.get("mission_id") ?? undefined;
  const limitParam = parseInt(searchParams.get("limit") ?? "20", 10);
  const limit = Math.min(Math.max(1, limitParam), 100);
  const offsetParam = parseInt(searchParams.get("offset") ?? "0", 10);
  const offset = Math.max(0, offsetParam);

  const { tasks, total } = inboxTasks.findAll({ status, mission_id: missionId, limit, offset });
  const counts = inboxTasks.countsByStatus();

  // Strip full_payload from list responses (large, only needed for detail)
  const listItems = tasks.map(({ full_payload: _, ...rest }) => rest);

  return NextResponse.json({
    tasks: listItems,
    total,
    limit,
    offset,
    counts,
  });
}
