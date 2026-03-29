"use client";

import { useAlerts } from "@/hooks/useAlerts";
import SectionCard from "@/components/cards/SectionCard";
import AlertRuleBuilder from "@/components/alerts/AlertRuleBuilder";
import type { AlertRuleType } from "@/types";
import { useLocale } from "@/i18n/context";
import { tTimeAgo } from "@/i18n/helpers";
import { alertMessageZh } from "@/i18n/contentZh";

function useRuleLabels(): Record<AlertRuleType, string> {
  const { t } = useLocale();
  return {
    risk_high: t.alertDrawer.riskHigh,
    risk_rising: t.alertDrawer.riskRising,
    daily_drop: t.alertDrawer.dailyDrop,
    bearish_news_count: t.alertDrawer.bearishCount,
    high_importance_bearish_news: t.alertDrawer.highImportanceBearish,
  };
}

// timeAgo is now handled by tTimeAgo from helpers

interface AlertsPanelProps {
  defaultTicker?: string;
}

export default function AlertsPanel({ defaultTicker = "" }: AlertsPanelProps) {
  const { rules, history, addRule, toggleRule, deleteRule, clearHistory } =
    useAlerts();
  const { t, locale } = useLocale();
  const RULE_LABELS = useRuleLabels();

  return (
    <div className="flex flex-col gap-5">
      <SectionCard title={t.alertsPanel.newAlertRule}>
        <AlertRuleBuilder
          onSubmit={addRule}
          defaultTicker={defaultTicker}
        />
      </SectionCard>

      <SectionCard
        title={t.alertsPanel.savedRules}
        action={
          <span className="text-xs text-[var(--color-text-muted)]">
            {rules.length} {t.alertsPanel.rules}
          </span>
        }
      >
        {rules.length === 0 ? (
          <p className="text-sm text-[var(--color-text-muted)]">{t.alertsPanel.noRules}</p>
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
                        rule.active ? "bg-risk-low" : "bg-[var(--color-neutral)]"
                      }`}
                    />
                    <span className="text-sm text-[var(--color-text)] font-medium">
                      {rule.target}
                    </span>
                    <span className="text-xs text-[var(--color-text-muted)] px-1.5 py-0.5 rounded bg-[var(--color-surface-overlay)]">
                      {rule.scope}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--color-text-muted)] mt-0.5 ml-4">
                    {RULE_LABELS[rule.rule_type]}
                    {rule.threshold_value != null &&
                      ` (>${rule.threshold_value})`}
                  </p>
                  {rule.last_triggered_at && (
                    <p className="text-xs text-[var(--color-text-muted)]/60 mt-0.5 ml-4">
                      {t.alertsPanel.lastTriggered} {tTimeAgo(t, rule.last_triggered_at)}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => toggleRule(rule.id)}
                    className={`px-2.5 py-1 text-xs rounded-md border transition-colors ${
                      rule.active
                        ? "bg-risk-low/10 text-risk-low border-risk-low/20"
                        : "bg-[var(--color-surface-overlay)] text-[var(--color-text-muted)] border-[var(--color-border)]"
                    }`}
                  >
                    {rule.active ? t.common.active : t.common.paused}
                  </button>
                  <button
                    onClick={() => deleteRule(rule.id)}
                    className="px-2 py-1 text-xs text-[var(--color-text-muted)]/60 hover:text-risk-high transition-colors"
                  >
                    {t.common.delete}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </SectionCard>

      <SectionCard
        title={t.alertsPanel.triggeredHistory}
        action={
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-medium uppercase tracking-wider text-[var(--color-text-muted)]/60 bg-[var(--color-surface-overlay)] border border-[var(--color-border)] rounded px-1.5 py-px">
              {t.alertsPanel.simulated}
            </span>
            {history.length > 0 && (
              <button
                onClick={clearHistory}
                className="text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
              >
                {t.alertsPanel.clear}
              </button>
            )}
          </div>
        }
      >
        {history.length === 0 ? (
          <p className="text-sm text-[var(--color-text-muted)]">{t.alertsPanel.noAlerts}</p>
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
                    <span className="text-sm text-[var(--color-text)] font-medium">
                      {alert.target}
                    </span>
                    <span className="text-xs text-[var(--color-text-muted)] px-1.5 py-0.5 rounded bg-[var(--color-surface-overlay)]">
                      {RULE_LABELS[alert.rule_type]}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--color-text-muted)] mt-1 ml-4">
                    {locale === "zh" ? (alertMessageZh[alert.message] ?? alert.message) : alert.message}
                  </p>
                </div>
                <span className="text-xs text-[var(--color-text-muted)]/60 shrink-0 ml-4">
                  {tTimeAgo(t, alert.triggered_at)}
                </span>
              </div>
            ))}
          </div>
        )}
      </SectionCard>
    </div>
  );
}
