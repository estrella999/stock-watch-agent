import { NextResponse } from "next/server";
import { inboxTasks } from "@/lib/db";

interface RouteParams {
  params: { id: string };
}

/**
 * PATCH /api/inbox/[id]/action
 *
 * Applies a user action to an inbox task.
 *
 * v1.1 supports two actions:
 *   "snooze"  → status='snoozed', snoozed_until=tomorrow 00:00 UTC
 *   "dismiss" → status='dismissed', action preserved in history
 *
 * Body: { action: "snooze" | "dismiss" }
 *
 * Behavior:
 *   - Snooze: task disappears from Today's Priorities until tomorrow.
 *     The repository auto-reverts snoozed tasks to pending when
 *     snoozed_until passes (checked on every findAll query).
 *   - Dismiss: task is permanently removed from active view.
 *     Pipeline dedup will not auto-recreate it unless escalation
 *     criteria are met (see runner.ts writeTaskWithDedup docs).
 *   - Both actions record action_taken and action_taken_at for history.
 *   - Already-dismissed tasks cannot be re-actioned.
 */
export async function PATCH(request: Request, { params }: RouteParams) {
  const task = inboxTasks.findById(params.id);
  if (!task) {
    return NextResponse.json({ error: "Task not found" }, { status: 404 });
  }

  if (task.status === "dismissed") {
    return NextResponse.json(
      { error: "Task is already dismissed and cannot be re-actioned" },
      { status: 409 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const action = body.action;
  if (action !== "snooze" && action !== "dismiss") {
    return NextResponse.json(
      { error: "action must be 'snooze' or 'dismiss'" },
      { status: 400 }
    );
  }

  const now = new Date();
  const nowIso = now.toISOString();

  if (action === "snooze") {
    // Snooze until tomorrow 00:00 UTC.
    // v1.1 note: uses UTC midnight, not user-local timezone.
    // Frontend should display "until tomorrow" without implying local time precision.
    const tomorrow = new Date(now);
    tomorrow.setUTCDate(tomorrow.getUTCDate() + 1);
    tomorrow.setUTCHours(0, 0, 0, 0);

    const updated = inboxTasks.update(params.id, {
      status: "snoozed",
      snoozed_until: tomorrow.toISOString(),
      action_taken: "snooze",
      action_taken_at: nowIso,
      updated_at: nowIso,
    });

    return NextResponse.json({ task: updated });
  }

  // dismiss
  const updated = inboxTasks.update(params.id, {
    status: "dismissed",
    action_taken: "dismiss",
    action_taken_at: nowIso,
    updated_at: nowIso,
  });

  return NextResponse.json({ task: updated });
}
