import type { RiskProfile } from "@/types";
import { mockRiskProfiles, mockSparklines } from "@/data/mock";
import { computeRiskScore, scoreToRiskLevel } from "@/lib/riskScoring";

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Returns risk profile with computed risk_score and derived risk_level.
 * Metric inputs (volatility, drawdown, etc.) and trend/prose fields still come from mock data.
 */
export async function fetchRiskProfile(
  ticker: string
): Promise<RiskProfile | null> {
  await delay(700);
  const mock = mockRiskProfiles[ticker.toUpperCase()];
  if (!mock) return null;

  // Compute risk_score from metric inputs instead of using hardcoded value
  const risk_score = computeRiskScore({
    volatility_1y: mock.volatility_1y,
    max_drawdown_1y: mock.max_drawdown_1y,
    short_term_vol_shift: mock.short_term_vol_shift,
    negative_news_count_7d: mock.negative_news_count_7d,
    high_importance_bearish_news_count_7d: mock.high_importance_bearish_news_count_7d,
    abnormal_move_flag: mock.abnormal_move_flag,
  });
  const risk_level = scoreToRiskLevel(risk_score);

  return {
    ...mock,
    risk_score,
    risk_level,
  };
}

/** Returns 7 risk-score data points for sparkline rendering */
export async function fetchRiskSparkline(
  ticker: string
): Promise<number[]> {
  await delay(200);
  return mockSparklines[ticker.toUpperCase()] ?? [];
}
