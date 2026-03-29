"use client";

import type { RiskProtocol, ProtocolLevel, RiskLevel, InvestorContext } from "@/types";
import SectionCard from "@/components/cards/SectionCard";
import { useLocale } from "@/i18n/context";
import type { Locale } from "@/i18n/context";
import { tSector, tProtocolLabel } from "@/i18n/helpers";

const protocolColor: Record<ProtocolLevel, string> = {
  normal: "bg-risk-low/15 text-risk-low border-risk-low/30",
  elevated: "bg-risk-high/15 text-risk-high border-risk-high/30",
  weekend_gap: "bg-risk-medium/15 text-risk-medium border-risk-medium/30",
  event_driven: "bg-risk-medium/15 text-risk-medium border-risk-medium/30",
};

interface RiskProtocolCardProps {
  protocol: RiskProtocol;
  riskLevel: RiskLevel;
  riskScore: number;
  sector?: string;
  investorContext?: InvestorContext;
}

export default function RiskProtocolCard({
  protocol,
  riskLevel,
  riskScore,
  sector,
  investorContext,
}: RiskProtocolCardProps) {
  const { t, locale } = useLocale();
  const showHumanReview =
    protocol.protocol === "elevated" ||
    (protocol.protocol === "event_driven" && riskScore >= 40);

  // Context influence indicators
  const contextLines: string[] = [];
  if (investorContext) {
    if (investorContext.risk_sensitivity === "conservative") {
      contextLines.push(t.riskProtocol.conservativeSensitivity);
    } else if (investorContext.risk_sensitivity === "aggressive") {
      contextLines.push(t.riskProtocol.aggressiveSensitivity);
    }
    if (sector && investorContext.focus_sectors.includes(sector)) {
      contextLines.push(`${tSector(t, sector)}${t.riskProtocol.focusSector}`);
    }
  }

  return (
    <SectionCard
      title={t.riskProtocol.title}
      action={
        <div className="flex items-center gap-2">
          {showHumanReview && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border bg-risk-medium/10 text-risk-medium border-risk-medium/25">
              {t.riskProtocol.analystReview}
            </span>
          )}
          <span
            className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border ${protocolColor[protocol.protocol]}`}
          >
            {tProtocolLabel(t, protocol.label)}
          </span>
        </div>
      }
    >
      {/* Helper line */}
      <p className="text-xs text-[var(--color-text-muted)] mb-4">
        {t.riskProtocol.helperText}
      </p>

      {/* Investor context influence */}
      {contextLines.length > 0 && (
        <div className="px-3 py-2 rounded-lg bg-[var(--color-primary)]/5 border border-[var(--color-primary)]/15 text-xs mb-4">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-primary)] block mb-1">
            {t.riskProtocol.contextActive}
          </span>
          {contextLines.map((line, i) => (
            <p key={i} className="text-[var(--color-text-muted)] leading-relaxed">{line}</p>
          ))}
          <p className="text-[10px] text-[var(--color-text-muted)] mt-1">
            {t.riskProtocol.contextImpact}
          </p>
        </div>
      )}

      {/* Protocol basis — contextual label */}
      <div className="rounded-lg px-3 py-2 bg-[var(--color-primary)]/5 border border-[var(--color-primary)]/15 mb-3">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
          {protocol.protocol === "normal" || protocol.protocol === "weekend_gap"
            ? t.riskProtocol.whyProtocolApplies
            : t.riskProtocol.triggerBasis}
        </span>
        <p className="text-xs text-[var(--color-text)] leading-relaxed mt-0.5">{protocol.why_triggered_now}</p>
        {showHumanReview && (
          <p className="text-xs text-risk-medium mt-1">{t.riskProtocol.analystReviewBefore}</p>
        )}
      </div>

      {/* Structured fields */}
      <div className="flex flex-col gap-3">
        <ProtocolField
          label={t.riskProtocol.suggestedAction}
          value={protocol.suggested_action}
          isRecommendation
          optionalGuidanceLabel={t.riskProtocol.optionalGuidance}
        />
        <ProtocolField
          label={t.riskProtocol.nextReview}
          value={formatNextReview(protocol.next_review, t, locale)}
        />
      </div>

      {/* Guardrail footer */}
      <div className="mt-4 pt-3 border-t border-[var(--color-border)]">
        <p className="text-[10px] text-[var(--color-text-muted)]/60 leading-relaxed">
          {t.riskProtocol.guardrail}
        </p>
      </div>
    </SectionCard>
  );
}

function formatNextReview(raw: string, t: import("@/i18n/types").Translations, locale: Locale): string {
  const loc = locale === "zh" ? "zh-CN" : "en-US";
  // Normalize system-style phrasing into natural copy
  return raw
    .replace(/^Next (?:scheduled )?review:?\s*/i, "")
    .replace(/^Before earnings:\s*/i, t.riskProtocolExtra.reviewBeforeEarnings)
    .replace(/(\d{4})-(\d{2})-(\d{2})/, (_m, y, mo, d) => {
      const date = new Date(Number(y), Number(mo) - 1, Number(d));
      return date.toLocaleDateString(loc, { month: "short", day: "numeric" });
    });
}

function ProtocolField({
  label,
  value,
  highlight,
  isRecommendation,
  optionalGuidanceLabel,
}: {
  label: string;
  value: string;
  highlight?: boolean;
  isRecommendation?: boolean;
  optionalGuidanceLabel?: string;
}) {
  return (
    <div
      className={`rounded-lg px-3 py-2.5 ${
        highlight
          ? "bg-[var(--color-primary)]/5 border border-[var(--color-primary)]/15"
          : "bg-[var(--color-surface-overlay)] border border-[var(--color-border)]"
      }`}
    >
      <div className="flex items-center gap-2 mb-1">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
          {label}
        </span>
        {isRecommendation && (
          <span className="text-[9px] font-medium uppercase tracking-wider text-[var(--color-text-muted)]/60 bg-[var(--color-surface-overlay)] border border-[var(--color-border)] rounded px-1 py-px">
            {optionalGuidanceLabel ?? "Optional Guidance"}
          </span>
        )}
      </div>
      <p className="text-sm text-[var(--color-text)] leading-relaxed">{value}</p>
    </div>
  );
}
