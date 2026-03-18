import type { TimeSensitiveSignal, SignalUrgency } from "@/types";
import SectionCard from "@/components/cards/SectionCard";
import WhyNowExplainer from "@/components/shared/WhyNowExplainer";

const urgencyConfig: Record<SignalUrgency, { color: string; border: string; bg: string }> = {
  high: {
    color: "text-risk-high",
    border: "border-risk-high/30",
    bg: "bg-risk-high/10",
  },
  medium: {
    color: "text-risk-medium",
    border: "border-risk-medium/30",
    bg: "bg-risk-medium/10",
  },
  low: {
    color: "text-slate-400",
    border: "border-surface-border",
    bg: "bg-surface-overlay/50",
  },
};

interface TimeSensitiveSignalsProps {
  signals: TimeSensitiveSignal[];
}

export default function TimeSensitiveSignals({
  signals,
}: TimeSensitiveSignalsProps) {
  if (signals.length === 0) {
    return (
      <SectionCard title="Time-Sensitive Signals">
        <p className="text-xs text-slate-500 mb-4">
          Upcoming deadlines and time windows that may affect risk exposure.
        </p>
        <p className="text-sm text-slate-500">
          No time-sensitive signals active.
        </p>
      </SectionCard>
    );
  }

  // Sort by urgency: high → medium → low
  const sorted = [...signals].sort((a, b) => {
    const order: Record<SignalUrgency, number> = { high: 0, medium: 1, low: 2 };
    return order[a.urgency] - order[b.urgency];
  });

  // All signals are low urgency — lighter presentation, same structure
  const allLow = signals.every((s) => s.urgency === "low");
  if (allLow) {
    const uc = urgencyConfig.low;
    return (
      <SectionCard title="Time-Sensitive Signals">
        <div className="flex flex-col gap-3">
          {signals.map((signal, i) => (
            <div
              key={i}
              className={`rounded-lg border px-3 py-3 ${uc.border} ${uc.bg}`}
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm font-medium text-slate-300">{signal.label}</span>
                <span className={`ml-auto text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded border ${uc.color} ${uc.border}`}>
                  low
                </span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed mb-1">{signal.description}</p>
              <p className="text-xs text-slate-500">
                Deadline: {formatDeadline(signal.deadline)}
              </p>
            </div>
          ))}
        </div>
      </SectionCard>
    );
  }

  return (
    <SectionCard
      title="Time-Sensitive Signals"
      action={
        <span className="text-xs text-slate-500">
          {signals.length} signal{signals.length !== 1 ? "s" : ""}
        </span>
      }
    >
      {/* Helper line */}
      <p className="text-xs text-slate-500 mb-4">
        Upcoming deadlines and time windows that may affect risk exposure. Review before the indicated deadline.
      </p>

      <div className="flex flex-col gap-3">
        {sorted.map((signal, i) => {
          const uc = urgencyConfig[signal.urgency];
          return (
            <div
              key={i}
              className={`rounded-lg border px-3 py-3 ${uc.border} ${uc.bg}`}
            >
              {/* Header row */}
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-sm font-medium text-slate-200">
                  {signal.label}
                </span>
                <span
                  className={`ml-auto text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded border ${uc.color} ${uc.border}`}
                >
                  {signal.urgency}
                </span>
              </div>

              {/* Description — hidden on mobile to reduce card height */}
              <p className="text-sm text-slate-300 leading-relaxed mb-1 hidden sm:block">
                {signal.description}
              </p>

              {/* Deadline */}
              <p className="text-xs text-slate-500">
                Deadline: {formatDeadline(signal.deadline)}
              </p>

              {/* Why now */}
              <WhyNowExplainer text={signal.why_now} />
            </div>
          );
        })}
      </div>
    </SectionCard>
  );
}

function formatDeadline(isoString: string): string {
  const d = new Date(isoString);
  const now = new Date();
  const diffMs = d.getTime() - now.getTime();
  const diffHours = Math.floor(diffMs / 3_600_000);
  const diffDays = Math.floor(diffHours / 24);

  const dateStr = d.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
  const timeStr = d.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  if (diffMs < 0) return `${dateStr} ${timeStr} (passed)`;
  if (diffDays < 1) return `${dateStr} ${timeStr} (${diffHours}h from now)`;
  return `${dateStr} ${timeStr} (${diffDays}d ${diffHours % 24}h from now)`;
}
