"use client";

import { useAlerts } from "@/hooks/useAlerts";
import SectionCard from "@/components/cards/SectionCard";
import AlertRuleBuilder from "@/components/alerts/AlertRuleBuilder";
import type { AlertRuleType } from "@/types";

const RULE_LABELS: Record<AlertRuleType, string> = {
  risk_high: "Risk level becomes High",
  risk_rising: "Risk trend is Rising",
  daily_drop: "Daily drop exceeds threshold",
  bearish_news_count: "Bearish news count exceeds threshold",
  high_importance_bearish_news: "High-importance bearish news exists",
};

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const hours = Math.floor(diff / 3_600_000);
  if (hours < 1) return "< 1h ago";
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

interface AlertsPanelProps {
  defaultTicker?: string;
}

export default function AlertsPanel({ defaultTicker = "" }: AlertsPanelProps) {
  const { rules, history, addRule, toggleRule, deleteRule, clearHistory } =
    useAlerts();

  return (
    <div className="flex flex-col gap-5">
      <SectionCard title="New Alert Rule">
        <AlertRuleBuilder
          onSubmit={addRule}
          defaultTicker={defaultTicker}
        />
      </SectionCard>

      <SectionCard
        title="Saved Rules"
        action={
          <span className="text-xs text-slate-500">
            {rules.length} rule{rules.length !== 1 ? "s" : ""}
          </span>
        }
      >
        {rules.length === 0 ? (
          <p className="text-sm text-slate-500">No rules configured.</p>
        ) : (
          <div className="flex flex-col divide-y divide-surface-border">
            {rules.map((rule) => (
              <div
                key={rule.id}
                className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        rule.active ? "bg-risk-low" : "bg-slate-600"
                      }`}
                    />
                    <span className="text-sm text-slate-200 font-medium">
                      {rule.target}
                    </span>
                    <span className="text-xs text-slate-500 px-1.5 py-0.5 rounded bg-surface-overlay">
                      {rule.scope}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5 ml-4">
                    {RULE_LABELS[rule.rule_type]}
                    {rule.threshold_value != null &&
                      ` (>${rule.threshold_value})`}
                  </p>
                  {rule.last_triggered_at && (
                    <p className="text-xs text-slate-600 mt-0.5 ml-4">
                      Last triggered: {timeAgo(rule.last_triggered_at)}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => toggleRule(rule.id)}
                    className={`px-2.5 py-1 text-xs rounded-md border transition-colors ${
                      rule.active
                        ? "bg-risk-low/10 text-risk-low border-risk-low/20"
                        : "bg-surface-overlay text-slate-500 border-surface-border"
                    }`}
                  >
                    {rule.active ? "Active" : "Paused"}
                  </button>
                  <button
                    onClick={() => deleteRule(rule.id)}
                    className="px-2 py-1 text-xs text-slate-600 hover:text-risk-high transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </SectionCard>

      <SectionCard
        title="Triggered Alerts History"
        action={
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-medium uppercase tracking-wider text-slate-600 bg-surface-overlay border border-surface-border rounded px-1.5 py-px">
              Simulated
            </span>
            {history.length > 0 && (
              <button
                onClick={clearHistory}
                className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
              >
                Clear
              </button>
            )}
          </div>
        }
      >
        {history.length === 0 ? (
          <p className="text-sm text-slate-500">No alerts triggered yet.</p>
        ) : (
          <div className="flex flex-col divide-y divide-surface-border">
            {history.map((alert) => (
              <div
                key={alert.id}
                className="flex items-start justify-between py-3 first:pt-0 last:pb-0"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-risk-high" />
                    <span className="text-sm text-slate-200 font-medium">
                      {alert.target}
                    </span>
                    <span className="text-xs text-slate-500 px-1.5 py-0.5 rounded bg-surface-overlay">
                      {RULE_LABELS[alert.rule_type]}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 ml-4">
                    {alert.message}
                  </p>
                </div>
                <span className="text-xs text-slate-600 shrink-0 ml-4">
                  {timeAgo(alert.triggered_at)}
                </span>
              </div>
            ))}
          </div>
        )}
      </SectionCard>
    </div>
  );
}
