/**
 * Research Brief generator — server-only module.
 *
 * This file is imported ONLY by the API route handler (src/app/api/research-brief/route.ts).
 * It must NOT be imported from any client-side code or the orchestrator.
 * The Anthropic SDK and API key never leave the server.
 */
import Anthropic from "@anthropic-ai/sdk";
import type { ResearchBrief, ConfidenceLevel } from "@/types";

// ── Input schema (what the API route sends us) ──────────────

export interface BriefGenerationInput {
  ticker: string;
  company_name: string;
  sector: string;
  current_price: number;
  perf_1d: number;
  perf_5d: number;
  perf_1m: number;
  perf_1y: number;
  risk_score: number;
  risk_level: string;
  risk_trend_7d: string;
  risk_trend_30d: string;
  risk_score_delta_7d: number;
  volatility_1y: number;
  max_drawdown_1y: number;
  short_term_vol_shift: number;
  abnormal_move_flag: boolean;
  protocol: string;
  protocol_trigger: string;
  news: Array<{
    title: string;
    sentiment: string;
    importance: string;
    published_at: string;
  }>;
  upcoming_events: Array<{
    type: string;
    date: string;
    label: string;
  }>;
}

// ── Output schema (what the LLM must return) ─────────────────

interface BriefGenerationOutput {
  thesis: string;
  what_changed_summary: string;
  risks: Array<{
    statement: string;
    evidence: string[];
    confidence: "high" | "medium" | "low";
  }>;
  catalysts: Array<{
    statement: string;
    evidence: string[];
    confidence: "high" | "medium" | "low";
  }>;
  overall_confidence: "high" | "medium" | "low";
  human_review_suggested: boolean;
  check_summary: string;
}

// ── System prompt ────────────────────────────────────────────

const SYSTEM_PROMPT = `You are writing an analyst prep brief for a risk monitoring system. Your output must be valid JSON matching the exact schema specified.

Rules:
- Thesis: 2-3 sentences interpreting the tension between current risk level and forward-looking factors. Do NOT restate the protocol name, monitoring cadence, or review windows. Do NOT repeat the exact phrasing from the protocol trigger.
- what_changed_summary: 1-2 sentences summarizing factual changes in the last 7 days. Reference specific numbers from the input (risk score delta, performance, vol shift).
- Risks: 1-3 items. Each evidence line MUST cite a specific metric, date, or event from the input data. Do NOT fabricate evidence or reference data not provided.
- Catalysts: 1-3 items. Same evidence rules as risks.
- Confidence refers to SIGNAL CONFIDENCE (analytical conviction about the interpretation):
  - "high": signals are clear, non-contradictory, supported by multiple data points
  - "medium": some ambiguity, conflicting signals, or limited forward coverage
  - "low": high uncertainty, speculative, or insufficient basis for interpretation
- check_summary: ONE natural-language sentence describing what specifically to monitor. Must name the concrete thing to watch. Must be understandable without reading the full brief.
- human_review_suggested: true if any risk has high confidence + high importance, or if overall_confidence is medium or low.

Forbidden words: buy, sell, trade, recommend, should, overweight, underweight, position sizing, take profit, stop loss.

Maximum limits:
- 3 risks, 3 catalysts
- 4 evidence lines per item
- thesis: 3 sentences max
- check_summary: 1 sentence max`;

// ── Server-side cache ────────────────────────────────────────

interface CacheEntry {
  brief: ResearchBrief;
  inputHash: string;
  createdAt: number;
}

const cache = new Map<string, CacheEntry>();
const CACHE_TTL_MS = 4 * 60 * 60 * 1000; // 4 hours

function computeInputHash(input: BriefGenerationInput): string {
  // Hash based on risk score, news titles, and upcoming events — the fields that change
  const key = [
    input.ticker,
    input.risk_score,
    input.risk_level,
    input.risk_trend_7d,
    input.protocol,
    ...input.news.map((n) => n.title).sort(),
    ...input.upcoming_events.map((e) => e.date + e.type).sort(),
  ].join("|");
  // Simple string hash
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = ((hash << 5) - hash + key.charCodeAt(i)) | 0;
  }
  return hash.toString(36);
}

// ── Main generator function ──────────────────────────────────

export async function generateResearchBrief(
  input: BriefGenerationInput
): Promise<{ brief: ResearchBrief | null; source: "generated" | "cache" | "failed"; errors?: string[] }> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return { brief: null, source: "failed", errors: ["No ANTHROPIC_API_KEY set"] };
  }

  // Check cache
  const inputHash = computeInputHash(input);
  const cached = cache.get(input.ticker);
  if (cached && cached.inputHash === inputHash && Date.now() - cached.createdAt < CACHE_TTL_MS) {
    return { brief: cached.brief, source: "cache" };
  }

  // Call LLM
  const userPrompt = buildUserPrompt(input);

  try {
    const client = new Anthropic({ apiKey });
    const response = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1500,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: userPrompt }],
    });

    const text =
      response.content[0].type === "text" ? response.content[0].text : null;
    if (!text) return { brief: null, source: "failed", errors: ["Empty model response"] };

    // Parse
    const parsed = parseOutput(text);
    if (!parsed) return { brief: null, source: "failed", errors: ["JSON parse failure"] };

    // Validate — split into blocking and non-blocking
    const { blocking, warnings } = validateOutput(parsed, input);
    if (blocking.length > 0) {
      return { brief: null, source: "failed", errors: [...blocking, ...warnings] };
    }

    const brief: ResearchBrief = {
      ticker: input.ticker,
      thesis: parsed.thesis,
      what_changed_summary: parsed.what_changed_summary,
      risks: parsed.risks.map((r) => ({
        statement: r.statement,
        evidence: r.evidence,
        confidence: r.confidence as ConfidenceLevel,
      })),
      catalysts: parsed.catalysts.map((c) => ({
        statement: c.statement,
        evidence: c.evidence,
        confidence: c.confidence as ConfidenceLevel,
      })),
      overall_confidence: parsed.overall_confidence as ConfidenceLevel,
      human_review_suggested: parsed.human_review_suggested,
      check_summary: parsed.check_summary,
    };

    // Cache the successful result
    cache.set(input.ticker, { brief, inputHash, createdAt: Date.now() });

    return { brief, source: "generated", errors: warnings.length > 0 ? warnings : undefined };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return { brief: null, source: "failed", errors: [`API call failed: ${message}`] };
  }
}

// ── User prompt builder ──────────────────────────────────────

function buildUserPrompt(input: BriefGenerationInput): string {
  return `Generate a research brief for the following stock. Return ONLY valid JSON matching the output schema — no markdown, no explanation, no code fences.

INPUT DATA:
${JSON.stringify(input, null, 2)}

OUTPUT SCHEMA:
{
  "thesis": "string (2-3 sentences)",
  "what_changed_summary": "string (1-2 sentences)",
  "risks": [
    {
      "statement": "string",
      "evidence": ["string", "string"],
      "confidence": "high" | "medium" | "low"
    }
  ],
  "catalysts": [
    {
      "statement": "string",
      "evidence": ["string", "string"],
      "confidence": "high" | "medium" | "low"
    }
  ],
  "overall_confidence": "high" | "medium" | "low",
  "human_review_suggested": boolean,
  "check_summary": "string (1 sentence)"
}`;
}

// ── Output parser ────────────────────────────────────────────

function parseOutput(text: string): BriefGenerationOutput | null {
  try {
    let cleaned = text.trim();
    if (cleaned.startsWith("```")) {
      cleaned = cleaned.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "");
    }
    const parsed = JSON.parse(cleaned);

    if (
      typeof parsed.thesis !== "string" ||
      typeof parsed.what_changed_summary !== "string" ||
      !Array.isArray(parsed.risks) ||
      !Array.isArray(parsed.catalysts) ||
      typeof parsed.overall_confidence !== "string" ||
      typeof parsed.human_review_suggested !== "boolean" ||
      typeof parsed.check_summary !== "string"
    ) {
      return null;
    }

    return parsed as BriefGenerationOutput;
  } catch {
    return null;
  }
}

// ── Output validator ─────────────────────────────────────────

function validateOutput(
  output: BriefGenerationOutput,
  input: BriefGenerationInput
): { blocking: string[]; warnings: string[] } {
  const blocking: string[] = [];
  const warnings: string[] = [];

  // ── BLOCKING: trust-breaking failures ──

  // Trading language
  const forbidden = [
    "buy", "sell", "trade", "recommend", "should",
    "overweight", "underweight", "take profit", "stop loss",
  ];
  const allText = [
    output.thesis,
    output.check_summary,
    output.what_changed_summary,
    ...output.risks.map((r) => r.statement),
    ...output.catalysts.map((c) => c.statement),
  ].join(" ").toLowerCase();

  for (const word of forbidden) {
    // Match as whole word to avoid false positives (e.g. "trademark" containing "trade")
    const regex = new RegExp(`\\b${word}\\b`, "i");
    if (regex.test(allText)) {
      blocking.push(`Forbidden trading language: "${word}"`);
    }
  }

  // Thesis contains protocol label verbatim
  const protocolLabels = [
    "event-driven watch",
    "elevated risk monitoring",
    "weekend gap caution",
    "normal monitoring",
  ];
  for (const label of protocolLabels) {
    if (output.thesis.toLowerCase().includes(label)) {
      blocking.push(`Thesis contains protocol label: "${label}"`);
    }
  }

  // Evidence traceability — each evidence line must fuzzy-match something in input
  const inputFacts = [
    ...input.news.map((n) => n.title.toLowerCase()),
    ...input.upcoming_events.map((e) => e.label.toLowerCase()),
    `volatility ${(input.volatility_1y * 100).toFixed(0)}%`,
    `drawdown ${input.max_drawdown_1y}`,
    `vol shift ${(input.short_term_vol_shift * 100).toFixed(0)}%`,
    `risk score ${input.risk_score}`,
    `${input.perf_1d}%`, `${input.perf_5d}%`, `${input.perf_1m}%`, `${input.perf_1y}%`,
    `score ${input.risk_score}`,
    input.risk_level,
    input.risk_trend_7d,
    input.risk_trend_30d,
  ];

  for (const item of [...output.risks, ...output.catalysts]) {
    for (const line of item.evidence) {
      const lineLower = line.toLowerCase();
      const hasMatch = inputFacts.some((fact) =>
        lineLower.includes(fact) || fact.includes(lineLower.slice(0, 20))
      );
      // Also allow lines that contain numbers from the input
      const hasNumber = /\d/.test(line) && inputFacts.some((fact) => {
        const numbers = fact.match(/[\d.]+/g) ?? [];
        return numbers.some((n) => line.includes(n));
      });
      if (!hasMatch && !hasNumber) {
        blocking.push(`Evidence not traceable to input: "${line.slice(0, 60)}..."`);
      }
    }
  }

  // ── WARNINGS: style issues, non-blocking ──

  // Confidence values
  const validConf = ["high", "medium", "low"];
  if (!validConf.includes(output.overall_confidence))
    blocking.push(`Invalid overall_confidence: ${output.overall_confidence}`);

  // Limits
  if (output.risks.length > 3) warnings.push("Too many risks (max 3)");
  if (output.catalysts.length > 3) warnings.push("Too many catalysts (max 3)");
  for (const r of output.risks) {
    if (r.evidence.length > 4) warnings.push(`Risk evidence exceeds 4 lines`);
    if (!validConf.includes(r.confidence)) blocking.push(`Invalid risk confidence: ${r.confidence}`);
  }
  for (const c of output.catalysts) {
    if (c.evidence.length > 4) warnings.push(`Catalyst evidence exceeds 4 lines`);
    if (!validConf.includes(c.confidence)) blocking.push(`Invalid catalyst confidence: ${c.confidence}`);
  }

  // check_summary sentence count
  const sentenceCount = output.check_summary
    .split(/[.!?]/)
    .filter((s) => s.trim().length > 0).length;
  if (sentenceCount > 1) warnings.push("check_summary exceeds 1 sentence");

  return { blocking, warnings };
}
