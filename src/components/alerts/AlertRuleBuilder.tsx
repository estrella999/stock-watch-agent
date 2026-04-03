"use client";

import { useState } from "react";
import type { AlertScope, AlertRuleType } from "@/types";
import { useLocale } from "@/i18n/context";
import TickerAutocomplete from "@/components/shared/TickerAutocomplete";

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

export default function AlertRuleBuilder({
  onSubmit,
  defaultTicker,
}: AlertRuleBuilderProps) {
  const { t } = useLocale();
  const [scope, setScope] = useState<AlertScope>("stock");
  const [target, setTarget] = useState(defaultTicker ?? "");
  const [ruleType, setRuleType] = useState<AlertRuleType>("risk_high");
  const [threshold, setThreshold] = useState("");

  const RULE_TYPE_OPTIONS: { value: AlertRuleType; label: string; hasThreshold: boolean }[] = [
    { value: "risk_high", label: t.alertDrawer.riskHigh, hasThreshold: false },
    { value: "risk_rising", label: t.alertDrawer.riskRising, hasThreshold: false },
    { value: "daily_drop", label: t.alertDrawer.dailyDrop, hasThreshold: true },
    { value: "bearish_news_count", label: t.alertDrawer.bearishCount, hasThreshold: true },
    { value: "high_importance_bearish_news", label: t.alertDrawer.highImportanceBearish, hasThreshold: false },
  ];

  const SCOPE_OPTIONS: { value: AlertScope; label: string }[] = [
    { value: "stock", label: t.alertsPanel.scopeStock },
    { value: "portfolio", label: t.alertsPanel.scopePortfolio },
    { value: "sector", label: t.alertsPanel.scopeSector },
  ];

  const selectedRule = RULE_TYPE_OPTIONS.find((r) => r.value === ruleType)!;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const v = target.trim().toUpperCase();
    if (!v) return;

    onSubmit({
      scope,
      target: scope === "portfolio" ? "portfolio" : v,
      rule_type: ruleType,
      threshold_value: selectedRule.hasThreshold
        ? parseFloat(threshold) || undefined
        : undefined,
      active: true,
    });

    setTarget("");
    setThreshold("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Scope */}
        <div className="flex flex-col gap-1">
          <label className="text-xs text-[var(--color-text-muted)] uppercase">{t.alertsPanel.scope}</label>
          <select
            value={scope}
            onChange={(e) => setScope(e.target.value as AlertScope)}
            className="px-3 py-2 rounded-lg bg-surface border border-[var(--color-border)] text-sm text-[var(--color-text)] focus:outline-none focus:border-[var(--color-primary)]"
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
          <label className="text-xs text-[var(--color-text-muted)] uppercase">
            {scope === "stock" ? t.common.ticker : scope === "sector" ? t.common.sector : t.alertsPanel.targetLabel}
          </label>
          {scope === "stock" ? (
            <TickerAutocomplete
              onSelect={(tk) => setTarget(tk)}
              placeholder={t.alertsPanel.tickerPlaceholder}
              clearOnSelect={false}
            />
          ) : (
            <input
              type="text"
              value={scope === "portfolio" ? t.alertsPanel.scopePortfolio.toLowerCase() : target}
              onChange={(e) => setTarget(e.target.value)}
              disabled={scope === "portfolio"}
              placeholder={t.alertsPanel.sectorPlaceholder}
              className="px-3 py-2 rounded-lg bg-surface border border-[var(--color-border)] text-sm text-[var(--color-text)] placeholder-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-primary)] disabled:opacity-50"
            />
          )}
        </div>

        {/* Rule type */}
        <div className="flex flex-col gap-1">
          <label className="text-xs text-[var(--color-text-muted)] uppercase">{t.alertsPanel.conditionLabel}</label>
          <select
            value={ruleType}
            onChange={(e) => setRuleType(e.target.value as AlertRuleType)}
            className="px-3 py-2 rounded-lg bg-surface border border-[var(--color-border)] text-sm text-[var(--color-text)] focus:outline-none focus:border-[var(--color-primary)]"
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
          <label className="text-xs text-[var(--color-text-muted)] uppercase">{t.alertsPanel.thresholdLabel}</label>
          <input
            type="number"
            step="any"
            value={threshold}
            onChange={(e) => setThreshold(e.target.value)}
            disabled={!selectedRule.hasThreshold}
            placeholder={selectedRule.hasThreshold ? t.alertsPanel.thresholdPlaceholder : t.alertDrawer.na}
            className="px-3 py-2 rounded-lg bg-surface border border-[var(--color-border)] text-sm text-[var(--color-text)] placeholder-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-primary)] disabled:opacity-50"
          />
        </div>
      </div>

      <button
        type="submit"
        className="self-start px-5 py-2 rounded-lg bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white text-sm font-medium transition-colors"
      >
        {t.alertsPanel.addRule}
      </button>
    </form>
  );
}
