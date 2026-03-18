"use client";

import { useState, useEffect, useCallback } from "react";
import type { AlertRule, TriggeredAlert } from "@/types";
import { mockAlertRules, mockTriggeredAlerts } from "@/data/mock";

const RULES_KEY = "swa-alert-rules";
const HISTORY_KEY = "swa-alert-history";

export function useAlerts() {
  const [rules, setRules] = useState<AlertRule[]>([]);
  const [history, setHistory] = useState<TriggeredAlert[]>([]);

  useEffect(() => {
    try {
      const storedRules = localStorage.getItem(RULES_KEY);
      const storedHistory = localStorage.getItem(HISTORY_KEY);
      setRules(storedRules ? JSON.parse(storedRules) : mockAlertRules);
      setHistory(
        storedHistory ? JSON.parse(storedHistory) : mockTriggeredAlerts
      );
    } catch {
      setRules(mockAlertRules);
      setHistory(mockTriggeredAlerts);
    }
  }, []);

  const persistRules = (next: AlertRule[]) => {
    setRules(next);
    localStorage.setItem(RULES_KEY, JSON.stringify(next));
  };

  const persistHistory = (next: TriggeredAlert[]) => {
    setHistory(next);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
  };

  const addRule = useCallback(
    (rule: Omit<AlertRule, "id" | "last_triggered_at">) => {
      const newRule: AlertRule = {
        ...rule,
        id: `alert-${Date.now()}`,
        last_triggered_at: undefined,
      };
      persistRules([...rules, newRule]);
    },
    [rules]
  );

  const toggleRule = useCallback(
    (id: string) => {
      persistRules(
        rules.map((r) => (r.id === id ? { ...r, active: !r.active } : r))
      );
    },
    [rules]
  );

  const deleteRule = useCallback(
    (id: string) => {
      persistRules(rules.filter((r) => r.id !== id));
    },
    [rules]
  );

  const clearHistory = useCallback(() => {
    persistHistory([]);
  }, []);

  return { rules, history, addRule, toggleRule, deleteRule, clearHistory };
}
