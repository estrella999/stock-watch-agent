"use client";

import { useState } from "react";
import type { AlertScope, AlertRuleType } from "@/types";

interface AlertRuleBuilderProps {
  onSubmit: (rule: {
    scope: AlertScope;
    target: string;
    rule_type: AlertRuleType;
    threshold_value?: number;
    active: boolean;
  }) => void;
  defaultTicker?: string;
}

const RULE_TYPE_OPTIONS: { value: AlertRuleType; label: string; hasThreshold: boolean }[] = [
  { value: "risk_high", label: "Risk level becomes High", hasThreshold: false },
  { value: "risk_rising", label: "Risk trend is Rising", hasThreshold: false },
  { value: "daily_drop", label: "Daily drop exceeds %", hasThreshold: true },
  { value: "bearish_news_count", label: "Bearish news count exceeds", hasThreshold: true },
  {
    value: "high_importance_bearish_news",
    label: "High-importance bearish news exists",
    hasThreshold: false,
  },
];

const SCOPE_OPTIONS: { value: AlertScope; label: string }[] = [
  { value: "stock", label: "Stock" },
  { value: "portfolio", label: "Portfolio" },
  { value: "sector", label: "Sector" },
];

export default function AlertRuleBuilder({
  onSubmit,
  defaultTicker,
}: AlertRuleBuilderProps) {
  const [scope, setScope] = useState<AlertScope>("stock");
  const [target, setTarget] = useState(defaultTicker ?? "");
  const [ruleType, setRuleType] = useState<AlertRuleType>("risk_high");
  const [threshold, setThreshold] = useState("");

  const selectedRule = RULE_TYPE_OPTIONS.find((r) => r.value === ruleType)!;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const t = target.trim().toUpperCase();
    if (!t) return;

    onSubmit({
      scope,
      target: scope === "portfolio" ? "portfolio" : t,
      rule_type: ruleType,
      threshold_value: selectedRule.hasThreshold
        ? parseFloat(threshold) || undefined
        : undefined,
      active: true,
    });

    // Reset
    setTarget("");
    setThreshold("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Scope */}
        <div className="flex flex-col gap-1">
          <label className="text-xs text-slate-500 uppercase">Scope</label>
          <select
            value={scope}
            onChange={(e) => setScope(e.target.value as AlertScope)}
            className="px-3 py-2 rounded-lg bg-surface border border-surface-border text-sm text-slate-200 focus:outline-none focus:border-accent"
          >
            {SCOPE_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        {/* Target */}
        <div className="flex flex-col gap-1">
          <label className="text-xs text-slate-500 uppercase">
            {scope === "stock" ? "Ticker" : scope === "sector" ? "Sector" : "Target"}
          </label>
          <input
            type="text"
            value={scope === "portfolio" ? "portfolio" : target}
            onChange={(e) => setTarget(e.target.value)}
            disabled={scope === "portfolio"}
            placeholder={scope === "stock" ? "e.g. TSLA" : "e.g. Technology"}
            className="px-3 py-2 rounded-lg bg-surface border border-surface-border text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-accent disabled:opacity-50"
          />
        </div>

        {/* Rule type */}
        <div className="flex flex-col gap-1">
          <label className="text-xs text-slate-500 uppercase">Condition</label>
          <select
            value={ruleType}
            onChange={(e) => setRuleType(e.target.value as AlertRuleType)}
            className="px-3 py-2 rounded-lg bg-surface border border-surface-border text-sm text-slate-200 focus:outline-none focus:border-accent"
          >
            {RULE_TYPE_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        {/* Threshold */}
        <div className="flex flex-col gap-1">
          <label className="text-xs text-slate-500 uppercase">Threshold</label>
          <input
            type="number"
            step="any"
            value={threshold}
            onChange={(e) => setThreshold(e.target.value)}
            disabled={!selectedRule.hasThreshold}
            placeholder={selectedRule.hasThreshold ? "e.g. 3" : "N/A"}
            className="px-3 py-2 rounded-lg bg-surface border border-surface-border text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-accent disabled:opacity-50"
          />
        </div>
      </div>

      <button
        type="submit"
        className="self-start px-5 py-2 rounded-lg bg-accent hover:bg-accent-hover text-white text-sm font-medium transition-colors"
      >
        Add Rule
      </button>
    </form>
  );
}
