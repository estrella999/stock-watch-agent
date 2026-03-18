import SectionCard from "@/components/cards/SectionCard";
import MetricCard from "@/components/cards/MetricCard";

export default function SystemQualityPanel() {
  return (
    <div className="flex flex-col gap-5">
      <SectionCard title="Agent Evaluation (Showcase)">
        <p className="text-xs text-slate-500 mb-4">
          Internal evaluation surface for monitoring agent quality. In production, these metrics would be computed from real alert history and user feedback. Mock data shown for demonstration.
        </p>

        {/* Quality metrics grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
          <MetricCard
            label="Alert Usefulness"
            value="87%"
            subValue="21/24 alerts rated useful (30d)"
            trend="positive"
          />
          <MetricCard
            label="False Positive Rate"
            value="8.3%"
            subValue="2/24 alerts were noise (30d)"
            trend="positive"
          />
          <MetricCard
            label="News Dedup Quality"
            value="96%"
            subValue="4 duplicates caught per 100 items"
            trend="positive"
          />
          <MetricCard
            label="Time-to-Insight"
            value="2.4s"
            subValue="Avg pipeline completion time"
            trend="neutral"
          />
        </div>

        {/* Detailed breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 mb-5">
          <div className="rounded-lg px-3 py-2.5 bg-surface-overlay/50 border border-surface-border">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 block mb-2">
              Alert Quality Breakdown
            </span>
            <div className="flex flex-col gap-1.5">
              <QualityRow label="Risk-level alerts" value="92% useful" trend="positive" />
              <QualityRow label="News-driven alerts" value="84% useful" trend="neutral" />
              <QualityRow label="Trend-change alerts" value="88% useful" trend="positive" />
              <QualityRow label="Time-sensitive signals" value="79% useful" trend="neutral" />
            </div>
          </div>
          <div className="rounded-lg px-3 py-2.5 bg-surface-overlay/50 border border-surface-border">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 block mb-2">
              Agent Performance
            </span>
            <div className="flex flex-col gap-1.5">
              <QualityRow label="News Agent (dedup + rank)" value="1.1s avg" trend="positive" />
              <QualityRow label="Quant Agent (risk calc)" value="0.8s avg" trend="positive" />
              <QualityRow label="Risk Engine (protocol)" value="0.3s avg" trend="positive" />
              <QualityRow label="Alert Evaluator" value="0.2s avg" trend="positive" />
            </div>
          </div>
        </div>

        {/* Confidence distribution */}
        <div className="rounded-lg px-3 py-2.5 bg-surface-overlay/50 border border-surface-border mb-5">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 block mb-2">
            Confidence Distribution (Last 30 Days)
          </span>
          <div className="flex items-center gap-3 mb-2">
            <div className="flex-1 h-3 rounded-full overflow-hidden bg-surface-raised flex">
              <div className="bg-risk-low h-full" style={{ width: "60%" }} title="High confidence: 60%" />
              <div className="bg-risk-medium h-full" style={{ width: "32%" }} title="Medium confidence: 32%" />
              <div className="bg-risk-high h-full" style={{ width: "8%" }} title="Low confidence: 8%" />
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs text-slate-400">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-risk-low" /> High 60%
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-risk-medium" /> Medium 32%
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-risk-high" /> Low 8%
            </span>
          </div>
        </div>
      </SectionCard>

      {/* System Boundaries */}
      <SectionCard title="System Boundaries">
        <p className="text-xs text-slate-500 mb-4">
          Explicit guardrails that define what this agent system will and will not do. These boundaries are enforced at the architecture level, not just the UI level.
        </p>
        <div className="flex flex-col gap-2">
          <BoundaryItem
            label="No Trade Execution"
            description="The system monitors and analyzes only. It cannot place, modify, or cancel orders on any brokerage or exchange."
          />
          <BoundaryItem
            label="No Directional Advice"
            description="The system does not recommend buy, sell, hold, trim, or increase exposure. All guidance is framed as risk review, not trading advice."
          />
          <BoundaryItem
            label="Human Decision Required"
            description="Every action taken on a portfolio requires human confirmation. The system surfaces information and flags urgency — the human decides."
          />
          <BoundaryItem
            label="Confidence Transparency"
            description="When data is incomplete or signals conflict, the system explicitly flags reduced confidence rather than presenting uncertain outputs as definitive."
          />
          <BoundaryItem
            label="Escalation Over Automation"
            description="When a situation exceeds the system's confidence threshold, it escalates to 'Human Review Recommended' rather than generating a best-guess output."
          />
        </div>
      </SectionCard>
    </div>
  );
}

function QualityRow({
  label,
  value,
  trend,
}: {
  label: string;
  value: string;
  trend: "positive" | "negative" | "neutral";
}) {
  const color =
    trend === "positive"
      ? "text-risk-low"
      : trend === "negative"
        ? "text-risk-high"
        : "text-slate-400";
  return (
    <div className="flex items-center justify-between">
      <span className="text-xs text-slate-400">{label}</span>
      <span className={`text-xs font-medium ${color}`}>{value}</span>
    </div>
  );
}

function BoundaryItem({
  label,
  description,
}: {
  label: string;
  description: string;
}) {
  return (
    <div className="rounded-lg px-3 py-2.5 bg-surface-overlay/50 border border-surface-border">
      <div className="flex items-center gap-2 mb-1">
        <span className="w-1.5 h-1.5 rounded-full bg-risk-medium shrink-0" />
        <span className="text-sm font-medium text-slate-200">{label}</span>
      </div>
      <p className="text-xs text-slate-400 leading-relaxed ml-3.5">
        {description}
      </p>
    </div>
  );
}
