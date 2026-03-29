/**
 * Priority Rules — rule-based priority assignment for inbox tasks.
 *
 * No LLM. Deterministic rules based on:
 *   - Risk score level and trend
 *   - Change magnitude from monitoring job
 *   - Event proximity
 *   - Abnormal move flag
 *
 * Returns a priority level ("high" | "medium" | "low") and
 * a human-readable reason explaining the assignment.
 */
import type { RiskProfile, EventMonitoringState } from "@/types";
import type { ChangeSignal } from "./monitoringJob";

export interface PriorityResult {
  priority: "high" | "medium" | "low";
  reason: string;
  /** Suggested next action label for the task card */
  suggestedAction: "snooze" | "dismiss";
}

export function assignPriority(
  risk: RiskProfile,
  changes: ChangeSignal[],
  eventState: EventMonitoringState | null
): PriorityResult {
  const reasons: string[] = [];
  let score = 0;

  // ── Risk level ─────────────────────────────────────────────

  if (risk.risk_level === "high") {
    score += 40;
    reasons.push("high risk level");
  } else if (risk.risk_level === "medium") {
    score += 20;
  }

  // ── Risk trend ─────────────────────────────────────────────

  if (risk.risk_trend_7d === "rising") {
    score += 25;
    reasons.push("risk trend rising");
  }

  // ── Change signals ─────────────────────────────────────────

  const maxChangeMagnitude = changes.reduce((max, c) => Math.max(max, c.magnitude), 0);

  if (maxChangeMagnitude >= 70) {
    score += 20;
  } else if (maxChangeMagnitude >= 40) {
    score += 10;
  }

  // Specific signal types
  const hasAbnormalMove = changes.some((c) => c.type === "abnormal_move");
  if (hasAbnormalMove) {
    score += 15;
    reasons.push("abnormal price movement");
  }

  const hasRiskScoreUp = changes.some((c) => c.type === "risk_score_up");
  if (hasRiskScoreUp) {
    reasons.push("risk score increased");
  }

  const hasTrendRising = changes.some((c) => c.type === "trend_rising");
  if (hasTrendRising && !reasons.includes("risk trend rising")) {
    reasons.push("trend shifted to rising");
  }

  // ── Event proximity ────────────────────────────────────────

  if (eventState?.event_is_imminent) {
    score += 20;
    reasons.push(`event imminent: ${eventState.event_label ?? "upcoming"}`);
  } else if (eventState?.event_within_watch_window) {
    score += 10;
    reasons.push(`event in watch window: ${eventState.event_label ?? "upcoming"}`);
  }

  // ── Resolve priority ───────────────────────────────────────

  let priority: "high" | "medium" | "low";
  if (score >= 50) {
    priority = "high";
  } else if (score >= 25) {
    priority = "medium";
  } else {
    priority = "low";
  }

  // Suggested action: high priority → suggest snooze (revisit tomorrow),
  // low priority → suggest dismiss
  const suggestedAction = priority === "low" ? "dismiss" as const : "snooze" as const;

  const reason = reasons.length > 0
    ? reasons.join(", ")
    : "routine monitoring";

  return { priority, reason, suggestedAction };
}

/**
 * Compare two priorities. Returns true if newPriority is strictly higher.
 * Used for dedup escalation checks.
 */
export function isEscalation(
  currentPriority: "high" | "medium" | "low",
  newPriority: "high" | "medium" | "low"
): boolean {
  const rank = { high: 3, medium: 2, low: 1 };
  return rank[newPriority] > rank[currentPriority];
}
