import type { RiskProtocol, ProtocolLevel, RiskLevel, InvestorContext } from "@/types";
import SectionCard from "@/components/cards/SectionCard";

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
  const showHumanReview =
    protocol.protocol === "elevated" ||
    (protocol.protocol === "event_driven" && riskScore >= 40);

  // Context influence indicators
  const contextLines: string[] = [];
  if (investorContext) {
    if (investorContext.risk_sensitivity === "conservative") {
      contextLines.push("Conservative sensitivity — elevated protocols trigger at lower thresholds");
    } else if (investorContext.risk_sensitivity === "aggressive") {
      contextLines.push("Aggressive sensitivity — only significant risk shifts flagged");
    }
    if (sector && investorContext.focus_sectors.includes(sector)) {
      contextLines.push(`${sector} is a focus sector — increased event visibility`);
    }
  }

  return (
    <SectionCard
      title="Risk Protocol"
      action={
        <div className="flex items-center gap-2">
          {showHumanReview && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border bg-risk-medium/10 text-risk-medium border-risk-medium/25">
              Analyst Review Suggested
            </span>
          )}
          <span
            className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border ${protocolColor[protocol.protocol]}`}
          >
            {protocol.label}
          </span>
        </div>
      }
    >
      {/* Helper line */}
      <p className="text-xs text-slate-500 mb-4">
        Sets monitoring cadence and human-check boundary based on current signals.
      </p>

      {/* Investor context influence */}
      {contextLines.length > 0 && (
        <div className="px-3 py-2 rounded-lg bg-accent/5 border border-accent/15 text-xs mb-4">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-accent block mb-1">
            Context Active
          </span>
          {contextLines.map((line, i) => (
            <p key={i} className="text-slate-400 leading-relaxed">{line}</p>
          ))}
        </div>
      )}

      {/* Protocol basis — contextual label */}
      <div className="rounded-lg px-3 py-2 bg-accent/5 border border-accent/15 mb-3">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
          {protocol.protocol === "normal" || protocol.protocol === "weekend_gap"
            ? "Why This Protocol Applies"
            : "Trigger Basis"}
        </span>
        <p className="text-xs text-slate-300 leading-relaxed mt-0.5">{protocol.why_triggered_now}</p>
        {showHumanReview && (
          <p className="text-xs text-risk-medium mt-1">Analyst review suggested before the next review window.</p>
        )}
      </div>

      {/* Structured fields */}
      <div className="flex flex-col gap-3">
        <ProtocolField
          label="Suggested Review Action"
          value={protocol.suggested_action}
          isRecommendation
        />
        <ProtocolField
          label="Next Review"
          value={formatNextReview(protocol.next_review)}
        />
      </div>

      {/* Guardrail footer */}
      <div className="mt-4 pt-3 border-t border-surface-border">
        <p className="text-[10px] text-slate-600 leading-relaxed">
          This system provides risk monitoring only. It does not execute trades or provide directional buy/sell advice. All decisions remain with the human operator.
        </p>
      </div>
    </SectionCard>
  );
}

function formatNextReview(raw: string): string {
  // Normalize system-style phrasing into natural copy
  return raw
    .replace(/^Next (?:scheduled )?review:?\s*/i, "")
    .replace(/^Before earnings:\s*/i, "Review before earnings on ")
    .replace(/(\d{4})-(\d{2})-(\d{2})/, (_m, y, mo, d) => {
      const date = new Date(Number(y), Number(mo) - 1, Number(d));
      return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    });
}

function ProtocolField({
  label,
  value,
  highlight,
  isRecommendation,
}: {
  label: string;
  value: string;
  highlight?: boolean;
  isRecommendation?: boolean;
}) {
  return (
    <div
      className={`rounded-lg px-3 py-2.5 ${
        highlight
          ? "bg-accent/5 border border-accent/15"
          : "bg-surface-overlay/50 border border-surface-border"
      }`}
    >
      <div className="flex items-center gap-2 mb-1">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
          {label}
        </span>
        {isRecommendation && (
          <span className="text-[9px] font-medium uppercase tracking-wider text-slate-600 bg-surface-overlay border border-surface-border rounded px-1 py-px">
            Optional Guidance
          </span>
        )}
      </div>
      <p className="text-sm text-slate-300 leading-relaxed">{value}</p>
    </div>
  );
}
