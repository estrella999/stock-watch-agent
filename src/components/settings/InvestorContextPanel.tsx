"use client";

import { useState } from "react";
import type { InvestorContext, RiskSensitivity, ReviewPlaybook, InvestmentHorizon, PlaybookStyle } from "@/types";
import { useInvestorContext } from "@/hooks/useInvestorContext";
import SectionCard from "@/components/cards/SectionCard";
import { useLocale } from "@/i18n/context";
import { useToast } from "@/components/shared/Toast";

const SECTOR_KEYS = [
  "technology",
  "communicationServices",
  "consumerDiscretionary",
  "healthcare",
  "financials",
  "energy",
  "industrials",
] as const;

const SECTOR_RAW = [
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
              ? "border-l-4 border-l-[var(--color-primary)] border-[var(--color-primary)]/40 bg-[var(--color-primary)]/15"
              : "border-[var(--color-border)] bg-[var(--color-surface-overlay)] hover:border-[var(--color-border)]"
          }`}
        >
          <span className={`text-sm font-medium block ${
            value === opt.value ? "text-[var(--color-primary)]" : "text-[var(--color-text)]"
          }`}>
            {value === opt.value && <span className="mr-1">&#10003;</span>}
            {opt.label}
          </span>
          <span className="text-[11px] text-[var(--color-text-muted)] block mt-0.5">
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
  const { t } = useLocale();
  const { toast } = useToast();

  const sectorDisplayNames: Record<string, string> = {
    Technology: t.investorPanel.technology,
    "Communication Services": t.investorPanel.communicationServices,
    "Consumer Discretionary": t.investorPanel.consumerDiscretionary,
    Healthcare: t.investorPanel.healthcare,
    Financials: t.investorPanel.financials,
    Energy: t.investorPanel.energy,
    Industrials: t.investorPanel.industrials,
  };

  const sensitivityOptions: { value: RiskSensitivity; label: string; description: string }[] = [
    { value: "conservative", label: t.investorPanel.conservative, description: t.investorPanel.conservativeDesc },
    { value: "moderate", label: t.investorPanel.moderate, description: t.investorPanel.moderateDesc },
    { value: "aggressive", label: t.investorPanel.aggressive, description: t.investorPanel.aggressiveDesc },
  ];

  const playbookOptions: { value: ReviewPlaybook; label: string; description: string }[] = [
    { value: "daily", label: t.investorPanel.dailyReview, description: t.investorPanel.dailyReviewDesc },
    { value: "weekly", label: t.investorPanel.weeklyReview, description: t.investorPanel.weeklyReviewDesc },
    { value: "event_driven", label: t.investorPanel.eventDrivenReview, description: t.investorPanel.eventDrivenReviewDesc },
  ];

  const horizonOptions: { value: InvestmentHorizon; label: string; description: string }[] = [
    { value: "short", label: t.investorPanel.shortTerm, description: t.investorPanel.shortTermDesc },
    { value: "medium", label: t.investorPanel.mediumTerm, description: t.investorPanel.mediumTermDesc },
    { value: "long", label: t.investorPanel.longTerm, description: t.investorPanel.longTermDesc },
  ];

  const styleOptions: { value: PlaybookStyle; label: string; description: string }[] = [
    { value: "event_driven", label: t.investorPanel.eventDriven, description: t.investorPanel.eventDrivenDesc },
    { value: "long_term_compounder", label: t.investorPanel.longTermCompounder, description: t.investorPanel.longTermCompounderDesc },
    { value: "conservative_monitor", label: t.investorPanel.conservativeMonitor, description: t.investorPanel.conservativeMonitorDesc },
  ];

  const handleSave = () => {
    update(draft);
    toast(t.investorPanel.planSaved, "success");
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

  const [advancedOpen, setAdvancedOpen] = useState(false);

  const planRiskOptions: { value: RiskSensitivity; label: string; description: string }[] = [
    { value: "conservative", label: t.plan.conservative, description: t.plan.conservativeDesc },
    { value: "moderate", label: t.plan.balanced, description: t.plan.balancedDesc },
    { value: "aggressive", label: t.plan.aggressive, description: t.plan.aggressiveDesc },
  ];

  const planHorizonOptions: { value: InvestmentHorizon; label: string; description: string }[] = [
    { value: "short", label: t.plan.short, description: t.plan.shortDesc },
    { value: "medium", label: t.plan.medium, description: t.plan.mediumDesc },
    { value: "long", label: t.plan.long, description: t.plan.longDesc },
  ];

  return (
    <div className="flex flex-col gap-5">
      {/* ── My Investment Plan (simplified) ── */}
      <SectionCard title={t.plan.title}>
        {/* Risk Style */}
        <div className="mb-5">
          <label className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] block mb-2">
            {t.plan.riskStyleLabel}
          </label>
          <OptionGrid options={planRiskOptions} value={draft.risk_sensitivity} onChange={(v) => setDraft({ ...draft, risk_sensitivity: v })} />
        </div>

        {/* Investment Horizon */}
        <div className="mb-4">
          <label className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] block mb-2">
            {t.plan.horizonLabel}
          </label>
          <OptionGrid options={planHorizonOptions} value={draft.investment_horizon} onChange={(v) => setDraft({ ...draft, investment_horizon: v })} />
        </div>

        <p className="text-[10px] text-[var(--color-text-muted)] mb-4">
          {t.plan.helper}
        </p>

        {/* ── Advanced Settings (accordion) ── */}
        <div className="border-t border-[var(--color-border)] pt-3">
          <button
            onClick={() => setAdvancedOpen(!advancedOpen)}
            className="flex items-center justify-between w-full text-left"
          >
            <span className="text-xs font-medium text-[var(--color-text-muted)]">
              {t.plan.advancedTitle}
            </span>
            <span className="text-[10px] text-[var(--color-text-muted)] transition-transform duration-200" style={{ transform: advancedOpen ? "rotate(180deg)" : "rotate(0deg)" }}>
              ▼
            </span>
          </button>
          {advancedOpen && (
            <div className="mt-3 animate-fade-in">
              <p className="text-[10px] text-[var(--color-text-muted)] mb-4">
                {t.plan.advancedDesc}
              </p>

              {/* Playbook Style */}
              <div className="mb-5">
                <label className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] block mb-2">
                  {t.investorPanel.playbookStyle}
                </label>
                <OptionGrid options={styleOptions} value={draft.playbook_style} onChange={(v) => setDraft({ ...draft, playbook_style: v })} />
              </div>

        {/* Review Playbook */}
              <div className="mb-5">
                <label className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] block mb-2">
                  {t.investorPanel.reviewCadence}
                </label>
                <OptionGrid options={playbookOptions} value={draft.review_playbook} onChange={(v) => setDraft({ ...draft, review_playbook: v })} />
              </div>

              {/* Focus Sectors */}
              <div className="mb-5">
                <label className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] block mb-2">
                  {t.investorPanel.focusSectors}
                </label>
                <p className="text-[11px] text-[var(--color-text-muted)]/60 mb-2">
                  {t.investorPanel.focusSectorsDesc}
                </p>
                <div className="flex flex-wrap gap-2">
                  {SECTOR_RAW.map((sector) => (
                    <button
                      key={sector}
                      onClick={() => toggleSector(sector)}
                      className={`px-2.5 py-1 text-xs rounded-md border transition-colors ${
                        draft.focus_sectors.includes(sector)
                          ? "border-[var(--color-primary)]/40 bg-[var(--color-primary)]/10 text-[var(--color-primary)]"
                          : "border-[var(--color-border)] bg-[var(--color-surface-overlay)] text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
                      }`}
                    >
                      {sectorDisplayNames[sector] ?? sector}
                    </button>
                  ))}
                </div>
              </div>

              {/* Muted Tickers */}
              <div className="mb-5">
                <label className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] block mb-2">
                  {t.investorPanel.mutedTickers}
                </label>
                <p className="text-[11px] text-[var(--color-text-muted)]/60 mb-2">
                  {t.investorPanel.mutedTickersDesc}
                </p>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={mutedInput}
                    onChange={(e) => setMutedInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addMuted())}
                    placeholder={t.investorPanel.enterTicker}
                    className="flex-1 px-3 py-1.5 text-sm rounded-md bg-surface border border-[var(--color-border)] text-[var(--color-text)] placeholder-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                  />
                  <button onClick={addMuted} className="px-3 py-1.5 text-sm rounded-md bg-[var(--color-surface-overlay)] border border-[var(--color-border)] text-[var(--color-text)] hover:text-[var(--color-text)] transition-colors">
                    {t.investorPanel.add}
                  </button>
                </div>
                <TickerChipList items={draft.muted_tickers} onRemove={removeMuted} emptyText={t.investorPanel.noTickersMuted} />
              </div>

              {/* ── Allocation & Rules (from old Investment Plan) ── */}
        <p className="text-xs text-[var(--color-text-muted)] mb-4">
          {t.investorPanel.investmentPlanDesc}
        </p>

        {/* Target Allocations */}
        <div className="mb-5">
          <label className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] block mb-2">
            {t.investorPanel.targetAllocations}
          </label>
          <p className="text-[11px] text-[var(--color-text-muted)]/60 mb-3">
            {t.investorPanel.targetAllocationsDesc}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {SECTOR_RAW.map((sector) => (
              <div key={sector} className="flex items-center gap-2 rounded-lg px-3 py-2 bg-[var(--color-surface-overlay)] border border-[var(--color-border)]">
                <span className="flex-1 text-xs text-[var(--color-text)]">{sectorDisplayNames[sector] ?? sector}</span>
                <input
                  type="number"
                  min={0}
                  max={100}
                  step={1}
                  value={draft.target_allocations[sector] ?? 0}
                  onChange={(e) => updateAllocation(sector, e.target.value)}
                  className="w-16 px-2 py-1 text-sm text-right rounded-md bg-surface border border-[var(--color-border)] text-[var(--color-text)] focus:outline-none focus:border-[var(--color-primary)]"
                />
                <span className="text-xs text-[var(--color-text-muted)]">%</span>
              </div>
            ))}
          </div>
          <p className="text-[10px] text-[var(--color-text-muted)]/60 mt-2">
            Total: {Object.values(draft.target_allocations).reduce((a, b) => a + b, 0)}% {t.investorPanel.totalAllocated}
            {" · "}
            {Math.max(0, 100 - Object.values(draft.target_allocations).reduce((a, b) => a + b, 0))}% {t.investorPanel.unallocated}
          </p>
        </div>

        {/* Weight Limits */}
        <div className="mb-5">
          <label className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] block mb-2">
            {t.investorPanel.portfolioRules}
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <NumberInput
              label={t.investorPanel.maxSingleStock}
              value={draft.max_single_stock_weight}
              onChange={(v) => setDraft({ ...draft, max_single_stock_weight: v })}
              suffix="%"
              min={5}
              max={50}
            />
            <NumberInput
              label={t.investorPanel.maxSectorWeight}
              value={draft.max_sector_weight}
              onChange={(v) => setDraft({ ...draft, max_sector_weight: v })}
              suffix="%"
              min={10}
              max={80}
            />
            <NumberInput
              label={t.investorPanel.cashMinimum}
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
          <label className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] block mb-2">
            {t.investorPanel.restrictedSectors}
          </label>
          <p className="text-[11px] text-[var(--color-text-muted)]/60 mb-2">
            {t.investorPanel.restrictedSectorsDesc}
          </p>
          <div className="flex flex-wrap gap-2">
            {SECTOR_RAW.map((sector) => (
              <button
                key={sector}
                onClick={() => toggleRestrictedSector(sector)}
                className={`px-2.5 py-1 text-xs rounded-md border transition-colors ${
                  draft.restricted_sectors.includes(sector)
                    ? "border-risk-high/40 bg-risk-high/10 text-risk-high"
                    : "border-[var(--color-border)] bg-[var(--color-surface-overlay)] text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
                }`}
              >
                {sectorDisplayNames[sector] ?? sector}
              </button>
            ))}
          </div>
        </div>

        {/* Excluded Tickers */}
        <div className="mb-5">
          <label className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] block mb-2">
            {t.investorPanel.excludedTickers}
          </label>
          <p className="text-[11px] text-[var(--color-text-muted)]/60 mb-2">
            {t.investorPanel.excludedTickersDesc}
          </p>
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              value={excludedInput}
              onChange={(e) => setExcludedInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addExcluded())}
              placeholder={t.investorPanel.enterTicker}
              className="flex-1 px-3 py-1.5 text-sm rounded-md bg-surface border border-[var(--color-border)] text-[var(--color-text)] placeholder-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-primary)] transition-colors"
            />
            <button onClick={addExcluded} className="px-3 py-1.5 text-sm rounded-md bg-[var(--color-surface-overlay)] border border-[var(--color-border)] text-[var(--color-text)] hover:text-[var(--color-text)] transition-colors">
              {t.investorPanel.add}
            </button>
          </div>
              <TickerChipList items={draft.excluded_tickers} onRemove={removeExcluded} emptyText={t.investorPanel.noTickersExcluded} />
              </div>
            </div>
          )}
        </div>
      </SectionCard>

      {/* Save */}
      <div className="flex items-center gap-3">
        <button
          onClick={handleSave}
          className="px-4 py-2 text-sm font-medium rounded-md bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white transition-colors"
        >
          {t.investorPanel.savePlan}
        </button>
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
    <div className="flex flex-col gap-1 rounded-lg px-3 py-2.5 bg-[var(--color-surface-overlay)] border border-[var(--color-border)]">
      <label className="text-[10px] text-[var(--color-text-muted)] uppercase">{label}</label>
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
          className="w-16 px-2 py-1 text-sm rounded-md bg-surface border border-[var(--color-border)] text-[var(--color-text)] focus:outline-none focus:border-[var(--color-primary)]"
        />
        <span className="text-xs text-[var(--color-text-muted)]">{suffix}</span>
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
    return <p className="text-xs text-[var(--color-text-muted)]/60">{emptyText}</p>;
  }
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <span
          key={t}
          className="inline-flex items-center gap-1 px-2 py-0.5 text-xs rounded-md bg-[var(--color-surface-overlay)] border border-[var(--color-border)] text-[var(--color-text-muted)]"
        >
          {t}
          <button onClick={() => onRemove(t)} className="text-[var(--color-text-muted)]/60 hover:text-risk-high transition-colors">
            &times;
          </button>
        </span>
      ))}
    </div>
  );
}

function InfluenceRow({ label, description }: { label: string; description: string }) {
  return (
    <div className="flex items-start gap-3 rounded-lg px-3 py-2 bg-[var(--color-surface-overlay)] border border-[var(--color-border)]">
      <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wider text-[var(--color-primary)] bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20 rounded px-1.5 py-0.5 mt-px">
        {label}
      </span>
      <p className="text-[var(--color-text-muted)] leading-relaxed">{description}</p>
    </div>
  );
}
