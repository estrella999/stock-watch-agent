/**
 * Risk score band classification.
 * Used across all components that display risk scores.
 */
export type RiskBand = "stable" | "watch" | "critical";

export interface RiskBandInfo {
  band: RiskBand;
  labelKey: "stable" | "watch" | "critical";
}

export function getRiskBand(score: number): RiskBandInfo {
  if (score <= 30) return { band: "stable", labelKey: "stable" };
  if (score <= 69) return { band: "watch", labelKey: "watch" };
  return { band: "critical", labelKey: "critical" };
}
