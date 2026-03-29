"use client";

import type { ConfidenceLevel } from "@/types";
import { useLocale } from "@/i18n/context";

interface EvidenceBlockProps {
  statement: string;
  evidence: string[];
  confidence: ConfidenceLevel;
  humanReviewSuggested?: boolean;
  guardrailText?: string;
}

export default function EvidenceBlock({
  statement,
  evidence,
  confidence,
  humanReviewSuggested,
  guardrailText,
}: EvidenceBlockProps) {
  const { t } = useLocale();

  const confidenceStyle: Record<ConfidenceLevel, { label: string; color: string }> = {
    high: { label: t.evidence.highLabel, color: "text-risk-low bg-risk-low/10 border-risk-low/25" },
    medium: { label: t.evidence.mediumLabel, color: "text-risk-medium bg-risk-medium/10 border-risk-medium/25" },
    low: { label: t.evidence.lowLabel, color: "text-risk-high bg-risk-high/10 border-risk-high/25" },
  };

  const conf = confidenceStyle[confidence];

  return (
    <div className="rounded-lg px-3 py-2.5 bg-[var(--color-surface-overlay)] border border-[var(--color-border)]">
      {/* Statement */}
      <p className="text-sm text-[var(--color-text)] font-medium leading-snug mb-2">
        {statement}
      </p>

      {/* Evidence list */}
      <div className="flex items-start gap-2 mb-2">
        <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] mt-0.5">
          {t.evidence.evidence}
        </span>
        <ul className="flex flex-col gap-0.5 flex-1">
          {evidence.map((item, i) => (
            <li key={i} className="text-xs text-[var(--color-text-muted)] leading-relaxed flex items-start gap-1.5">
              <span className="text-[var(--color-text-muted)]/60 mt-0.5 shrink-0">&middot;</span>
              {item}
              <span className="inline-flex items-center ml-1 text-[var(--color-text-muted)]/40" title="演示内容，真实环境下会链接到新闻原文">
                🔗
              </span>
            </li>
          ))}
        </ul>
        <span className={`shrink-0 inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium border ${conf.color}`}>
          {conf.label}
        </span>
      </div>

      {/* Human review flag */}
      {humanReviewSuggested && (
        <p className="text-[10px] text-risk-medium flex items-center gap-1 mb-1">
          <span className="font-semibold">{t.evidence.analystReviewSuggested}</span>
        </p>
      )}

      {/* Guardrail */}
      {guardrailText && (
        <p className="text-[10px] text-[var(--color-text-muted)]/60 leading-relaxed">
          {guardrailText}
        </p>
      )}
    </div>
  );
}
