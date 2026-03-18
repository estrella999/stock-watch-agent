/**
 * Stock-detail audit pipeline — two-layer validation.
 *
 * Layer 1: RENDERED PAYLOAD AUDIT (blocking)
 *   Validates the final payload after all sanitization, claim fixes,
 *   wording policy enforcement, and evidence degradation have run.
 *   If this passes, the UI is safe to render.
 *
 * Layer 2: SOURCE HYGIENE AUDIT (warning-only)
 *   Inspects raw mock/brief content before sanitization.
 *   Useful for content quality tracking, but does not fail the system.
 *
 * Usage: npx tsx src/audit/stockDetailAudit.ts
 * Exit code 0 = rendered payload passes for all tickers.
 * Exit code 1 = at least one ticker has blocking rendered-payload issues.
 */

import { mockQuotes, mockRiskProfiles, mockUpcomingEvents, mockSparklines, mockResearch, mockNews, mockPortfolioHoldings } from "@/data/mock";
import { mockResearchBriefs } from "@/data/mockResearchBriefs";
import { computeRiskScore, scoreToRiskLevel } from "@/lib/riskScoring";
import {
  getComputedRiskProfile,
  computePortfolioOverview,
  computeStressOverview,
} from "@/services/overviewService";
import { EVALUATION_DATE, isDeadlinePassed } from "@/lib/marketTime";
import { assembleCanonical } from "@/services/canonicalService";
import { computeEventState } from "@/services/eventMonitoring";
import { buildProtocol } from "@/services/protocolAssignment";
import { detectChanges } from "@/services/whatChangedService";
import { detectSignals } from "@/services/signalDetectionService";
import { deriveFacts, validateConsistency, filterExpiredSignals } from "@/services/derivedFacts";
import { validateAndSanitizeProse, sanitizeBriefEvidence, type ClaimContext } from "@/services/claimValidation";
import { enforceWordingPolicy, checkForBlockedTerms } from "@/lib/wordingPolicy";
import { deduplicateNews, rankNewsByImportance } from "@/services/newsService";
import type { ResearchBrief, EventMonitoringState, StockDerivedFacts, StockCanonical } from "@/types";

// ── Types ────────────────────────────────────────────────────

type Severity = "blocking" | "warning" | "info";
type IssueCategory = "timing" | "claim" | "wording" | "consistency" | "structural";

interface AuditIssue {
  severity: Severity;
  category: IssueCategory;
  module: string;
  field: string;
  message: string;
  actual?: string;
}

interface TickerAuditReport {
  ticker: string;
  rendered: { pass: boolean; issues: AuditIssue[] };
  sourceHygiene: { issues: AuditIssue[] };
}

interface AuditSummary {
  evaluationDate: string;
  totalTickers: number;
  renderedPassCount: number;
  renderedFailCount: number;
  renderedBlockingTotal: number;
  sourceHygieneWarningTotal: number;
  byCategory: Record<IssueCategory, { rendered: number; source: number }>;
  byModule: Record<string, { rendered: number; source: number }>;
  tickers: TickerAuditReport[];
  overview: OverviewAuditReport;
}

// ── Auto-fix vs degrade policy ───────────────────────────────
//
// Auto-fix (replace with correct derived value):
//   - "score N" references in thesis / what_changed_summary
//   - "from X to Y" delta references in thesis / what_changed_summary
//
// Degrade to generic wording:
//   - Unsupported percentages/amounts/multiples in thesis / what_changed_summary
//   - Evidence lines with any unsupported hard claim → entire line degraded
//
// Wording policy enforcement:
//   - All text surfaces → execution language replaced with monitoring language
//   - Event-state-sensitive phrases validated against EventMonitoringState

// ── Discover tickers ─────────────────────────────────────────

function discoverTickers(): string[] {
  return Object.keys(mockQuotes);
}

// ── Build the full rendered payload for a ticker ─────────────

function buildRenderedPayload(ticker: string) {
  const today = EVALUATION_DATE;
  const quote = mockQuotes[ticker];
  const riskProfile = mockRiskProfiles[ticker];
  if (!quote || !riskProfile) return null;

  const risk_score = computeRiskScore(riskProfile);
  const risk_level = scoreToRiskLevel(risk_score);
  const risk = { ...riskProfile, risk_score, risk_level };

  const news = rankNewsByImportance(deduplicateNews(mockNews[ticker] ?? []));
  const events = mockUpcomingEvents[ticker] ?? [];
  const sparkline = mockSparklines[ticker] ?? [];
  const previousScore = sparkline.length > 0 ? sparkline[0] : null;

  const canonical = assembleCanonical(quote, risk, news, events, null, null);
  const eventState = computeEventState(canonical, today);
  const protocol = buildProtocol(canonical, eventState);
  const whatChanged = detectChanges(canonical, previousScore, today);
  const rawSignals = detectSignals(canonical, eventState, today);
  const signals = filterExpiredSignals(rawSignals, today);
  const facts = deriveFacts(canonical, previousScore, protocol, signals, today, eventState);

  // Apply the same sanitization the orchestrator applies
  let brief: ResearchBrief | null = mockResearchBriefs[ticker] ?? null;
  const claimCtx: ClaimContext = { facts, canonical };
  const wc = { eventState };

  if (brief) {
    // Wording policy
    let thesis = enforceWordingPolicy(brief.thesis, wc);
    let changedSummary = enforceWordingPolicy(brief.what_changed_summary, wc);
    const checkSummary = brief.check_summary ? enforceWordingPolicy(brief.check_summary, wc) : undefined;

    // Claim validation (auto-fix scores/deltas, degrade unsupported numbers)
    const { text: fixedThesis } = validateAndSanitizeProse(thesis, claimCtx);
    const { text: fixedChanged } = validateAndSanitizeProse(changedSummary, claimCtx);

    brief = { ...brief, thesis: fixedThesis, what_changed_summary: fixedChanged, check_summary: checkSummary };

    // Evidence sanitization
    brief = sanitizeBriefEvidence(brief, claimCtx);
  }

  return { canonical, eventState, protocol, whatChanged, signals, facts, brief, claimCtx };
}

// ── Layer 1: Rendered payload audit ──────────────────────────

function auditRenderedPayload(
  ticker: string,
  data: NonNullable<ReturnType<typeof buildRenderedPayload>>
): AuditIssue[] {
  const issues: AuditIssue[] = [];
  const { eventState, protocol, whatChanged, signals, facts, brief } = data;
  const today = EVALUATION_DATE;

  // 1. Score consistency in rendered What Changed
  const scoreChange = whatChanged.changes.find((c) => c.type === "risk_score");
  if (scoreChange && facts.previous_score_7d !== null) {
    const m = scoreChange.description.match(/([+-]?\d+) to (\d+)/);
    if (m) {
      if (parseInt(m[1]) !== facts.score_delta_7d)
        issues.push({ severity: "blocking", category: "consistency", module: "What Changed", field: "score_delta", message: `Rendered delta ${m[1]} != derived ${facts.score_delta_7d}` });
      if (parseInt(m[2]) !== facts.current_score)
        issues.push({ severity: "blocking", category: "consistency", module: "What Changed", field: "current_score", message: `Rendered score ${m[2]} != derived ${facts.current_score}` });
    }
  }

  // 2. No expired signal deadlines in rendered output
  for (const signal of signals) {
    if (isDeadlinePassed(signal.deadline, today))
      issues.push({ severity: "blocking", category: "timing", module: "Signals", field: signal.label, message: `Rendered signal has expired deadline: ${signal.deadline}` });
  }

  // 3. No "before_close" without market session support
  if (!eventState.market_session_sensitive) {
    for (const signal of signals) {
      if (signal.signal_type === "before_close")
        issues.push({ severity: "blocking", category: "timing", module: "Signals", field: "before_close", message: "Rendered pre-close signal without session support" });
    }
  }

  // 4. Protocol vs event state alignment
  if (protocol.protocol === "event_driven" && !eventState.event_within_watch_window)
    issues.push({ severity: "blocking", category: "consistency", module: "Protocol", field: "event_driven", message: "Event-driven protocol but no event in watch window" });

  // 5. Blocked terms in ALL rendered narrative surfaces
  const renderedSurfaces = collectRenderedSurfaces(protocol, signals, brief);
  for (const s of renderedSurfaces) {
    const blocked = checkForBlockedTerms(s.text);
    for (const term of blocked)
      issues.push({ severity: "blocking", category: "wording", module: s.module, field: s.field, message: `Blocked term in rendered output: "${term}"` });
  }

  // 6. Rendered brief should not contain unsupported hard claims
  //    (after sanitization, evidence lines should be degraded)
  if (brief) {
    for (const risk of brief.risks) {
      for (const line of risk.evidence) {
        if (hasRawNumericClaims(line)) {
          // Check if these survived sanitization (they shouldn't)
          const claims = extractNumericTokens(line);
          const known = buildKnownFactsSet(data.claimCtx);
          const unsupported = claims.filter((c) => !known.has(c));
          if (unsupported.length > 0)
            issues.push({ severity: "blocking", category: "claim", module: "Brief", field: "rendered evidence", message: `Unsupported claim survived sanitization: ${unsupported.join(", ")}`, actual: line.slice(0, 60) });
        }
      }
    }
    for (const cat of brief.catalysts) {
      for (const line of cat.evidence) {
        if (hasRawNumericClaims(line)) {
          const claims = extractNumericTokens(line);
          const known = buildKnownFactsSet(data.claimCtx);
          const unsupported = claims.filter((c) => !known.has(c));
          if (unsupported.length > 0)
            issues.push({ severity: "blocking", category: "claim", module: "Brief", field: "rendered evidence", message: `Unsupported claim survived sanitization: ${unsupported.join(", ")}`, actual: line.slice(0, 60) });
        }
      }
    }
  }

  // 7. Rendered Research Summary score references
  const researchSummary = mockResearch[ticker];
  if (researchSummary) {
    const summaryScores = researchSummary.risk_signals_summary.match(/score\s+(?:of\s+)?(\d+)/gi);
    if (summaryScores) {
      for (const ref of summaryScores) {
        const num = parseInt(ref.match(/(\d+)/)![1]);
        if (num !== facts.current_score && num !== facts.previous_score_7d)
          issues.push({ severity: "warning", category: "claim", module: "Research Summary", field: "risk_signals_summary", message: `Score ${num} != derived ${facts.current_score}` });
      }
    }
  }

  return issues;
}

// ── Layer 2: Source hygiene audit ─────────────────────────────

function auditSourceHygiene(
  ticker: string,
  data: NonNullable<ReturnType<typeof buildRenderedPayload>>
): AuditIssue[] {
  const issues: AuditIssue[] = [];
  const rawBrief = mockResearchBriefs[ticker];
  if (!rawBrief) return issues;

  const claimCtx = data.claimCtx;
  const known = buildKnownFactsSet(claimCtx);

  // Check raw thesis for unsupported claims
  const { violations: thesisV } = validateAndSanitizeProse(rawBrief.thesis, claimCtx);
  for (const v of thesisV)
    issues.push({ severity: "info", category: "claim", module: "Brief (raw)", field: "thesis", message: `Raw claim: ${v.claim}` });

  // Check raw what_changed
  const { violations: changedV } = validateAndSanitizeProse(rawBrief.what_changed_summary, claimCtx);
  for (const v of changedV)
    issues.push({ severity: "info", category: "claim", module: "Brief (raw)", field: "what_changed", message: `Raw claim: ${v.claim}` });

  // Check raw evidence lines
  for (const r of rawBrief.risks) {
    for (const line of r.evidence) {
      const claims = extractNumericTokens(line);
      const unsupported = claims.filter((c) => !known.has(c));
      if (unsupported.length > 0)
        issues.push({ severity: "info", category: "claim", module: "Brief (raw)", field: "evidence", message: `Unsupported raw claims: ${unsupported.join(", ")}`, actual: line.slice(0, 60) });
    }
  }
  for (const c of rawBrief.catalysts) {
    for (const line of c.evidence) {
      const claims = extractNumericTokens(line);
      const unsupported = claims.filter((c) => !known.has(c));
      if (unsupported.length > 0)
        issues.push({ severity: "info", category: "claim", module: "Brief (raw)", field: "evidence", message: `Unsupported raw claims: ${unsupported.join(", ")}`, actual: line.slice(0, 60) });
    }
  }

  // Check raw wording
  const wc = { eventState: data.eventState };
  const rawSurfaces = [
    { field: "thesis", text: rawBrief.thesis },
    { field: "what_changed", text: rawBrief.what_changed_summary },
  ];
  if (rawBrief.check_summary) rawSurfaces.push({ field: "check_summary", text: rawBrief.check_summary });

  for (const s of rawSurfaces) {
    const sanitized = enforceWordingPolicy(s.text, wc);
    if (sanitized !== s.text)
      issues.push({ severity: "info", category: "wording", module: "Brief (raw)", field: s.field, message: "Wording policy would modify", actual: s.text.slice(0, 80) });
  }

  // Research Summary raw score references
  const researchSummary = mockResearch[ticker];
  if (researchSummary) {
    const scores = researchSummary.risk_signals_summary.match(/score\s+(?:of\s+)?(\d+)/gi);
    if (scores) {
      for (const ref of scores) {
        const num = parseInt(ref.match(/(\d+)/)![1]);
        if (num !== data.facts.current_score)
          issues.push({ severity: "info", category: "claim", module: "Research Summary (raw)", field: "score", message: `Raw score ${num} != computed ${data.facts.current_score}` });
      }
    }
  }

  return issues;
}

// ── Helpers ──────────────────────────────────────────────────

function collectRenderedSurfaces(
  protocol: ReturnType<typeof buildProtocol>,
  signals: ReturnType<typeof filterExpiredSignals>,
  brief: ResearchBrief | null
): Array<{ module: string; field: string; text: string }> {
  const surfaces: Array<{ module: string; field: string; text: string }> = [];
  surfaces.push({ module: "Protocol", field: "why_triggered_now", text: protocol.why_triggered_now });
  surfaces.push({ module: "Protocol", field: "suggested_action", text: protocol.suggested_action });
  surfaces.push({ module: "Protocol", field: "next_review", text: protocol.next_review });
  for (const s of signals) {
    surfaces.push({ module: "Signals", field: `${s.label}.description`, text: s.description });
    surfaces.push({ module: "Signals", field: `${s.label}.why_now`, text: s.why_now });
  }
  if (brief) {
    surfaces.push({ module: "Brief", field: "thesis", text: brief.thesis });
    surfaces.push({ module: "Brief", field: "what_changed", text: brief.what_changed_summary });
    if (brief.check_summary) surfaces.push({ module: "Brief", field: "check_summary", text: brief.check_summary });
    for (const r of brief.risks) {
      surfaces.push({ module: "Brief", field: "risk statement", text: r.statement });
      for (const e of r.evidence) surfaces.push({ module: "Brief", field: "evidence", text: e });
    }
    for (const c of brief.catalysts) {
      surfaces.push({ module: "Brief", field: "catalyst statement", text: c.statement });
      for (const e of c.evidence) surfaces.push({ module: "Brief", field: "evidence", text: e });
    }
  }
  return surfaces;
}

function hasRawNumericClaims(text: string): boolean {
  return /\d/.test(text) && /[%$x]/i.test(text);
}

function extractNumericTokens(text: string): string[] {
  const tokens: string[] = [];
  let m;
  const pct = /[±+-]?[\d.]+(?:-[\d.]+)?%/g;
  while ((m = pct.exec(text)) !== null) tokens.push(m[0].replace(/[±+-]/g, "").replace("%", ""));
  const dollar = /\$[\d.]+[BMK]?/g;
  while ((m = dollar.exec(text)) !== null) tokens.push(m[0]);
  const mult = /(\d+)x\s+(?:forward|trailing|earnings|revenue)/gi;
  while ((m = mult.exec(text)) !== null) tokens.push(m[1]);
  const qoq = /(\d+(?:\.\d+)?%)\s*(?:QoQ|YoY|MoM)/gi;
  while ((m = qoq.exec(text)) !== null) tokens.push(m[1].replace("%", ""));
  return tokens;
}

function buildKnownFactsSet(ctx: ClaimContext): Set<string> {
  const known = new Set<string>();
  const c = ctx.canonical;
  const f = ctx.facts;
  known.add(String(f.current_score));
  if (f.previous_score_7d !== null) known.add(String(f.previous_score_7d));
  for (const p of [c.perf_1d, c.perf_5d, c.perf_1m, c.perf_1y]) {
    known.add(p.toFixed(2));
    known.add(Math.abs(p).toFixed(2));
  }
  known.add((c.volatility_1y * 100).toFixed(0));
  known.add(Math.abs(c.max_drawdown_1y).toFixed(1));
  known.add((c.short_term_vol_shift * 100).toFixed(0));
  known.add(String(c.negative_news_count_7d));
  known.add(String(c.high_importance_bearish_news_count_7d));
  known.add(c.current_price.toFixed(2));
  for (const event of c.upcoming_events) known.add(event.date);
  for (const news of c.news) {
    const dollars = news.title.match(/\$[\d.]+[BMK]?/g);
    if (dollars) dollars.forEach((d) => known.add(d));
  }
  return known;
}

// ── Overview route audit ──────────────────────────────────────

interface OverviewAuditReport {
  pass: boolean;
  issues: AuditIssue[];
}

function auditOverviewRoutes(): OverviewAuditReport {
  const issues: AuditIssue[] = [];
  const tickers = Object.keys(mockQuotes);

  // 1. Verify all tickers have computed scores via overview service
  for (const ticker of tickers) {
    const computed = getComputedRiskProfile(ticker);
    const mock = mockRiskProfiles[ticker];
    if (!computed || !mock) continue;

    // The overview service score must match what stock-detail computes
    const expectedScore = computeRiskScore(mock);
    if (computed.risk_score !== expectedScore) {
      issues.push({ severity: "blocking", category: "consistency", module: "Overview", field: `${ticker}.risk_score`, message: `Overview score ${computed.risk_score} != computed ${expectedScore}` });
    }
  }

  // 2. Portfolio summary uses computed scores
  const portfolioSummary = computePortfolioOverview(mockPortfolioHoldings);
  let manualAvg = 0;
  for (const h of mockPortfolioHoldings) {
    const r = getComputedRiskProfile(h.ticker);
    if (r) manualAvg += r.risk_score;
  }
  manualAvg = Math.round(manualAvg / mockPortfolioHoldings.length);
  if (portfolioSummary.average_risk_score !== manualAvg) {
    issues.push({ severity: "blocking", category: "consistency", module: "Portfolio Summary", field: "avg_risk_score", message: `Summary avg ${portfolioSummary.average_risk_score} != manual ${manualAvg}` });
  }

  // 3. Stress items use computed scores (not stale mock scores)
  const stressItems = computeStressOverview(mockPortfolioHoldings);
  for (const item of stressItems) {
    const computed = getComputedRiskProfile(item.ticker);
    if (!computed) continue;

    // Check that urgency text references the correct score
    if (item.why_now.includes(`score ${computed.risk_score}`)) {
      // Good — score matches
    } else if (item.why_now.match(/score \d+/)) {
      const scoreMatch = item.why_now.match(/score (\d+)/);
      if (scoreMatch && parseInt(scoreMatch[1]) !== computed.risk_score) {
        issues.push({ severity: "blocking", category: "consistency", module: "Stress Panel", field: `${item.ticker}.why_now`, message: `Why-now score ${scoreMatch[1]} != computed ${computed.risk_score}` });
      }
    }

    // Check that urgency reasons don't include "weekend_exposure" unless near weekend
    if (item.reasons.includes("weekend_exposure")) {
      const evalDay = EVALUATION_DATE.getUTCDay();
      if (evalDay !== 4 && evalDay !== 5) {
        issues.push({ severity: "blocking", category: "timing", module: "Stress Panel", field: `${item.ticker}.reasons`, message: "Weekend exposure reason active but evaluation date is not Thu/Fri" });
      }
    }
  }

  return {
    pass: issues.filter((i) => i.severity === "blocking").length === 0,
    issues,
  };
}

// ── Audit runner ─────────────────────────────────────────────

function auditTicker(ticker: string): TickerAuditReport {
  const data = buildRenderedPayload(ticker);
  if (!data) {
    return {
      ticker,
      rendered: { pass: false, issues: [{ severity: "blocking", category: "structural", module: "Data", field: "missing", message: `No data for ${ticker}` }] },
      sourceHygiene: { issues: [] },
    };
  }

  const renderedIssues = auditRenderedPayload(ticker, data);
  const sourceIssues = auditSourceHygiene(ticker, data);

  return {
    ticker,
    rendered: { pass: renderedIssues.filter((i) => i.severity === "blocking").length === 0, issues: renderedIssues },
    sourceHygiene: { issues: sourceIssues },
  };
}

function runAudit(): AuditSummary {
  const tickers = discoverTickers();
  const reports = tickers.map(auditTicker);
  const overview = auditOverviewRoutes();

  const byCategory: Record<IssueCategory, { rendered: number; source: number }> = {
    timing: { rendered: 0, source: 0 },
    claim: { rendered: 0, source: 0 },
    wording: { rendered: 0, source: 0 },
    consistency: { rendered: 0, source: 0 },
    structural: { rendered: 0, source: 0 },
  };
  const byModule: Record<string, { rendered: number; source: number }> = {};

  for (const r of reports) {
    for (const i of r.rendered.issues) {
      byCategory[i.category].rendered++;
      byModule[i.module] = byModule[i.module] ?? { rendered: 0, source: 0 };
      byModule[i.module].rendered++;
    }
    for (const i of r.sourceHygiene.issues) {
      byCategory[i.category].source++;
      byModule[i.module] = byModule[i.module] ?? { rendered: 0, source: 0 };
      byModule[i.module].source++;
    }
  }

  return {
    evaluationDate: EVALUATION_DATE.toISOString(),
    totalTickers: tickers.length,
    renderedPassCount: reports.filter((r) => r.rendered.pass).length,
    renderedFailCount: reports.filter((r) => !r.rendered.pass).length,
    renderedBlockingTotal: reports.reduce((s, r) => s + r.rendered.issues.filter((i) => i.severity === "blocking").length, 0)
      + overview.issues.filter((i) => i.severity === "blocking").length,
    sourceHygieneWarningTotal: reports.reduce((s, r) => s + r.sourceHygiene.issues.length, 0),
    byCategory,
    byModule,
    tickers: reports,
    overview,
  };
}

// ── CLI output ───────────────────────────────────────────────

function printAudit(summary: AuditSummary) {
  console.log("\n" + "=".repeat(70));
  console.log("STOCK-DETAIL AUDIT REPORT");
  console.log("=".repeat(70));
  console.log(`Evaluation Date: ${summary.evaluationDate}`);
  console.log("");

  // Layer 1
  console.log("── LAYER 1: RENDERED PAYLOAD (blocking) ──");
  console.log(`Tickers: ${summary.totalTickers} | Pass: ${summary.renderedPassCount} | Fail: ${summary.renderedFailCount}`);
  console.log(`Blocking issues: ${summary.renderedBlockingTotal}`);

  // Layer 2
  console.log("");
  console.log("── LAYER 2: SOURCE HYGIENE (info-only) ──");
  console.log(`Source issues: ${summary.sourceHygieneWarningTotal}`);

  console.log("");
  console.log("── By category ──");
  for (const [cat, counts] of Object.entries(summary.byCategory)) {
    if (counts.rendered + counts.source > 0)
      console.log(`  ${cat}: ${counts.rendered} rendered, ${counts.source} source`);
  }

  console.log("");
  console.log("── By module ──");
  for (const [mod, counts] of Object.entries(summary.byModule).sort((a, b) => (b[1].rendered + b[1].source) - (a[1].rendered + a[1].source))) {
    console.log(`  ${mod}: ${counts.rendered} rendered, ${counts.source} source`);
  }

  for (const report of summary.tickers) {
    console.log("\n" + "-".repeat(50));
    const rBlocking = report.rendered.issues.filter((i) => i.severity === "blocking").length;
    const rWarning = report.rendered.issues.filter((i) => i.severity === "warning").length;
    console.log(`${report.ticker}: RENDERED ${report.rendered.pass ? "PASS" : "FAIL"} (${rBlocking}B / ${rWarning}W) | SOURCE ${report.sourceHygiene.issues.length} issues`);

    // Rendered issues
    if (report.rendered.issues.length > 0) {
      console.log("  Rendered:");
      for (const sev of ["blocking", "warning"] as const) {
        const items = report.rendered.issues.filter((i) => i.severity === sev);
        if (items.length === 0) continue;
        for (const i of items) {
          console.log(`    [${sev.toUpperCase()}] ${i.category} | ${i.module}.${i.field}: ${i.message}`);
          if (i.actual) console.log(`      → ${i.actual}`);
        }
      }
    }

    // Source hygiene (compact)
    if (report.sourceHygiene.issues.length > 0) {
      console.log(`  Source hygiene: ${report.sourceHygiene.issues.length} raw content issues (info-only)`);
    }
  }

  // Overview routes
  console.log("\n" + "-".repeat(50));
  const ovBlocking = summary.overview.issues.filter((i) => i.severity === "blocking").length;
  console.log(`OVERVIEW ROUTES: ${summary.overview.pass ? "PASS" : "FAIL"} (${ovBlocking}B / ${summary.overview.issues.length - ovBlocking}W)`);
  if (summary.overview.issues.length > 0) {
    for (const i of summary.overview.issues) {
      console.log(`  [${i.severity.toUpperCase()}] ${i.category} | ${i.module}.${i.field}: ${i.message}`);
    }
  }

  console.log("\n" + "=".repeat(70));
  if (summary.renderedBlockingTotal > 0) {
    console.log(`RESULT: FAIL — ${summary.renderedBlockingTotal} rendered blocking issue(s).`);
    console.log("=".repeat(70) + "\n");
    process.exit(1);
  } else {
    console.log(`RESULT: PASS — all rendered payloads are clean. ${summary.sourceHygieneWarningTotal} source hygiene notes.`);
    console.log("=".repeat(70) + "\n");
    process.exit(0);
  }
}

const summary = runAudit();
printAudit(summary);
