/**
 * Task-level Audit Service — validates inbox task card content
 * before it enters the user's inbox.
 *
 * Reuses existing audit logic from:
 *   - claimValidation.ts (unsupported claims)
 *   - wordingPolicy.ts (forbidden trading language)
 *
 * Checks:
 *   1. Brief does not contain buy/sell advice
 *   2. Priority has a rule-based reason (not empty)
 *   3. Summary text is consistent with risk signals
 *   4. No unsupported hard claims in brief thesis
 *   5. Data source is labeled
 */
import type { ResearchBrief, StockCanonical, StockDerivedFacts } from "@/types";
import { checkForBlockedTerms } from "@/lib/wordingPolicy";
import { validateAndSanitizeProse, type ClaimContext } from "@/services/claimValidation";

// ── Public types ─────────────────────────────────────────────

export type AuditStatus = "pass" | "warn" | "fail";

export interface AuditIssue {
  severity: "blocking" | "warning";
  field: string;
  message: string;
}

export interface TaskAuditResult {
  status: AuditStatus;
  issues: AuditIssue[];
}

// ── Task content to audit ────────────────────────────────────

export interface TaskAuditInput {
  whatChanged: string;
  whyItMatters: string;
  priorityReason: string | null;
  brief: ResearchBrief | null;
  briefSource: string | null;
  canonical: StockCanonical | null;
  facts: StockDerivedFacts | null;
  dataSource: string;
}

// ── Main audit function ──────────────────────────────────────

export function auditTask(input: TaskAuditInput): TaskAuditResult {
  const issues: AuditIssue[] = [];

  // 1. Check all text surfaces for forbidden trading language
  const textSurfaces = [
    { field: "what_changed", text: input.whatChanged },
    { field: "why_it_matters", text: input.whyItMatters },
  ];
  if (input.brief?.thesis) {
    textSurfaces.push({ field: "brief_thesis", text: input.brief.thesis });
  }
  if (input.brief?.what_changed_summary) {
    textSurfaces.push({ field: "brief_what_changed", text: input.brief.what_changed_summary });
  }
  if (input.brief?.check_summary) {
    textSurfaces.push({ field: "brief_check_summary", text: input.brief.check_summary });
  }

  for (const surface of textSurfaces) {
    const blocked = checkForBlockedTerms(surface.text);
    for (const term of blocked) {
      issues.push({
        severity: "blocking",
        field: surface.field,
        message: `Forbidden trading language: "${term}"`,
      });
    }
  }

  // 2. Priority must have a reason
  if (!input.priorityReason || input.priorityReason.trim() === "") {
    issues.push({
      severity: "warning",
      field: "priority_reason",
      message: "Priority assigned without explanation",
    });
  }

  // 3. Brief claim validation (if brief and canonical are available)
  if (input.brief && input.canonical && input.facts && input.briefSource === "mock") {
    const claimCtx: ClaimContext = { facts: input.facts, canonical: input.canonical };

    const { violations: thesisViolations } = validateAndSanitizeProse(
      input.brief.thesis, claimCtx
    );
    for (const v of thesisViolations) {
      issues.push({
        severity: "warning",
        field: "brief_thesis",
        message: `Unsupported claim: ${v.claim}`,
      });
    }

    const { violations: changedViolations } = validateAndSanitizeProse(
      input.brief.what_changed_summary, claimCtx
    );
    for (const v of changedViolations) {
      issues.push({
        severity: "warning",
        field: "brief_what_changed",
        message: `Unsupported claim: ${v.claim}`,
      });
    }
  }

  // 4. Brief evidence lines — check for buy/sell language in each
  if (input.brief) {
    for (const item of [...input.brief.risks, ...input.brief.catalysts]) {
      for (const line of item.evidence) {
        const blocked = checkForBlockedTerms(line);
        for (const term of blocked) {
          issues.push({
            severity: "blocking",
            field: "brief_evidence",
            message: `Forbidden term in evidence: "${term}"`,
          });
        }
      }
    }
  }

  // 5. Data source must be present
  if (!input.dataSource) {
    issues.push({
      severity: "warning",
      field: "data_source",
      message: "Missing data source label",
    });
  }

  // 6. Summary consistency: if risk level is "high" but what_changed says "low risk", flag it
  if (input.canonical) {
    const riskLevel = input.canonical.risk_level;
    const text = input.whatChanged.toLowerCase() + " " + input.whyItMatters.toLowerCase();
    if (riskLevel === "high" && text.includes("low risk")) {
      issues.push({
        severity: "blocking",
        field: "consistency",
        message: "Summary mentions 'low risk' but risk level is high",
      });
    }
    if (riskLevel === "low" && text.includes("high risk")) {
      issues.push({
        severity: "warning",
        field: "consistency",
        message: "Summary mentions 'high risk' but risk level is low",
      });
    }
  }

  // ── Resolve status ─────────────────────────────────────────

  const hasBlocking = issues.some((i) => i.severity === "blocking");
  const hasWarning = issues.some((i) => i.severity === "warning");

  let status: AuditStatus;
  if (hasBlocking) {
    status = "fail";
  } else if (hasWarning) {
    status = "warn";
  } else {
    status = "pass";
  }

  return { status, issues };
}
