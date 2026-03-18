import type { ConfidenceLevel } from "@/types";

interface EvidenceBlockProps {
  statement: string;
  evidence: string[];
  confidence: ConfidenceLevel;
  humanReviewSuggested?: boolean;
  guardrailText?: string;
}

const confidenceStyle: Record<ConfidenceLevel, { label: string; color: string }> = {
  high: { label: "High", color: "text-risk-low bg-risk-low/10 border-risk-low/25" },
  medium: { label: "Medium", color: "text-risk-medium bg-risk-medium/10 border-risk-medium/25" },
  low: { label: "Low", color: "text-risk-high bg-risk-high/10 border-risk-high/25" },
};

export default function EvidenceBlock({
  statement,
  evidence,
  confidence,
  humanReviewSuggested,
  guardrailText,
}: EvidenceBlockProps) {
  const conf = confidenceStyle[confidence];

  return (
    <div className="rounded-lg px-3 py-2.5 bg-surface-overlay/50 border border-surface-border">
      {/* Statement */}
      <p className="text-sm text-slate-200 font-medium leading-snug mb-2">
        {statement}
      </p>

      {/* Evidence list */}
      <div className="flex items-start gap-2 mb-2">
        <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wider text-slate-500 mt-0.5">
          Evidence
        </span>
        <ul className="flex flex-col gap-0.5 flex-1">
          {evidence.map((item, i) => (
            <li key={i} className="text-xs text-slate-400 leading-relaxed flex items-start gap-1.5">
              <span className="text-slate-600 mt-0.5 shrink-0">&middot;</span>
              {item}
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
          <span className="font-semibold">Analyst review suggested</span>
        </p>
      )}

      {/* Guardrail */}
      {guardrailText && (
        <p className="text-[10px] text-slate-600 leading-relaxed">
          {guardrailText}
        </p>
      )}
    </div>
  );
}
