import type { StockDerivedFacts, StockCanonical, ResearchBrief } from "@/types";

/**
 * Validates prose and evidence lines against canonical / derived facts.
 *
 * Policy:
 * - Soft interpretation (no numbers) is always allowed
 * - Hard claims (specific numbers, dates, amounts) must be traceable
 *   to canonical inputs or derived facts
 * - Unsupported hard claims are degraded to generic phrasing
 */

export interface ClaimContext {
  facts: StockDerivedFacts;
  canonical: StockCanonical;
}

interface ClaimViolation {
  claim: string;
  expected: string;
  actual: string;
}

// ── Known facts extraction ───────────────────────────────────

function buildKnownFacts(ctx: ClaimContext): Set<string> {
  const known = new Set<string>();
  const c = ctx.canonical;
  const f = ctx.facts;

  // Scores
  known.add(String(f.current_score));
  if (f.previous_score_7d !== null) known.add(String(f.previous_score_7d));

  // Performance percentages (exact values only — no rounded integers)
  for (const p of [c.perf_1d, c.perf_5d, c.perf_1m, c.perf_1y]) {
    known.add(p.toFixed(2));
    known.add(Math.abs(p).toFixed(2));
  }

  // Risk metrics
  known.add((c.volatility_1y * 100).toFixed(0));
  known.add(Math.abs(c.max_drawdown_1y).toFixed(1));
  known.add((c.short_term_vol_shift * 100).toFixed(0));
  known.add(String(c.negative_news_count_7d));
  known.add(String(c.high_importance_bearish_news_count_7d));

  // Price (exact only)
  known.add(c.current_price.toFixed(2));

  // Event dates (full date string only — not individual day/month numbers)
  for (const event of c.upcoming_events) {
    known.add(event.date);
  }

  // News-derived amounts: extract dollar amounts from news titles
  for (const news of c.news) {
    const dollarMatch = news.title.match(/\$[\d.]+[BMK]?/g);
    if (dollarMatch) dollarMatch.forEach((m) => known.add(m));
  }

  return known;
}

// ── Main prose validator ─────────────────────────────────────

/**
 * Validates thesis and what_changed_summary.
 * - Structured fields (score, delta): auto-fix to correct values
 * - Free prose with unsupported numbers: degrade to generic phrasing
 */
export function validateAndSanitizeProse(
  text: string,
  context: ClaimContext
): { text: string; violations: ClaimViolation[] } {
  const violations: ClaimViolation[] = [];
  let result = text;

  // Auto-fix structured fields (score references, deltas)
  result = fixScoreClaims(result, context, violations);
  result = fixDeltaClaims(result, context, violations);

  // Degrade unsupported numeric claims in free prose
  const known = buildKnownFacts(context);
  const claims = extractNumericClaims(result);
  for (const claim of claims) {
    if (!isSupported(claim, known)) {
      violations.push({ claim: claim.raw, expected: "supported by canonical data", actual: claim.raw });
      // Replace with generic phrasing instead of a different number
      result = result.replace(claim.raw, degradeInlineNumber(claim.raw));
    }
  }

  return { text: result, violations };
}

function degradeInlineNumber(raw: string): string {
  if (raw.startsWith("$")) return "a significant amount";
  if (raw.includes("%")) return "meaningful";
  if (raw.includes("x ")) return "elevated";
  return "notable";
}

// ── Evidence line validator ──────────────────────────────────

/**
 * Hard-claim categories detected in evidence lines:
 * - Percentages: "±8-15%", "40% QoQ", "60%"
 * - Dollar amounts: "$1.2B", "$4.6B"
 * - Multiples: "35x forward earnings"
 * - Counts: "1B paid subscriptions", "400M MAU"
 * - Date-specific claims: "Mar 14", "Q1 2026"
 * - Growth/change claims with specific numbers
 *
 * If a claim contains a specific number not in the known-facts set,
 * it is replaced with a generalized version.
 */
export function sanitizeBriefEvidence(
  brief: ResearchBrief,
  ctx: ClaimContext
): ResearchBrief {
  const known = buildKnownFacts(ctx);

  return {
    ...brief,
    risks: brief.risks.map((r) => ({
      ...r,
      evidence: r.evidence.map((line) => sanitizeEvidenceLine(line, known)),
    })),
    catalysts: brief.catalysts.map((c) => ({
      ...c,
      evidence: c.evidence.map((line) => sanitizeEvidenceLine(line, known)),
    })),
  };
}

function sanitizeEvidenceLine(line: string, known: Set<string>): string {
  // Quick check: does this line contain any numbers at all?
  if (!/\d/.test(line)) return line;

  // Extract all numeric values from the line
  const allNumbers: string[] = [];
  let m;

  // Percentages
  const pct = /[±+-]?([\d.]+(?:-[\d.]+)?)%/g;
  while ((m = pct.exec(line)) !== null) allNumbers.push(m[1]);

  // Dollar amounts
  const dollar = /(\$[\d.]+[BMK]?)/g;
  while ((m = dollar.exec(line)) !== null) allNumbers.push(m[1]);

  // Multiples
  const mult = /(\d+)x\s+(?:forward|trailing|earnings|revenue)/gi;
  while ((m = mult.exec(line)) !== null) allNumbers.push(m[1]);

  // Growth rates with QoQ/YoY
  const qoq = /([\d.]+)%\s*(?:QoQ|YoY|MoM)/gi;
  while ((m = qoq.exec(line)) !== null) allNumbers.push(m[1]);

  if (allNumbers.length === 0) return line;

  // Check if ALL numeric values are in the known facts set (strict exact match)
  const unsupported = allNumbers.filter((n) => !known.has(n));
  if (unsupported.length === 0) return line;

  // Degrade entire line to generic version
  return degradeToGeneric(line);
}

// ── Numeric claim extraction ─────────────────────────────────

interface NumericClaim {
  raw: string;
  value: string; // normalized for comparison
}

function extractNumericClaims(text: string): NumericClaim[] {
  const claims: NumericClaim[] = [];

  // Percentages: "±8-15%", "+5.67%", "40%", "70%"
  const pctPattern = /[±+-]?[\d.]+(?:-[\d.]+)?%/g;
  let m;
  while ((m = pctPattern.exec(text)) !== null) {
    claims.push({ raw: m[0], value: m[0].replace(/[±+-]/g, "").replace("%", "") });
  }

  // Dollar amounts: "$1.2B", "$30B", "$4.6B"
  const dollarPattern = /\$[\d.]+[BMK]?/g;
  while ((m = dollarPattern.exec(text)) !== null) {
    claims.push({ raw: m[0], value: m[0] });
  }

  // Multiples: "35x"
  const multPattern = /(\d+)x\s+(?:forward|trailing|earnings|revenue)/gi;
  while ((m = multPattern.exec(text)) !== null) {
    claims.push({ raw: m[0], value: m[1] });
  }

  // Large counts: "1B subscriptions", "400M MAU", "2 billion"
  const countPattern = /(\d+(?:\.\d+)?)\s*[BMK]\s+(?:paid|active|users|subscriptions|MAU|devices)/gi;
  while ((m = countPattern.exec(text)) !== null) {
    claims.push({ raw: m[0], value: m[1] });
  }

  // Specific quarter references with numbers: "40% QoQ", "33% YoY"
  const qPattern = /(\d+(?:\.\d+)?%)\s*(?:QoQ|YoY|MoM)/gi;
  while ((m = qPattern.exec(text)) !== null) {
    claims.push({ raw: m[0], value: m[1].replace("%", "") });
  }

  return claims;
}

function isSupported(claim: NumericClaim, known: Set<string>): boolean {
  // Strict exact match only — no approximate or partial matching.
  // A claim is supported only if its raw form or normalized value
  // appears exactly in the known facts set.
  if (known.has(claim.raw)) return true;
  if (known.has(claim.value)) return true;
  return false;
}

function degradeToGeneric(line: string): string {
  // Heuristic: replace the specific line with a generalized version
  const lower = line.toLowerCase();

  if (lower.includes("historical") && lower.includes("move"))
    return "Earnings events have historically produced meaningful volatility for this stock";
  if (lower.includes("implied move") || lower.includes("options"))
    return "Options market is pricing elevated near-term uncertainty";
  if (lower.includes("forward earnings") || lower.includes("valuation"))
    return "Current valuation assumes sustained growth trajectory";
  if (lower.includes("adoption") || lower.includes("penetration"))
    return "Enterprise adoption continues to expand";
  if (lower.includes("revenue") && (lower.includes("qoq") || lower.includes("yoy")))
    return "Revenue growth has been accelerating in recent quarters";
  if (lower.includes("subscription") || lower.includes("recurring"))
    return "Recurring revenue base continues to grow";
  if (lower.includes("margin") && lower.includes("%"))
    return "Margins remain strong relative to historical range";
  if (lower.includes("market share") || lower.includes("share"))
    return "Competitive positioning remains a factor to monitor";
  if (lower.includes("capex") || lower.includes("efficiency"))
    return "Capital spending trajectory is being closely watched";

  // Fallback: strip the specific number and keep the context
  return line.replace(/[±+-]?[\d.]+(?:-[\d.]+)?%/g, "meaningful")
    .replace(/\$[\d.]+[BMK]?/g, "a significant amount")
    .replace(/\d+x\s+(?:forward|trailing)/gi, "elevated");
}

// ── Score claim fixers (for thesis/summary) ──────────────────

function fixScoreClaims(
  text: string,
  ctx: ClaimContext,
  violations: ClaimViolation[]
): string {
  const validScores = new Set<number>();
  validScores.add(ctx.facts.current_score);
  if (ctx.facts.previous_score_7d !== null) validScores.add(ctx.facts.previous_score_7d);

  return text.replace(
    /(?:risk\s+)?score\s+(?:of\s+)?(\d+)/gi,
    (match, numStr) => {
      const num = parseInt(numStr, 10);
      if (!validScores.has(num)) {
        violations.push({ claim: match, expected: `${ctx.facts.current_score} or ${ctx.facts.previous_score_7d}`, actual: numStr });
        return `score ${ctx.facts.current_score}`;
      }
      return match;
    }
  );
}

function fixDeltaClaims(
  text: string,
  ctx: ClaimContext,
  violations: ClaimViolation[]
): string {
  return text.replace(
    /from\s+(\d+)\s+to\s+(\d+)/gi,
    (match, fromStr, toStr) => {
      const from = parseInt(fromStr, 10);
      const to = parseInt(toStr, 10);
      if (to !== ctx.facts.current_score || (ctx.facts.previous_score_7d !== null && from !== ctx.facts.previous_score_7d)) {
        violations.push({ claim: match, expected: `from ${ctx.facts.previous_score_7d} to ${ctx.facts.current_score}`, actual: match });
        if (ctx.facts.previous_score_7d !== null) return `from ${ctx.facts.previous_score_7d} to ${ctx.facts.current_score}`;
        return `to ${ctx.facts.current_score}`;
      }
      return match;
    }
  );
}

// ── Convenience ──────────────────────────────────────────────

export function hasConflictingClaims(text: string, context: ClaimContext): boolean {
  const { violations } = validateAndSanitizeProse(text, context);
  return violations.length > 0;
}
