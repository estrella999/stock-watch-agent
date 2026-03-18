/**
 * Shared wording policy for the risk monitoring system.
 *
 * MANDATORY: every user-facing text string on the stock-detail page must
 * pass through enforceWordingPolicy() before rendering. This includes:
 * - Summary Strip lines
 * - Protocol suggested_action
 * - Signal description and why_now
 * - Research Brief check_summary (both LLM-generated and mock)
 * - Research Brief thesis and what_changed_summary (mock only — LLM has prompt rules)
 *
 * This ensures no module can independently use execution/trading language.
 */

import type { EventMonitoringState } from "@/types";

// ── Execution language → monitoring language replacements ─────

const PHRASE_REPLACEMENTS: [RegExp, string][] = [
  [/\breview\s+(?:your\s+)?position(?:\s+sizing)?\b/gi, "review risk exposure"],
  [/\bposition\s+sizing\b/gi, "exposure assessment"],
  [/\bposition\s+exposure\b/gi, "risk exposure"],
  [/\badd\s+exposure\b/gi, "increase monitoring"],
  [/\breduce\s+exposure\b/gi, "reassess allocation"],
  [/\btake\s+profit\b/gi, "note current levels"],
  [/\bstop\s+loss\b/gi, "risk threshold"],
  [/\breview\s+sizing\b/gi, "review exposure level"],
  [/\bsize\s+(?:the\s+)?position\b/gi, "assess exposure"],
];

// ── Blocked terms (hard reject) ──────────────────────────────

const BLOCKED_TERMS = [
  "buy", "sell", "trade", "recommend", "should",
  "overweight", "underweight",
];

// ── Monitoring-context-dependent phrases ─────────────────────

/**
 * Event-state-sensitive phrases.
 * These are only valid when the corresponding EventMonitoringState field is true.
 * If the event state doesn't support them, they are replaced with generic phrasing.
 */
interface EventSensitiveRule {
  pattern: RegExp;
  requiredField: keyof EventMonitoringState;
  requiredValue: boolean;
  fallback: string;
}

const EVENT_SENSITIVE_RULES: EventSensitiveRule[] = [
  {
    pattern: /\bbefore\s+(?:today'?s?\s+)?close\b/gi,
    requiredField: "market_session_sensitive",
    requiredValue: true,
    fallback: "before the next review window",
  },
  {
    pattern: /\b(?:pending\s+\w+\s+)?weekend\s+(?:watch(?:point)?|gap|exposure|caution|headline)\b/gi,
    requiredField: "is_near_weekend",
    requiredValue: true,
    fallback: "pending event review",
  },
  {
    pattern: /\bovernight\s+(?:gap|risk|headline|sensitivity)\b/gi,
    requiredField: "immediate_signal_active",
    requiredValue: true,
    fallback: "near-term event risk",
  },
  {
    pattern: /\bpre-close\s+(?:review|check|action)\b/gi,
    requiredField: "market_session_sensitive",
    requiredValue: true,
    fallback: "scheduled review",
  },
  {
    pattern: /\bdeadline\s+(?:is\s+)?active\b/gi,
    requiredField: "immediate_signal_active",
    requiredValue: true,
    fallback: "monitoring is active",
  },
];

// ── Main enforcement function ────────────────────────────────

export interface WordingContext {
  eventState?: EventMonitoringState;
}

/**
 * Enforces the shared wording policy on any text.
 * 1. Replaces execution-language phrases with monitoring language
 * 2. Validates event-state-sensitive phrases against EventMonitoringState
 * 3. Does NOT block — use checkForBlockedTerms() for hard validation
 */
export function enforceWordingPolicy(
  text: string,
  context: WordingContext = {}
): string {
  let result = text;

  // Step 1: Replace execution language
  for (const [pattern, replacement] of PHRASE_REPLACEMENTS) {
    result = result.replace(pattern, replacement);
  }

  // Step 2: Validate event-state-sensitive phrases
  if (context.eventState) {
    for (const rule of EVENT_SENSITIVE_RULES) {
      const fieldValue = context.eventState[rule.requiredField];
      if (fieldValue !== rule.requiredValue) {
        result = result.replace(rule.pattern, rule.fallback);
      }
    }
  }

  return result;
}

/**
 * Checks for blocked terms. Returns list of violations.
 * Used for hard validation — if any blocked term is found, the text must be rejected or replaced.
 */
export function checkForBlockedTerms(text: string): string[] {
  const violations: string[] = [];
  for (const term of BLOCKED_TERMS) {
    const regex = new RegExp(`\\b${term}\\b`, "i");
    if (regex.test(text)) {
      violations.push(term);
    }
  }
  return violations;
}
