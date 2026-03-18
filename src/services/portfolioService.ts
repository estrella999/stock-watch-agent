import type {
  PortfolioHolding,
  PortfolioSummary,
  SectorAggregation,
  RiskLevel,
} from "@/types";
import { mockQuotes, mockRiskProfiles, mockNews } from "@/data/mock";

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function computePortfolioSummary(
  holdings: PortfolioHolding[]
): Promise<PortfolioSummary> {
  await delay(300);

  let highCount = 0;
  let mediumCount = 0;
  let lowCount = 0;
  let totalScore = 0;
  let alertCount = 0;

  for (const h of holdings) {
    const risk = mockRiskProfiles[h.ticker];
    if (!risk) continue;

    if (risk.risk_level === "high") highCount++;
    else if (risk.risk_level === "medium") mediumCount++;
    else lowCount++;

    totalScore += risk.risk_score;

    if (
      risk.risk_level === "high" ||
      risk.risk_trend_7d === "rising" ||
      risk.high_importance_bearish_news_count_7d > 0
    ) {
      alertCount++;
    }
  }

  return {
    total_stocks: holdings.length,
    high_risk_count: highCount,
    medium_risk_count: mediumCount,
    low_risk_count: lowCount,
    average_risk_score: holdings.length
      ? Math.round(totalScore / holdings.length)
      : 0,
    top_alerts_count: alertCount,
  };
}

export async function computeSectorAggregation(
  holdings: PortfolioHolding[]
): Promise<SectorAggregation[]> {
  await delay(200);

  const sectorMap = new Map<
    string,
    { scores: number[]; levels: RiskLevel[]; bearishCount: number; tickers: string[] }
  >();

  for (const h of holdings) {
    const quote = mockQuotes[h.ticker];
    const risk = mockRiskProfiles[h.ticker];
    const news = mockNews[h.ticker] ?? [];
    if (!quote || !risk) continue;

    const sector = quote.sector;
    if (!sectorMap.has(sector)) {
      sectorMap.set(sector, { scores: [], levels: [], bearishCount: 0, tickers: [] });
    }
    const entry = sectorMap.get(sector)!;
    entry.scores.push(risk.risk_score);
    entry.levels.push(risk.risk_level);
    entry.bearishCount += news.filter((n) => n.sentiment === "bearish").length;
    entry.tickers.push(h.ticker);
  }

  const results: SectorAggregation[] = [];
  for (const [sector, data] of sectorMap) {
    const avgScore = Math.round(
      data.scores.reduce((a, b) => a + b, 0) / data.scores.length
    );
    const avgLevel: RiskLevel =
      avgScore >= 70 ? "high" : avgScore >= 40 ? "medium" : "low";
    const density = data.tickers.length
      ? data.bearishCount / data.tickers.length
      : 0;

    results.push({
      sector,
      stock_count: data.tickers.length,
      avg_risk_score: avgScore,
      avg_risk_level: avgLevel,
      bearish_news_density: Math.round(density * 100) / 100,
      watch_flag: avgLevel === "high" || density >= 2,
    });
  }

  return results;
}
