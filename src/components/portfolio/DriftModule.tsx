"use client";

import { useState } from "react";
import type { DriftResult, SectorDrift, RuleBreach } from "@/types";
import SectionCard from "@/components/cards/SectionCard";
import EvidenceBlock from "@/components/shared/EvidenceBlock";

interface DriftModuleProps {
  drift: DriftResult;
}

const severityBadge: Record<DriftResult["overall_drift_severity"], { label: string; color: string }> = {
  none: { label: "On Plan", color: "text-risk-low bg-risk-low/10 border-risk-low/25" },
  minor: { label: "Minor Drift", color: "text-risk-medium bg-risk-medium/10 border-risk-medium/25" },
  material: { label: "Material Drift", color: "text-risk-high bg-risk-high/10 border-risk-high/25" },
};

const breachTypeLabel: Record<RuleBreach["type"], string> = {
  single_stock_max: "Concentration",
  sector_max: "Sector Limit",
  cash_minimum: "Cash Floor",
  restricted_sector: "Restricted",
  excluded_ticker: "Excluded",
};

export default function DriftModule({ drift }: DriftModuleProps) {
  const [showDraft, setShowDraft] = useState(false);
  const badge = severityBadge[drift.overall_drift_severity];

  return (
    <SectionCard
      title="Allocation Drift Monitor"
      action={
        <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border ${badge.color}`}>
          {badge.label}
        </span>
      }
    >
      {/* Helper */}
      <p className="text-xs text-slate-500 mb-4">
        Compares current portfolio weights against your configured investment plan. Highlights sector drift and rule breaches.
      </p>

      {/* Rule Breaches */}
      {drift.rule_breaches.length > 0 && (
        <div className="mb-4">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 block mb-2">
            Rule Breaches ({drift.rule_breaches.length})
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
                  <p className="text-xs text-slate-300 font-medium">{breach.label}</p>
                  <p className="text-[11px] text-slate-500">{breach.detail}</p>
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
            <tr className="text-left text-[10px] text-slate-500 uppercase border-b border-surface-border">
              <th className="pb-2 pr-3">Sector</th>
              <th className="pb-2 pr-3 text-right">Target</th>
              <th className="pb-2 pr-3 text-right">Current</th>
              <th className="pb-2 pr-3 text-right">Drift</th>
              <th className="pb-2 hidden sm:table-cell">Holdings</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-border">
            {drift.sector_drifts.map((sd) => (
              <DriftRow key={sd.sector} drift={sd} />
            ))}
            {/* Cash row */}
            <tr className={drift.cash_current < drift.cash_target ? "bg-risk-high/5" : ""}>
              <td className="py-2 pr-3 text-slate-400 font-medium">Cash</td>
              <td className="py-2 pr-3 text-right text-slate-400">{drift.cash_target}%</td>
              <td className="py-2 pr-3 text-right text-slate-300">{drift.cash_current}%</td>
              <td className="py-2 pr-3 text-right">
                <DeltaCell value={drift.cash_current - drift.cash_target} />
              </td>
              <td className="py-2 hidden sm:table-cell text-slate-600">—</td>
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
            <span className="text-[10px] font-semibold uppercase tracking-wider text-plan-light group-hover:text-plan-light/80 transition-colors">
              Rebalance Draft ({drift.suggestions.length} suggestion{drift.suggestions.length !== 1 ? "s" : ""})
            </span>
            <div className="flex-1 h-px bg-plan/20" />
            <span className="text-xs text-plan-light/60 group-hover:text-plan-light/80 transition-colors">
              {showDraft ? "Hide" : "Review"}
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
                  guardrailText="This is a planning suggestion, not investment advice or auto-execution."
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* On-plan state */}
      {drift.overall_drift_severity === "none" && drift.rule_breaches.length === 0 && (
        <div className="rounded-lg px-3 py-2.5 bg-risk-low/5 border border-risk-low/15">
          <p className="text-xs text-slate-400">
            Portfolio allocations are within configured plan parameters. No rebalancing suggestions at this time.
          </p>
        </div>
      )}

      {/* Guardrail footer */}
      <div className="mt-4 pt-3 border-t border-surface-border">
        <p className="text-[10px] text-slate-600 leading-relaxed">
          Drift analysis is based on configured plan targets. Suggestions are for review purposes only — this system does not execute trades or provide buy/sell recommendations.
        </p>
      </div>
    </SectionCard>
  );
}

function DriftRow({ drift }: { drift: SectorDrift }) {
  return (
    <tr className={drift.breached ? "bg-risk-high/5" : ""}>
      <td className="py-2 pr-3">
        <span className={`font-medium ${drift.breached ? "text-slate-200" : "text-slate-400"}`}>
          {drift.sector}
        </span>
        {drift.theme && (
          <span className="block text-[10px] text-slate-600">{drift.theme}</span>
        )}
      </td>
      <td className="py-2 pr-3 text-right text-slate-400">{drift.target_pct}%</td>
      <td className="py-2 pr-3 text-right text-slate-300">{drift.current_pct}%</td>
      <td className="py-2 pr-3 text-right">
        <DeltaCell value={drift.delta} />
      </td>
      <td className="py-2 hidden sm:table-cell text-slate-500">
        {drift.tickers.length > 0 ? drift.tickers.join(", ") : "—"}
      </td>
    </tr>
  );
}

function DeltaCell({ value }: { value: number }) {
  if (Math.abs(value) < 0.5) {
    return <span className="text-slate-600">—</span>;
  }
  const color =
    Math.abs(value) >= 10 ? "text-risk-high" : Math.abs(value) >= 5 ? "text-risk-medium" : "text-slate-400";
  return (
    <span className={`font-medium ${color}`}>
      {value > 0 ? "+" : ""}
      {value.toFixed(0)}
    </span>
  );
}
