"use client";

import { useState, useEffect, useRef } from "react";
import type { AlertRuleType } from "@/types";

interface SetAlertDrawerProps {
  ticker: string;
  open: boolean;
  onClose: () => void;
}

const RULE_TYPE_OPTIONS: { value: AlertRuleType; label: string; hasThreshold: boolean }[] = [
  { value: "risk_high", label: "Risk level becomes High", hasThreshold: false },
  { value: "risk_rising", label: "Risk trend is Rising", hasThreshold: false },
  { value: "daily_drop", label: "Daily drop exceeds %", hasThreshold: true },
  { value: "bearish_news_count", label: "Bearish news count exceeds", hasThreshold: true },
  { value: "high_importance_bearish_news", label: "High-importance bearish news exists", hasThreshold: false },
];

const ALERTS_KEY = "swa-alert-rules";

export default function SetAlertDrawer({ ticker, open, onClose }: SetAlertDrawerProps) {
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
      <div className="w-full sm:max-w-md bg-surface-raised border border-surface-border rounded-t-2xl sm:rounded-2xl p-5 shadow-2xl animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-white">
            Set Alert — {ticker}
          </h3>
          <button
            onClick={onClose}
            className="text-slate-500 hover:text-slate-300 text-lg leading-none transition-colors"
          >
            &times;
          </button>
        </div>

        {saved ? (
          <div className="flex flex-col items-center gap-2 py-6">
            <span className="text-risk-low text-2xl">&#10003;</span>
            <p className="text-sm text-slate-300">Alert saved</p>
          </div>
        ) : (
          <>
            {/* Condition */}
            <div className="flex flex-col gap-1 mb-3">
              <label className="text-xs text-slate-500 uppercase">Condition</label>
              <select
                value={ruleType}
                onChange={(e) => setRuleType(e.target.value as AlertRuleType)}
                className="px-3 py-2 rounded-lg bg-surface border border-surface-border text-sm text-slate-200 focus:outline-none focus:border-accent"
              >
                {RULE_TYPE_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>

            {/* Threshold */}
            <div className="flex flex-col gap-1 mb-4">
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

            {/* Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleSave}
                className="flex-1 px-4 py-2.5 rounded-lg bg-accent hover:bg-accent-hover text-white text-sm font-medium transition-colors"
              >
                Save Alert
              </button>
              <button
                onClick={onClose}
                className="px-4 py-2.5 rounded-lg border border-surface-border text-sm text-slate-400 hover:text-slate-200 transition-colors"
              >
                Cancel
              </button>
            </div>

            {/* Link to advanced settings */}
            <p className="text-[10px] text-slate-600 mt-3 text-center">
              Need more options?{" "}
              <a href={`/settings/alerts?ticker=${ticker}`} className="text-accent hover:text-accent-hover transition-colors">
                Open Advanced Settings
              </a>
            </p>
          </>
        )}
      </div>
    </div>
  );
}
