"use client";

import { useState, useEffect, useRef } from "react";
import type { AlertRuleType } from "@/types";
import { useLocale } from "@/i18n/context";

interface SetAlertDrawerProps {
  ticker: string;
  open: boolean;
  onClose: () => void;
}

const RULE_TYPE_HAS_THRESHOLD: Record<AlertRuleType, boolean> = {
  risk_high: false,
  risk_rising: false,
  daily_drop: true,
  bearish_news_count: true,
  high_importance_bearish_news: false,
};

const ALERTS_KEY = "swa-alert-rules";

export default function SetAlertDrawer({ ticker, open, onClose }: SetAlertDrawerProps) {
  const { t } = useLocale();

  const RULE_TYPE_OPTIONS: { value: AlertRuleType; label: string; hasThreshold: boolean }[] = [
    { value: "risk_high", label: t.alertDrawer.riskHigh, hasThreshold: false },
    { value: "risk_rising", label: t.alertDrawer.riskRising, hasThreshold: false },
    { value: "daily_drop", label: t.alertDrawer.dailyDrop, hasThreshold: true },
    { value: "bearish_news_count", label: t.alertDrawer.bearishCount, hasThreshold: true },
    { value: "high_importance_bearish_news", label: t.alertDrawer.highImportanceBearish, hasThreshold: false },
  ];
  const [ruleType, setRuleType] = useState<AlertRuleType>("risk_high");
  const [threshold, setThreshold] = useState("");
  const [saved, setSaved] = useState(false);
  const backdropRef = useRef<HTMLDivElement>(null);

  const selectedRule = RULE_TYPE_OPTIONS.find((r) => r.value === ruleType)!;

  // Reset state when opened
  useEffect(() => {
    if (open) {
      setRuleType("risk_high");
      setThreshold("");
      setSaved(false);
    }
  }, [open]);

  const handleSave = () => {
    const rule = {
      id: `rule-${Date.now()}`,
      scope: "stock" as const,
      target: ticker,
      rule_type: ruleType,
      threshold_value: selectedRule.hasThreshold ? parseFloat(threshold) || undefined : undefined,
      active: true,
    };

    try {
      const stored = localStorage.getItem(ALERTS_KEY);
      const rules = stored ? JSON.parse(stored) : [];
      rules.push(rule);
      localStorage.setItem(ALERTS_KEY, JSON.stringify(rules));
    } catch {
      // ignore
    }

    setSaved(true);
    setTimeout(() => onClose(), 800);
  };

  if (!open) return null;

  return (
    <div
      ref={backdropRef}
      onClick={(e) => { if (e.target === backdropRef.current) onClose(); }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm animate-fade-in"
    >
      <div className="w-full sm:max-w-md bg-[var(--color-surface)] border border-[var(--color-border)] rounded-t-2xl sm:rounded-2xl p-5 shadow-2xl animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-[var(--color-text)]">
            {t.alertDrawer.setAlert} {ticker}
          </h3>
          <button
            onClick={onClose}
            className="text-[var(--color-text-muted)] hover:text-[var(--color-text)] text-lg leading-none transition-colors"
          >
            &times;
          </button>
        </div>

        {saved ? (
          <div className="flex flex-col items-center gap-2 py-6">
            <span className="text-risk-low text-2xl">&#10003;</span>
            <p className="text-sm text-[var(--color-text)]">{t.alertDrawer.alertSaved}</p>
          </div>
        ) : (
          <>
            {/* Condition */}
            <div className="flex flex-col gap-1 mb-3">
              <label className="text-xs text-[var(--color-text-muted)] uppercase">{t.alertDrawer.condition}</label>
              <select
                value={ruleType}
                onChange={(e) => setRuleType(e.target.value as AlertRuleType)}
                className="px-3 py-2 rounded-lg bg-surface border border-[var(--color-border)] text-sm text-[var(--color-text)] focus:outline-none focus:border-[var(--color-primary)]"
              >
                {RULE_TYPE_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>

            {/* Threshold */}
            <div className="flex flex-col gap-1 mb-4">
              <label className="text-xs text-[var(--color-text-muted)] uppercase">{t.alertDrawer.threshold}</label>
              <input
                type="number"
                step="any"
                value={threshold}
                onChange={(e) => setThreshold(e.target.value)}
                disabled={!selectedRule.hasThreshold}
                placeholder={selectedRule.hasThreshold ? "e.g. 3" : t.alertDrawer.na}
                className="px-3 py-2 rounded-lg bg-surface border border-[var(--color-border)] text-sm text-[var(--color-text)] placeholder-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-primary)] disabled:opacity-50"
              />
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleSave}
                className="flex-1 px-4 py-2.5 rounded-lg bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white text-sm font-medium transition-colors"
              >
                {t.alertDrawer.saveAlert}
              </button>
              <button
                onClick={onClose}
                className="px-4 py-2.5 rounded-lg border border-[var(--color-border)] text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
              >
                {t.common.cancel}
              </button>
            </div>

            {/* Link to advanced settings */}
            <p className="text-[10px] text-[var(--color-text-muted)]/60 mt-3 text-center">
              {t.alertDrawer.needMoreOptions}{" "}
              <a href={`/settings/alerts?ticker=${ticker}`} className="text-[var(--color-primary)] hover:text-[var(--color-primary)] transition-colors">
                {t.alertDrawer.openAdvanced}
              </a>
            </p>
          </>
        )}
      </div>
    </div>
  );
}
