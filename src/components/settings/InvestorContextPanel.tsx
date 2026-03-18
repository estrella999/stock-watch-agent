"use client";

import { useState } from "react";
import type { InvestorContext, RiskSensitivity, ReviewPlaybook, InvestmentHorizon, PlaybookStyle } from "@/types";
import { useInvestorContext } from "@/hooks/useInvestorContext";
import SectionCard from "@/components/cards/SectionCard";

const SENSITIVITY_OPTIONS: { value: RiskSensitivity; label: string; description: string }[] = [
  { value: "conservative", label: "Conservative", description: "Lower thresholds for elevated protocols. More frequent review recommendations." },
  { value: "moderate", label: "Moderate", description: "Default thresholds. Balanced between alerting and noise reduction." },
  { value: "aggressive", label: "Aggressive", description: "Higher thresholds. Only flag significant risk shifts." },
];

const PLAYBOOK_OPTIONS: { value: ReviewPlaybook; label: string; description: string }[] = [
  { value: "daily", label: "Daily Review", description: "Protocol next-review defaults to next trading day." },
  { value: "weekly", label: "Weekly Review", description: "Protocol next-review defaults to next Monday." },
  { value: "event_driven", label: "Event-Driven", description: "Review timing adapts to upcoming events (earnings, regulatory, etc.)." },
];

const HORIZON_OPTIONS: { value: InvestmentHorizon; label: string; description: string }[] = [
  { value: "short", label: "Short-Term", description: "< 1 year. Near-term catalysts and momentum prioritized." },
  { value: "medium", label: "Medium-Term", description: "1–3 years. Balance between catalysts and structural trends." },
  { value: "long", label: "Long-Term", description: "3+ years. Durable advantages over short-term volatility." },
];

const STYLE_OPTIONS: { value: PlaybookStyle; label: string; description: string }[] = [
  { value: "event_driven", label: "Event-Driven", description: "React to catalysts, earnings, and regulatory events." },
  { value: "long_term_compounder", label: "Long-Term Compounder", description: "Focus on durable moats and compounding growth." },
  { value: "conservative_monitor", label: "Conservative Monitor", description: "Minimize drawdowns. Tight risk thresholds." },
];

const ALL_SECTORS = [
  "Technology",
  "Communication Services",
  "Consumer Discretionary",
  "Healthcare",
  "Financials",
  "Energy",
  "Industrials",
];

function OptionGrid<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string; description: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={`text-left rounded-lg px-3 py-2.5 border transition-colors ${
            value === opt.value
              ? "border-accent/40 bg-accent/10"
              : "border-surface-border bg-surface-overlay/50 hover:border-surface-border/80"
          }`}
        >
          <span className={`text-sm font-medium block ${
            value === opt.value ? "text-accent-hover" : "text-slate-300"
          }`}>
            {opt.label}
          </span>
          <span className="text-[11px] text-slate-500 block mt-0.5">
            {opt.description}
          </span>
        </button>
      ))}
    </div>
  );
}

export default function InvestorContextPanel() {
  const { context, update } = useInvestorContext();
  const [draft, setDraft] = useState<InvestorContext>(context);
  const [mutedInput, setMutedInput] = useState("");
  const [excludedInput, setExcludedInput] = useState("");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    update(draft);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const toggleSector = (sector: string) => {
    const next = draft.focus_sectors.includes(sector)
      ? draft.focus_sectors.filter((s) => s !== sector)
      : [...draft.focus_sectors, sector];
    setDraft({ ...draft, focus_sectors: next });
  };

  const toggleRestrictedSector = (sector: string) => {
    const next = draft.restricted_sectors.includes(sector)
      ? draft.restricted_sectors.filter((s) => s !== sector)
      : [...draft.restricted_sectors, sector];
    setDraft({ ...draft, restricted_sectors: next });
  };

  const addMuted = () => {
    const ticker = mutedInput.trim().toUpperCase();
    if (ticker && !draft.muted_tickers.includes(ticker)) {
      setDraft({ ...draft, muted_tickers: [...draft.muted_tickers, ticker] });
      setMutedInput("");
    }
  };

  const removeMuted = (ticker: string) => {
    setDraft({ ...draft, muted_tickers: draft.muted_tickers.filter((t) => t !== ticker) });
  };

  const addExcluded = () => {
    const ticker = excludedInput.trim().toUpperCase();
    if (ticker && !draft.excluded_tickers.includes(ticker)) {
      setDraft({ ...draft, excluded_tickers: [...draft.excluded_tickers, ticker] });
      setExcludedInput("");
    }
  };

  const removeExcluded = (ticker: string) => {
    setDraft({ ...draft, excluded_tickers: draft.excluded_tickers.filter((t) => t !== ticker) });
  };

  const updateAllocation = (sector: string, value: string) => {
    const num = parseFloat(value);
    if (isNaN(num)) return;
    setDraft({
      ...draft,
      target_allocations: { ...draft.target_allocations, [sector]: Math.max(0, Math.min(100, num)) },
    });
  };

  return (
    <div className="flex flex-col gap-5">
      {/* ── Monitoring Preferences ── */}
      <SectionCard title="Monitoring Preferences">
        <p className="text-xs text-slate-500 mb-4">
          Context settings influence protocol assignment, alert sensitivity, event visibility, and review cadence across the system.
        </p>

        {/* Risk Sensitivity */}
        <div className="mb-5">
          <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 block mb-2">
            Risk Sensitivity
          </label>
          <OptionGrid options={SENSITIVITY_OPTIONS} value={draft.risk_sensitivity} onChange={(v) => setDraft({ ...draft, risk_sensitivity: v })} />
        </div>

        {/* Investment Horizon */}
        <div className="mb-5">
          <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 block mb-2">
            Investment Horizon
          </label>
          <OptionGrid options={HORIZON_OPTIONS} value={draft.investment_horizon} onChange={(v) => setDraft({ ...draft, investment_horizon: v })} />
        </div>

        {/* Playbook Style */}
        <div className="mb-5">
          <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 block mb-2">
            Playbook Style
          </label>
          <OptionGrid options={STYLE_OPTIONS} value={draft.playbook_style} onChange={(v) => setDraft({ ...draft, playbook_style: v })} />
        </div>

        {/* Review Playbook */}
        <div className="mb-5">
          <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 block mb-2">
            Review Cadence
          </label>
          <OptionGrid options={PLAYBOOK_OPTIONS} value={draft.review_playbook} onChange={(v) => setDraft({ ...draft, review_playbook: v })} />
        </div>

        {/* Focus Sectors */}
        <div className="mb-5">
          <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 block mb-2">
            Focus Sectors
          </label>
          <p className="text-[11px] text-slate-600 mb-2">
            Stocks in focus sectors receive increased event visibility and priority in stress monitoring.
          </p>
          <div className="flex flex-wrap gap-2">
            {ALL_SECTORS.map((sector) => (
              <button
                key={sector}
                onClick={() => toggleSector(sector)}
                className={`px-2.5 py-1 text-xs rounded-md border transition-colors ${
                  draft.focus_sectors.includes(sector)
                    ? "border-accent/40 bg-accent/10 text-accent-hover"
                    : "border-surface-border bg-surface-overlay/50 text-slate-400 hover:text-slate-300"
                }`}
              >
                {sector}
              </button>
            ))}
          </div>
        </div>

        {/* Muted Tickers */}
        <div className="mb-5">
          <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 block mb-2">
            Muted Tickers
          </label>
          <p className="text-[11px] text-slate-600 mb-2">
            Muted tickers are deprioritized in stress monitoring.
          </p>
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              value={mutedInput}
              onChange={(e) => setMutedInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addMuted())}
              placeholder="Enter ticker..."
              className="flex-1 px-3 py-1.5 text-sm rounded-md bg-surface border border-surface-border text-slate-200 placeholder-slate-500 focus:outline-none focus:border-accent transition-colors"
            />
            <button onClick={addMuted} className="px-3 py-1.5 text-sm rounded-md bg-surface-overlay border border-surface-border text-slate-300 hover:text-white transition-colors">
              Add
            </button>
          </div>
          <TickerChipList items={draft.muted_tickers} onRemove={removeMuted} emptyText="No tickers muted." />
        </div>
      </SectionCard>

      {/* ── Investment Plan ── */}
      <SectionCard title="Investment Plan">
        <p className="text-xs text-slate-500 mb-4">
          Define target allocations and portfolio rules. These drive the Allocation Drift Monitor on the Portfolio page.
        </p>

        {/* Target Allocations */}
        <div className="mb-5">
          <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 block mb-2">
            Target Sector Allocations (%)
          </label>
          <p className="text-[11px] text-slate-600 mb-3">
            Set your ideal portfolio weight for each sector. Remaining allocation is treated as cash or other assets.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {ALL_SECTORS.map((sector) => (
              <div key={sector} className="flex items-center gap-2 rounded-lg px-3 py-2 bg-surface-overlay/50 border border-surface-border">
                <span className="flex-1 text-xs text-slate-300">{sector}</span>
                <input
                  type="number"
                  min={0}
                  max={100}
                  step={1}
                  value={draft.target_allocations[sector] ?? 0}
                  onChange={(e) => updateAllocation(sector, e.target.value)}
                  className="w-16 px-2 py-1 text-sm text-right rounded-md bg-surface border border-surface-border text-slate-200 focus:outline-none focus:border-accent"
                />
                <span className="text-xs text-slate-500">%</span>
              </div>
            ))}
          </div>
          <p className="text-[10px] text-slate-600 mt-2">
            Total: {Object.values(draft.target_allocations).reduce((a, b) => a + b, 0)}% allocated
            {" · "}
            {Math.max(0, 100 - Object.values(draft.target_allocations).reduce((a, b) => a + b, 0))}% unallocated / cash
          </p>
        </div>

        {/* Weight Limits */}
        <div className="mb-5">
          <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 block mb-2">
            Portfolio Rules
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <NumberInput
              label="Max Single Stock"
              value={draft.max_single_stock_weight}
              onChange={(v) => setDraft({ ...draft, max_single_stock_weight: v })}
              suffix="%"
              min={5}
              max={50}
            />
            <NumberInput
              label="Max Sector Weight"
              value={draft.max_sector_weight}
              onChange={(v) => setDraft({ ...draft, max_sector_weight: v })}
              suffix="%"
              min={10}
              max={80}
            />
            <NumberInput
              label="Cash Minimum"
              value={draft.cash_minimum}
              onChange={(v) => setDraft({ ...draft, cash_minimum: v })}
              suffix="%"
              min={0}
              max={50}
            />
          </div>
        </div>

        {/* Restricted Sectors */}
        <div className="mb-5">
          <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 block mb-2">
            Restricted Sectors
          </label>
          <p className="text-[11px] text-slate-600 mb-2">
            Holdings in restricted sectors will be flagged as rule breaches in the Drift Monitor.
          </p>
          <div className="flex flex-wrap gap-2">
            {ALL_SECTORS.map((sector) => (
              <button
                key={sector}
                onClick={() => toggleRestrictedSector(sector)}
                className={`px-2.5 py-1 text-xs rounded-md border transition-colors ${
                  draft.restricted_sectors.includes(sector)
                    ? "border-risk-high/40 bg-risk-high/10 text-risk-high"
                    : "border-surface-border bg-surface-overlay/50 text-slate-400 hover:text-slate-300"
                }`}
              >
                {sector}
              </button>
            ))}
          </div>
        </div>

        {/* Excluded Tickers */}
        <div className="mb-5">
          <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 block mb-2">
            Excluded Tickers
          </label>
          <p className="text-[11px] text-slate-600 mb-2">
            Holdings of excluded tickers will be flagged as rule breaches.
          </p>
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              value={excludedInput}
              onChange={(e) => setExcludedInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addExcluded())}
              placeholder="Enter ticker..."
              className="flex-1 px-3 py-1.5 text-sm rounded-md bg-surface border border-surface-border text-slate-200 placeholder-slate-500 focus:outline-none focus:border-accent transition-colors"
            />
            <button onClick={addExcluded} className="px-3 py-1.5 text-sm rounded-md bg-surface-overlay border border-surface-border text-slate-300 hover:text-white transition-colors">
              Add
            </button>
          </div>
          <TickerChipList items={draft.excluded_tickers} onRemove={removeExcluded} emptyText="No tickers excluded." />
        </div>
      </SectionCard>

      {/* ── Context Influence Preview ── */}
      <SectionCard title="How This Affects Your Dashboard">
        <div className="flex flex-col gap-2 text-xs text-slate-400">
          <InfluenceRow
            label="Stress Ranking"
            description={`Focus sectors (${draft.focus_sectors.length > 0 ? draft.focus_sectors.join(", ") : "none"}) receive increased visibility in "Needs Attention Now".`}
          />
          <InfluenceRow
            label="Portfolio Drift"
            description={`Allocation Drift Monitor compares holdings against your ${Object.values(draft.target_allocations).reduce((a, b) => a + b, 0)}% sector plan + ${draft.cash_minimum}% cash floor.`}
          />
          <InfluenceRow
            label="Research Brief"
            description={`${draft.investment_horizon === "short" ? "Near-term catalysts prioritized" : draft.investment_horizon === "long" ? "Structural risks weighted higher" : "Balanced catalyst/risk view"}. ${draft.playbook_style === "conservative_monitor" ? "Elevated protocols trigger at lower thresholds." : ""}`}
          />
          <InfluenceRow
            label="Risk Protocol"
            description={`${draft.risk_sensitivity.charAt(0).toUpperCase() + draft.risk_sensitivity.slice(1)} sensitivity applied. ${draft.review_playbook === "event_driven" ? "Review timing adapts to events." : `Review defaults to ${draft.review_playbook} cadence.`}`}
          />
        </div>
      </SectionCard>

      {/* Save */}
      <div className="flex items-center gap-3">
        <button
          onClick={handleSave}
          className="px-4 py-2 text-sm font-medium rounded-md bg-accent hover:bg-accent-hover text-white transition-colors"
        >
          Save Investment Plan
        </button>
        {saved && (
          <span className="text-xs text-risk-low font-medium">
            Saved — plan will influence monitoring, drift analysis, and research briefs across all pages.
          </span>
        )}
      </div>
    </div>
  );
}

function NumberInput({
  label,
  value,
  onChange,
  suffix,
  min,
  max,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  suffix: string;
  min: number;
  max: number;
}) {
  return (
    <div className="flex flex-col gap-1 rounded-lg px-3 py-2.5 bg-surface-overlay/50 border border-surface-border">
      <label className="text-[10px] text-slate-500 uppercase">{label}</label>
      <div className="flex items-center gap-1">
        <input
          type="number"
          min={min}
          max={max}
          step={1}
          value={value}
          onChange={(e) => {
            const v = parseInt(e.target.value);
            if (!isNaN(v)) onChange(Math.max(min, Math.min(max, v)));
          }}
          className="w-16 px-2 py-1 text-sm rounded-md bg-surface border border-surface-border text-slate-200 focus:outline-none focus:border-accent"
        />
        <span className="text-xs text-slate-500">{suffix}</span>
      </div>
    </div>
  );
}

function TickerChipList({
  items,
  onRemove,
  emptyText,
}: {
  items: string[];
  onRemove: (t: string) => void;
  emptyText: string;
}) {
  if (items.length === 0) {
    return <p className="text-xs text-slate-600">{emptyText}</p>;
  }
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <span
          key={t}
          className="inline-flex items-center gap-1 px-2 py-0.5 text-xs rounded-md bg-surface-overlay border border-surface-border text-slate-400"
        >
          {t}
          <button onClick={() => onRemove(t)} className="text-slate-600 hover:text-risk-high transition-colors">
            &times;
          </button>
        </span>
      ))}
    </div>
  );
}

function InfluenceRow({ label, description }: { label: string; description: string }) {
  return (
    <div className="flex items-start gap-3 rounded-lg px-3 py-2 bg-surface-overlay/30 border border-surface-border">
      <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wider text-plan-light bg-plan/10 border border-plan/20 rounded px-1.5 py-0.5 mt-px">
        {label}
      </span>
      <p className="text-slate-400 leading-relaxed">{description}</p>
    </div>
  );
}
