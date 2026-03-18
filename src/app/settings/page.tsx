"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import AlertsPanel from "@/components/settings/AlertsPanel";
import InvestorContextPanel from "@/components/settings/InvestorContextPanel";
import SystemQualityPanel from "@/components/settings/SystemQualityPanel";

const TABS = [
  { id: "alerts", label: "Alerts" },
  { id: "context", label: "Investment Plan" },
  { id: "quality", label: "System Quality" },
] as const;

type TabId = (typeof TABS)[number]["id"];

export default function SettingsPage() {
  return (
    <Suspense
      fallback={
        <div className="text-slate-500 text-sm py-20 text-center">
          Loading...
        </div>
      }
    >
      <SettingsPageInner />
    </Suspense>
  );
}

function SettingsPageInner() {
  const searchParams = useSearchParams();
  const defaultTicker = searchParams.get("ticker")?.toUpperCase() ?? "";
  const initialTab = (searchParams.get("tab") as TabId) || "alerts";
  const [activeTab, setActiveTab] = useState<TabId>(initialTab);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-white">Settings</h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Configure alerts, investor context, and review system quality.
        </p>
      </div>

      {/* Tab bar */}
      <div className="flex items-center gap-1 mb-6 border-b border-surface-border">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2.5 text-sm font-medium transition-colors border-b-2 -mb-px ${
              activeTab === tab.id
                ? "border-accent text-accent-hover"
                : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            {tab.label}
            {tab.id === "quality" && (
              <span className="ml-1.5 text-[9px] font-semibold uppercase tracking-wider text-slate-600 bg-surface-overlay border border-surface-border rounded px-1 py-px">
                Showcase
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
