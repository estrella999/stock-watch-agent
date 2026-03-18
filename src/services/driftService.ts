import type {
  PortfolioHolding,
  InvestorContext,
  DriftResult,
  SectorDrift,
  RuleBreach,
  RebalanceSuggestion,
  ConfidenceLevel,
} from "@/types";
import { mockQuotes } from "@/data/mock";

/**
 * Compute allocation drift between current portfolio and investment plan.
 */
export function computeDrift(
  holdings: PortfolioHolding[],
  context: InvestorContext
): DriftResult {
  // Defensive: ensure plan fields exist
  const safeContext = {
    ...context,
    target_allocations: context.target_allocations ?? {},
    max_single_stock_weight: context.max_single_stock_weight ?? 15,
    max_sector_weight: context.max_sector_weight ?? 40,
    cash_minimum: context.cash_minimum ?? 5,
    restricted_sectors: context.restricted_sectors ?? [],
    excluded_tickers: context.excluded_tickers ?? [],
  };
  const sectorDrifts = computeSectorDrifts(holdings, safeContext);
  const ruleBreaches = checkRuleBreaches(holdings, safeContext, sectorDrifts);
  const cashCurrent = computeCashWeight(holdings);
  const suggestions = generateSuggestions(sectorDrifts, ruleBreaches, safeContext, cashCurrent);

  const maxAbsDelta = Math.max(...sectorDrifts.map((d) => Math.abs(d.delta)), 0);
  const hasBreach = ruleBreaches.some((b) => b.severity === "breach");
  const overall: DriftResult["overall_drift_severity"] =
    hasBreach || maxAbsDelta >= 10 ? "material" : maxAbsDelta >= 5 ? "minor" : "none";

  return {
    sector_drifts: sectorDrifts,
    rule_breaches: ruleBreaches,
    suggestions,
    overall_drift_severity: overall,
    cash_current: cashCurrent,
    cash_target: context.cash_minimum,
  };
}

function computeSectorDrifts(
  holdings: PortfolioHolding[],
  context: InvestorContext
): SectorDrift[] {
  // Aggregate current weights by sector
  const sectorWeights: Record<string, { weight: number; tickers: string[]; theme?: string }> = {};
  for (const h of holdings) {
    const quote = mockQuotes[h.ticker];
    if (!quote) continue;
    const sector = quote.sector;
    if (!sectorWeights[sector]) {
      sectorWeights[sector] = { weight: 0, tickers: [], theme: quote.theme };
    }
    sectorWeights[sector].weight += h.weight * 100;
    sectorWeights[sector].tickers.push(h.ticker);
  }

  // Build drift rows for all sectors that appear in either target or current
  const allSectors = new Set([
    ...Object.keys(context.target_allocations),
    ...Object.keys(sectorWeights),
  ]);

  const drifts: SectorDrift[] = [];
  for (const sector of allSectors) {
    const target = context.target_allocations[sector] ?? 0;
    const current = sectorWeights[sector]?.weight ?? 0;
    const delta = Math.round((current - target) * 10) / 10;
    drifts.push({
      sector,
      theme: sectorWeights[sector]?.theme,
      target_pct: target,
      current_pct: Math.round(current * 10) / 10,
      delta,
      tickers: sectorWeights[sector]?.tickers ?? [],
      breached: Math.abs(delta) >= 10 || current > context.max_sector_weight,
    });
  }

  // Sort: breached first, then by absolute delta descending
  return drifts.sort((a, b) => {
    if (a.breached !== b.breached) return a.breached ? -1 : 1;
    return Math.abs(b.delta) - Math.abs(a.delta);
  });
}

function checkRuleBreaches(
  holdings: PortfolioHolding[],
  context: InvestorContext,
  sectorDrifts: SectorDrift[]
): RuleBreach[] {
  const breaches: RuleBreach[] = [];

  // Single-stock max weight
  for (const h of holdings) {
    const weightPct = h.weight * 100;
    if (weightPct > context.max_single_stock_weight) {
      const quote = mockQuotes[h.ticker];
      breaches.push({
        type: "single_stock_max",
        label: `${h.ticker} exceeds single-stock limit`,
        detail: `${h.ticker}${quote ? ` (${quote.company_name})` : ""} weight ${weightPct.toFixed(0)}% > ${context.max_single_stock_weight}% max`,
        severity: "breach",
      });
    }
  }

  // Sector max weight
  for (const sd of sectorDrifts) {
    if (sd.current_pct > context.max_sector_weight) {
      breaches.push({
        type: "sector_max",
        label: `${sd.sector} exceeds sector limit`,
        detail: `${sd.sector} weight ${sd.current_pct.toFixed(0)}% > ${context.max_sector_weight}% max (${sd.tickers.join(", ")})`,
        severity: "breach",
      });
    }
  }

  // Cash minimum
  const cashWeight = computeCashWeight(holdings);
  if (cashWeight < context.cash_minimum) {
    breaches.push({
      type: "cash_minimum",
      label: "Cash below minimum",
      detail: `Current cash ${cashWeight.toFixed(0)}% < ${context.cash_minimum}% minimum — no liquidity buffer for opportunistic rebalancing`,
      severity: "breach",
    });
  }

  // Restricted sectors
  for (const sd of sectorDrifts) {
    if (context.restricted_sectors.includes(sd.sector) && sd.current_pct > 0) {
      breaches.push({
        type: "restricted_sector",
        label: `Holdings in restricted sector: ${sd.sector}`,
        detail: `${sd.sector} is restricted but portfolio holds ${sd.tickers.join(", ")} (${sd.current_pct.toFixed(0)}%)`,
        severity: "breach",
      });
    }
  }

  // Excluded tickers
  for (const h of holdings) {
    if (context.excluded_tickers.includes(h.ticker)) {
      breaches.push({
        type: "excluded_ticker",
        label: `Excluded ticker held: ${h.ticker}`,
        detail: `${h.ticker} is on the exclusion list but currently held at ${(h.weight * 100).toFixed(0)}%`,
        severity: "breach",
      });
    }
  }

  return breaches;
}

function computeCashWeight(holdings: PortfolioHolding[]): number {
  const totalAllocated = holdings.reduce((sum, h) => sum + h.weight, 0) * 100;
  return Math.max(0, Math.round((100 - totalAllocated) * 10) / 10);
}

function generateSuggestions(
  sectorDrifts: SectorDrift[],
  breaches: RuleBreach[],
  context: InvestorContext,
  cashCurrent: number
): RebalanceSuggestion[] {
  const suggestions: RebalanceSuggestion[] = [];

  // Single-stock breaches
  const stockBreaches = breaches.filter((b) => b.type === "single_stock_max");
  if (stockBreaches.length > 0) {
    suggestions.push({
      statement: "Single-stock concentration exceeds preferred limit",
      evidence: stockBreaches.map((b) => b.detail),
      confidence: "high",
      human_review_suggested: true,
    });
  }

  // Material sector drift
  const materialDrifts = sectorDrifts.filter((d) => Math.abs(d.delta) >= 8);
  for (const drift of materialDrifts) {
    const direction = drift.delta > 0 ? "above" : "below";
    const conf: ConfidenceLevel = Math.abs(drift.delta) >= 15 ? "high" : "medium";
    suggestions.push({
      statement: `${drift.sector} exposure is ${Math.abs(drift.delta).toFixed(0)} points ${direction} target`,
      evidence: [
        `Current: ${drift.current_pct.toFixed(0)}%, Target: ${drift.target_pct.toFixed(0)}%`,
        `Driven by: ${drift.tickers.join(", ")}`,
        drift.delta > 0
          ? "A partial trim may reduce concentration risk"
          : "Consider adding exposure to reach target allocation",
      ],
      confidence: conf,
      human_review_suggested: conf !== "high",
    });
  }

  // Cash below minimum
  if (cashCurrent < context.cash_minimum) {
    suggestions.push({
      statement: "Cash allocation below configured minimum",
      evidence: [
        `Current cash ${cashCurrent.toFixed(0)}%, minimum ${context.cash_minimum}%`,
        "No liquidity buffer for opportunistic rebalancing",
        "Consider raising cash to meet configured minimum",
      ],
      confidence: "high",
      human_review_suggested: false,
    });
  }

  return suggestions;
}
