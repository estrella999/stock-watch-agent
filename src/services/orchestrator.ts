import type { StockPagePayload, AgentRun, ResearchBrief, StockCanonical, RiskProtocol } from "@/types";
import { fetchStockQuote, fetchResearchSummary } from "./stockService";
import { fetchNews, deduplicateNews, rankNewsByImportance } from "./newsService";
import { fetchRiskProfile } from "./riskService";
import { fetchPrioritizedNews } from "./riskProtocolService";
import { assembleCanonical } from "./canonicalService";
import { computeEventState } from "./eventMonitoring";
import { buildProtocol } from "./protocolAssignment";
import { detectChanges } from "./whatChangedService";
import { detectSignals } from "./signalDetectionService";
import { deriveFacts, validateConsistency, filterExpiredSignals } from "./derivedFacts";
import { validateAndSanitizeProse, sanitizeBriefEvidence, type ClaimContext } from "./claimValidation";
import { enforceWordingPolicy } from "@/lib/wordingPolicy";
import { EVALUATION_DATE } from "@/lib/marketTime";
import { mockUpcomingEvents, mockSparklines } from "@/data/mock";
import { mockResearchBriefs } from "@/data/mockResearchBriefs";

type AgentProgressCallback = (agents: AgentRun[]) => void;

function makeAgent(
  name: AgentRun["agent"],
  status: AgentRun["status"] = "idle",
  meta?: Partial<AgentRun>
): AgentRun {
  return { agent: name, status, ...meta };
}

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Orchestrates all data assembly for the stock detail page.
 *
 * Data flow:
 *   canonical → eventState → protocol + signals (from shared model)
 *   canonical → derivedFacts → claim validation → payload
 */
export async function orchestrateStockPage(
  ticker: string,
  onProgress?: AgentProgressCallback
): Promise<StockPagePayload | null> {
  const agents: AgentRun[] = [
    makeAgent("orchestrator", "running", {
      input: `Ticker: ${ticker}`,
      output: "Dispatching Financial, News, Quant agents",
      handoff_condition: "Ticker validated → dispatch parallel agents",
      fallback_behavior: "If ticker not found, abort pipeline and return error to user",
    }),
    makeAgent("financial", "idle", {
      input: "Ticker symbol",
      output: "Quote data, company profile, AI research summary",
      handoff_condition: "Quote + research available → hand off to Quant Agent",
      fallback_behavior: "If quote API unavailable, use last cached price with staleness warning",
    }),
    makeAgent("news", "idle", {
      input: "Ticker symbol, 7-day lookback window",
      output: "Deduplicated, ranked, sentiment-tagged news items",
      handoff_condition: "≥1 news item processed → hand off to Quant Agent",
      fallback_behavior: "If news API returns 0 results, flag as 'No news data — risk assessment based on price/vol only'",
    }),
    makeAgent("quant", "idle", {
      input: "Quote, news, historical price data",
      output: "Risk score, risk profile, trend analysis, vol metrics",
      handoff_condition: "Risk score computed → hand off to Risk Engine",
      fallback_behavior: "If price history incomplete, compute risk from available window with reduced confidence",
    }),
    makeAgent("risk_engine", "idle", {
      input: "Risk profile, time signals, investor context",
      output: "Protocol assignment, time-sensitive signals, what-changed log",
      handoff_condition: "Protocol assigned → hand off to Alert Evaluator",
      fallback_behavior: "If investor context unavailable, apply default moderate sensitivity",
    }),
    makeAgent("alert_evaluator", "idle", {
      input: "Risk protocol, alert rules, portfolio state",
      output: "Triggered alerts, urgency scores, escalation flags",
      handoff_condition: "All alerts evaluated → return to Orchestrator",
      fallback_behavior: "If alert rules not configured, skip evaluation and note 'No alert rules active'",
    }),
  ];

  const update = (
    name: AgentRun["agent"],
    status: AgentRun["status"],
    error?: string,
    outputOverride?: string
  ) => {
    const a = agents.find((a) => a.agent === name)!;
    a.status = status;
    if (status === "running") a.started_at = new Date().toISOString();
    if (status === "success" || status === "error")
      a.finished_at = new Date().toISOString();
    if (error) a.error_message = error;
    if (outputOverride) a.output = outputOverride;
    onProgress?.([...agents.map((a) => ({ ...a }))]);
  };

  // Step 1: Orchestrator validates ticker
  onProgress?.([...agents.map((a) => ({ ...a }))]);
  await wait(400);

  // Step 2: Financial Agent + News Agent start in parallel
  update("financial", "running");
  await wait(200);
  update("news", "running");

  const [quote, rawNews, research] = await Promise.all([
    fetchStockQuote(ticker),
    fetchNews(ticker),
    fetchResearchSummary(ticker),
  ]);

  if (!quote) {
    update("financial", "error", "Ticker not found");
    update("orchestrator", "error", `Ticker ${ticker} not found`);
    return null;
  }

  update("financial", "success", undefined,
    `Quote: $${quote.current_price} | Research summary generated (confidence: ${research?.confidence ?? "n/a"})`);
  await wait(300);

  const deduped = deduplicateNews(rawNews);
  const rankedNews = rankNewsByImportance(deduped);
  update("news", "success", undefined,
    `${rankedNews.length} items after dedup | ${rankedNews.filter(n => n.importance === "high").length} high-importance`);
  await wait(200);

  // Step 3: Quant Agent — risk profile (with computed score)
  update("quant", "running");
  const [risk, prioritizedNews] = await Promise.all([
    fetchRiskProfile(ticker),
    fetchPrioritizedNews(ticker),
  ]);
  if (!risk) {
    update("quant", "error", "Risk computation failed");
    update("orchestrator", "error", "Incomplete data");
    return null;
  }
  update("quant", "success", undefined,
    `Risk score: ${risk.risk_score} (${risk.risk_level}) | 7D trend: ${risk.risk_trend_7d}`);
  await wait(150);

  // Step 4: Risk Engine — assemble canonical, compute unified event state
  update("risk_engine", "running");

  const today = EVALUATION_DATE;
  const events = mockUpcomingEvents[ticker.toUpperCase()] ?? [];

  const canonical = assembleCanonical(
    quote, risk, rankedNews, events, null, null
  );

  // Unified event monitoring state — single model for protocol + signals
  const eventState = computeEventState(canonical, today);

  // Build protocol from event state (not independently)
  const protocol = buildProtocol(canonical, eventState);

  // Previous score from sparkline (7 days ago approximation)
  const sparkline = mockSparklines[ticker.toUpperCase()] ?? [];
  const previousScore = sparkline.length > 0 ? sparkline[0] : null;

  // Generate what-changed (rule-based)
  const whatChanged = detectChanges(canonical, previousScore, today);

  // Generate signals from unified event state (not independently)
  const timeSignals = detectSignals(canonical, eventState, today);

  update("risk_engine", "success", undefined,
    `Protocol: ${protocol.label} | ${timeSignals.length} signal(s) | Event: ${eventState.has_upcoming_event ? eventState.event_label : "none"}`);
  await wait(150);

  // Step 5: Alert Evaluator — also requests research brief (LLM via server API)
  update("alert_evaluator", "running");

  const briefResult = await requestResearchBrief(canonical, protocol, previousScore);
  let researchBrief = briefResult.brief;
  let briefSource = briefResult.source;
  if (!researchBrief) {
    researchBrief = mockResearchBriefs[ticker.toUpperCase()] ?? null;
    if (researchBrief) briefSource = "mock";
  }

  update("alert_evaluator", "success", undefined,
    `Research brief: ${briefSource} | Escalation: ${protocol.protocol === "elevated" ? "Human review recommended" : "None"}`);
  await wait(100);

  // Step 6: Derive facts, validate consistency, sanitize claims
  const facts = deriveFacts(canonical, previousScore, protocol, timeSignals, today, eventState);
  const validSignals = filterExpiredSignals(timeSignals, today);

  // Enforce wording policy + claim validation on all brief prose
  if (researchBrief) {
    const wc = { eventState };
    const claimCtx: ClaimContext = { facts, canonical };

    // Step A: Enforce wording policy (execution language + event-state consistency)
    let thesis = enforceWordingPolicy(researchBrief.thesis, wc);
    let changedSummary = enforceWordingPolicy(researchBrief.what_changed_summary, wc);
    const checkSummary = researchBrief.check_summary
      ? enforceWordingPolicy(researchBrief.check_summary, wc)
      : undefined;

    // Step B: Claim validation (conflicting numbers/dates)
    if (briefSource === "mock") {
      const { text: fixedThesis, violations: thesisV } =
        validateAndSanitizeProse(thesis, claimCtx);
      const { text: fixedChanged, violations: changedV } =
        validateAndSanitizeProse(changedSummary, claimCtx);
      if (thesisV.length > 0 || changedV.length > 0) {
        console.warn(`[Orchestrator] Mock brief fixes for ${ticker}:`,
          [...thesisV, ...changedV]);
      }
      thesis = fixedThesis;
      changedSummary = fixedChanged;
    }

    researchBrief = {
      ...researchBrief,
      thesis,
      what_changed_summary: changedSummary,
      check_summary: checkSummary,
    };

    // Step C: Sanitize evidence lines — degrade unsupported hard claims
    researchBrief = sanitizeBriefEvidence(researchBrief, claimCtx);
  }

  // Cross-module consistency validation
  const consistencyErrors = validateConsistency(facts, whatChanged, validSignals, researchBrief, today, eventState);
  const blockingErrors = consistencyErrors.filter((e) => e.severity === "blocking");
  if (blockingErrors.length > 0) {
    console.warn("[Orchestrator] Consistency errors:", blockingErrors);
  }

  // Step 7: Orchestrator completes
  const checkStatus = consistencyErrors.length === 0
    ? "All checks passed"
    : `${blockingErrors.length} blocking, ${consistencyErrors.length - blockingErrors.length} warning`;
  update("orchestrator", "success", undefined,
    `Pipeline complete for ${ticker} | ${checkStatus}`);

  return {
    quote,
    news: rankedNews,
    risk,
    research: research!,
    agents: [...agents.map((a) => ({ ...a }))],
    risk_protocol: protocol,
    what_changed_7d: whatChanged,
    time_sensitive_signals: validSignals,
    prioritized_news: prioritizedNews,
    canonical,
    research_brief: researchBrief,
    research_brief_source: (researchBrief ? briefSource : "unavailable") as StockPagePayload["research_brief_source"],
    derived_facts: facts,
    event_monitoring: eventState,
  };
}

// ── Server-side brief generation via API route ───────────────

async function requestResearchBrief(
  canonical: StockCanonical,
  protocol: RiskProtocol,
  previousScore: number | null
): Promise<{ brief: ResearchBrief | null; source: string }> {
  try {
    const input = {
      ticker: canonical.ticker,
      company_name: canonical.company_name,
      sector: canonical.sector,
      current_price: canonical.current_price,
      perf_1d: canonical.perf_1d,
      perf_5d: canonical.perf_5d,
      perf_1m: canonical.perf_1m,
      perf_1y: canonical.perf_1y,
      risk_score: canonical.risk_score,
      risk_level: canonical.risk_level,
      risk_trend_7d: canonical.risk_trend_7d,
      risk_trend_30d: canonical.risk_trend_30d,
      risk_score_delta_7d: previousScore !== null ? canonical.risk_score - previousScore : 0,
      volatility_1y: canonical.volatility_1y,
      max_drawdown_1y: canonical.max_drawdown_1y,
      short_term_vol_shift: canonical.short_term_vol_shift,
      abnormal_move_flag: canonical.abnormal_move_flag,
      protocol: protocol.protocol,
      protocol_trigger: protocol.why_triggered_now,
      news: canonical.news.map((n) => ({
        title: n.title,
        sentiment: n.sentiment,
        importance: n.importance,
        published_at: n.published_at,
      })),
      upcoming_events: canonical.upcoming_events,
    };

    const res = await fetch("/api/research-brief", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });

    if (!res.ok) {
      console.warn(`[Orchestrator] Brief API returned ${res.status}`);
      return { brief: null, source: "failed" };
    }

    const result = await res.json();
    if (result.errors?.length > 0) {
      console.warn("[Orchestrator] Brief generation issues:", result.errors);
    }
    return { brief: result.brief ?? null, source: result.source ?? "failed" };
  } catch (error) {
    console.warn("[Orchestrator] Brief API call failed:", error);
    return { brief: null, source: "failed" };
  }
}
