"use client";

import { useState } from "react";
import type { DriftResult, SectorDrift, RuleBreach } from "@/types";
import SectionCard from "@/components/cards/SectionCard";
import EvidenceBlock from "@/components/shared/EvidenceBlock";
import { useLocale } from "@/i18n/context";
import { tSector } from "@/i18n/helpers";

interface DriftModuleProps {
  drift: DriftResult;
}

const severityColors: Record<DriftResult["overall_drift_severity"], string> = {
  none: "text-risk-low bg-risk-low/10 border-risk-low/25",
  minor: "text-risk-medium bg-risk-medium/10 border-risk-medium/25",
  material: "text-risk-high bg-risk-high/10 border-risk-high/25",
};

export default function DriftModule({ drift }: DriftModuleProps) {
  const [showDraft, setShowDraft] = useState(false);
  const { t } = useLocale();

  const severityLabels: Record<DriftResult["overall_drift_severity"], string> = {
    none: t.drift.onPlan,
    minor: t.drift.minorDrift,
    material: t.drift.materialDrift,
  };

  const breachTypeLabel: Record<RuleBreach["type"], string> = {
    single_stock_max: t.drift.concentration,
    sector_max: t.drift.sectorLimit,
    cash_minimum: t.drift.cashFloor,
    restricted_sector: t.drift.restricted,
    excluded_ticker: t.drift.excluded,
  };

  const badge = { label: severityLabels[drift.overall_drift_severity], color: severityColors[drift.overall_drift_severity] };

  return (
    <SectionCard
      title={t.drift.title}
      action={
        <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border ${badge.color}`}>
          {badge.label}
        </span>
      }
    >
      {/* Helper */}
      <p className="text-xs text-[var(--color-text-muted)] mb-4">
        {t.drift.helper}
      </p>

      {/* Rule Breaches */}
      {drift.rule_breaches.length > 0 && (
        <div className="mb-4">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] block mb-2">
            {t.drift.ruleBreaches} ({drift.rule_breaches.length})
          </span>
          <div className="flex flex-col gap-1.5">
            {drift.rule_breaches.map((breach, i) => (
              <div
                key={i}
                className={`flex items-start gap-2 rounded-lg px-3 py-2 border ${
                  breach.severity === "breach"
                    ? "bg-risk-high/5 border-risk-high/20"
                    : "bg-risk-medium/5 border-risk-medium/20"
                }`}
              >
                <span className={`shrink-0 text-[10px] font-medium px-1.5 py-0.5 rounded border ${
                  breach.severity === "breach"
                    ? "text-risk-high bg-risk-high/10 border-risk-high/25"
                    : "text-risk-medium bg-risk-medium/10 border-risk-medium/25"
                }`}>
                  {breachTypeLabel[breach.type]}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-[var(--color-text)] font-medium">{breach.label}</p>
                  <p className="text-[11px] text-[var(--color-text-muted)]">{breach.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Sector Drift Table */}
      <div className="mb-4 overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="text-left text-[10px] text-[var(--color-text-muted)] uppercase border-b border-[var(--color-border)]">
              <th className="pb-2 pr-3">{t.common.sector}</th>
              <th className="pb-2 pr-3 text-right">{t.drift.target}</th>
              <th className="pb-2 pr-3 text-right">{t.drift.current}</th>
              <th className="pb-2 pr-3 text-right">{t.drift.driftCol}</th>
              <th className="pb-2 hidden sm:table-cell">{t.portfolioPage.holdingsTitle}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-border">
            {drift.sector_drifts.map((sd) => (
              <DriftRow key={sd.sector} drift={sd} />
            ))}
            {/* Cash row */}
            <tr className={drift.cash_current < drift.cash_target ? "bg-risk-high/5" : ""}>
              <td className="py-2 pr-3 text-[var(--color-text-muted)] font-medium">{t.drift.cash}</td>
              <td className="py-2 pr-3 text-right text-[var(--color-text-muted)]">{drift.cash_target}%</td>
              <td className="py-2 pr-3 text-right text-[var(--color-text)]">{drift.cash_current}%</td>
              <td className="py-2 pr-3 text-right">
                <DeltaCell value={drift.cash_current - drift.cash_target} />
              </td>
              <td className="py-2 hidden sm:table-cell text-[var(--color-text-muted)]/60">—</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Rebalance Draft toggle */}
      {drift.suggestions.length > 0 && (
        <div>
          <button
            onClick={() => setShowDraft(!showDraft)}
            className="flex items-center gap-2 w-full text-left group mb-3"
          >
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-primary)] group-hover:text-[var(--color-primary)]/80 transition-colors">
              {t.drift.rebalanceDraft} ({drift.suggestions.length} {t.drift.suggestions})
            </span>
            <div className="flex-1 h-px bg-[var(--color-primary)]/20" />
            <span className="text-xs text-[var(--color-primary)]/60 group-hover:text-[var(--color-primary)]/80 transition-colors">
              {showDraft ? t.common.hide : t.drift.review}
            </span>
          </button>

          {showDraft && (
            <div className="flex flex-col gap-3">
              {drift.suggestions.map((suggestion, i) => (
                <EvidenceBlock
                  key={i}
                  statement={suggestion.statement}
                  evidence={suggestion.evidence}
                  confidence={suggestion.confidence}
                  humanReviewSuggested={suggestion.human_review_suggested}
                  guardrailText={t.drift.guardrailText}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* On-plan state */}
      {drift.overall_drift_severity === "none" && drift.rule_breaches.length === 0 && (
        <div className="rounded-lg px-3 py-2.5 bg-risk-low/5 border border-risk-low/15">
          <p className="text-xs text-[var(--color-text-muted)]">
            {t.drift.allWithinPlan}
          </p>
        </div>
      )}

      {/* Guardrail footer */}
      <div className="mt-4 pt-3 border-t border-[var(--color-border)]">
        <p className="text-[10px] text-[var(--color-text-muted)]/60 leading-relaxed">
          {t.drift.driftDisclaimer}
        </p>
      </div>
    </SectionCard>
  );
}

function DriftRow({ drift }: { drift: SectorDrift }) {
  const { t } = useLocale();
  return (
    <tr className={drift.breached ? "bg-risk-high/5" : ""}>
      <td className="py-2 pr-3">
        <span className={`font-medium ${drift.breached ? "text-[var(--color-text)]" : "text-[var(--color-text-muted)]"}`}>
          {tSector(t, drift.sector)}
        </span>
        {drift.theme && (
          <span className="block text-[10px] text-[var(--color-text-muted)]/60">{drift.theme}</span>
        )}
      </td>
      <td className="py-2 pr-3 text-right text-[var(--color-text-muted)]">{drift.target_pct}%</td>
      <td className="py-2 pr-3 text-right text-[var(--color-text)]">{drift.current_pct}%</td>
      <td className="py-2 pr-3 text-right">
        <DeltaCell value={drift.delta} />
      </td>
      <td className="py-2 hidden sm:table-cell text-[var(--color-text-muted)]">
        {drift.tickers.length > 0 ? drift.tickers.join(", ") : "—"}
      </td>
    </tr>
  );
}

function DeltaCell({ value }: { value: number }) {
  if (Math.abs(value) < 0.5) {
    return <span className="text-[var(--color-text-muted)]/60">—</span>;
  }
  const color =
    Math.abs(value) >= 10 ? "text-risk-high" : Math.abs(value) >= 5 ? "text-risk-medium" : "text-[var(--color-text-muted)]";
  return (
    <span className={`font-medium ${color}`}>
      {value > 0 ? "+" : ""}
      {value.toFixed(0)}
    </span>
  );
}
