import type { Translations } from "./types";

/** Translate priority value (high/medium/low) */
export function tPriority(t: Translations, v: string): string {
  const map: Record<string, string> = {
    high: t.dataValues.priorityHigh,
    medium: t.dataValues.priorityMedium,
    low: t.dataValues.priorityLow,
  };
  return map[v?.toLowerCase()] ?? v;
}

/** Translate pipeline/run/mission status */
export function tStatus(t: Translations, v: string): string {
  const map: Record<string, string> = {
    active: t.dataValues.statusActive,
    paused: t.dataValues.statusPaused,
    success: t.dataValues.statusSuccess,
    error: t.dataValues.statusError,
    partial: t.dataValues.statusPartial,
    running: t.dataValues.statusRunning,
    pending: t.common.pending,
    snoozed: t.common.snoozed,
    dismissed: t.common.dismissed,
  };
  return map[v?.toLowerCase()] ?? v;
}

/** Translate audit status */
export function tAudit(t: Translations, v: string): string {
  const map: Record<string, string> = {
    pass: t.dataValues.auditPass,
    warn: t.dataValues.auditWarn,
    fail: t.dataValues.auditFail,
    pending: t.dataValues.auditPending,
  };
  return map[v?.toLowerCase()] ?? v;
}

/** Translate trigger type */
export function tTrigger(t: Translations, v: string): string {
  const map: Record<string, string> = {
    risk_change: t.dataValues.triggerRiskChange,
    event_window: t.dataValues.triggerEventWindow,
    any_change: t.dataValues.triggerAnyChange,
  };
  return map[v?.toLowerCase()] ?? v;
}

/** Translate frequency */
export function tFrequency(t: Translations, v: string): string {
  const map: Record<string, string> = {
    manual: t.dataValues.freqManual,
    hourly: t.dataValues.freqHourly,
  };
  return map[v?.toLowerCase()] ?? v;
}

/** Translate sector name */
export function tSector(t: Translations, v: string): string {
  const map: Record<string, string> = {
    technology: t.dataValues.sectorTechnology,
    "communication services": t.dataValues.sectorCommunicationServices,
    "consumer discretionary": t.dataValues.sectorConsumerDiscretionary,
    healthcare: t.dataValues.sectorHealthcare,
    financials: t.dataValues.sectorFinancials,
    energy: t.dataValues.sectorEnergy,
    industrials: t.dataValues.sectorIndustrials,
    "consumer staples": t.dataValues.sectorConsumerStaples,
    materials: t.dataValues.sectorMaterials,
    "real estate": t.dataValues.sectorRealEstate,
    utilities: t.dataValues.sectorUtilities,
    "index fund": t.dataValues.sectorIndexFund,
    "leveraged etf": t.dataValues.sectorLeveragedETF,
  };
  return map[v?.toLowerCase()] ?? v;
}

/** Translate risk level */
export function tRiskLevel(t: Translations, v: string): string {
  const map: Record<string, string> = {
    high: t.dataValues.riskHigh,
    medium: t.dataValues.riskMedium,
    low: t.dataValues.riskLow,
  };
  return map[v?.toLowerCase()] ?? v;
}

/** Translate risk trend */
export function tRiskTrend(t: Translations, v: string): string {
  const map: Record<string, string> = {
    rising: t.dataValues.trendRising,
    stable: t.dataValues.trendStable,
    falling: t.dataValues.trendFalling,
  };
  return map[v?.toLowerCase()] ?? v;
}

/** Translate protocol label */
export function tProtocolLabel(t: Translations, v: string): string {
  const map: Record<string, string> = {
    "routine monitoring": t.protocolLabel.routineMonitoring,
    "elevated monitoring": t.protocolLabel.elevatedMonitoring,
    "event-driven monitoring": t.protocolLabel.eventDrivenMonitoring,
    "weekend gap monitoring": t.protocolLabel.weekendGapMonitoring,
  };
  return map[v?.toLowerCase()] ?? v;
}

/** Translate theme */
export function tTheme(t: Translations, v: string): string {
  const map: Record<string, string> = {
    "consumer electronics": t.themeLabel.consumerElectronics,
    "ai / semiconductors": t.themeLabel.aiSemiconductors,
    "electric vehicles / energy": t.themeLabel.electricVehiclesEnergy,
    "cloud / enterprise software": t.themeLabel.cloudEnterpriseSoftware,
    "social media / big tech": t.themeLabel.socialMediaBigTech,
  };
  return map[v?.toLowerCase()] ?? v;
}

/** Translate time-ago string */
export function tTimeAgo(t: Translations, dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const hours = Math.floor(diff / 3_600_000);
  if (hours < 1) return t.timeAgo.lessThan1h;
  if (hours < 24) return `${hours}${t.timeAgo.hoursAgo}`;
  const days = Math.floor(hours / 24);
  return `${days}${t.timeAgo.daysAgo}`;
}
