"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import AlertsPanel from "@/components/settings/AlertsPanel";
import InvestorContextPanel from "@/components/settings/InvestorContextPanel";
import SystemQualityPanel from "@/components/settings/SystemQualityPanel";
import { useLocale } from "@/i18n/context";

const TAB_IDS = ["alerts", "context", "quality"] as const;
type TabId = (typeof TAB_IDS)[number];

export default function SettingsPage() {
  return (
    <Suspense
      fallback={<div className="text-[var(--color-text-muted)] text-sm py-20 text-center" />}
    >
      <SettingsPageInner />
    </Suspense>
  );
}

function SettingsPageInner() {
  const { t } = useLocale();
  const searchParams = useSearchParams();
  const defaultTicker = searchParams.get("ticker")?.toUpperCase() ?? "";
  const initialTab = (searchParams.get("tab") as TabId) || "alerts";
  const [activeTab, setActiveTab] = useState<TabId>(initialTab);

  const TABS: { id: TabId; label: string }[] = [
    { id: "alerts", label: t.settingsPage.alerts },
    { id: "context", label: t.settingsPage.investmentPlan },
    { id: "quality", label: t.settingsPage.systemQuality },
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-[var(--color-text)]">{t.settingsPage.title}</h1>
        <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
          {t.settingsPage.subtitle}
        </p>
      </div>

      {/* Tab bar */}
      <div className="flex items-center gap-1 mb-6 border-b border-[var(--color-border)]">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2.5 text-sm font-medium transition-colors border-b-2 -mb-px ${
              activeTab === tab.id
                ? "border-[var(--color-primary)] text-[var(--color-primary)]"
                : "border-transparent text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
            }`}
          >
            {tab.label}
            {tab.id === "quality" && (
              <span className="ml-1.5 text-[9px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]/60 bg-[var(--color-surface-overlay)] border border-[var(--color-border)] rounded px-1 py-px">
                {t.settingsPage.showcase}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === "alerts" && (
        <AlertsPanel defaultTicker={defaultTicker} />
      )}
      {activeTab === "context" && <InvestorContextPanel />}
      {activeTab === "quality" && <SystemQualityPanel />}
    </div>
  );
}
