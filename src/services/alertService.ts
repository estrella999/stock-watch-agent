import type { AlertRule, TriggeredAlert } from "@/types";
import { mockAlertRules, mockTriggeredAlerts } from "@/data/mock";

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** Future: replace with persistent storage */
export async function fetchAlertRules(): Promise<AlertRule[]> {
  await delay(200);
  return [...mockAlertRules];
}

export async function fetchTriggeredAlerts(): Promise<TriggeredAlert[]> {
  await delay(200);
  return [...mockTriggeredAlerts];
}

export async function createAlertRule(
  rule: Omit<AlertRule, "id" | "last_triggered_at">
): Promise<AlertRule> {
  await delay(200);
  return {
    ...rule,
    id: `alert-${Date.now()}`,
    last_triggered_at: undefined,
  };
}

export async function toggleAlertRule(
  id: string,
  active: boolean
): Promise<void> {
  await delay(100);
  // In real impl: update in storage
  void id;
  void active;
}

export async function deleteAlertRule(id: string): Promise<void> {
  await delay(100);
  void id;
}
