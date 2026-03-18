import type { RiskLevel } from "@/types";

interface RiskScoringInput {
  volatility_1y: number;
  max_drawdown_1y: number;
  short_term_vol_shift: number;
  negative_news_count_7d: number;
  high_importance_bearish_news_count_7d: number;
  abnormal_move_flag: boolean;
}

export function computeRiskScore(input: RiskScoringInput): number {
  let score = 0;

  // Base score from 1Y volatility (0-30 points)
  if (input.volatility_1y >= 0.5) score += 30;
  else if (input.volatility_1y >= 0.35) score += 20;
  else if (input.volatility_1y >= 0.25) score += 12;
  else score += 5;

  // Max drawdown severity (0-25 points)
  const dd = Math.abs(input.max_drawdown_1y);
  if (dd >= 30) score += 25;
  else if (dd >= 20) score += 18;
  else if (dd >= 10) score += 10;
  else score += 3;

  // Short-term vol shift (0-15 points)
  if (input.short_term_vol_shift >= 0.1) score += 15;
  else if (input.short_term_vol_shift >= 0.05) score += 8;
  else score += 2;

  // Negative news (0-15 points)
  score += Math.min(input.negative_news_count_7d * 3, 15);

  // High-importance bearish news (0-10 points)
  score += Math.min(input.high_importance_bearish_news_count_7d * 5, 10);

  // Abnormal move flag (0-5 points)
  if (input.abnormal_move_flag) score += 5;

  return Math.min(score, 100);
}

export function scoreToRiskLevel(score: number): RiskLevel {
  if (score >= 70) return "high";
  if (score >= 40) return "medium";
  return "low";
}
