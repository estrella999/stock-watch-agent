"use client";

import type { TimeSensitiveSignal, SignalUrgency } from "@/types";
import SectionCard from "@/components/cards/SectionCard";
import WhyNowExplainer from "@/components/shared/WhyNowExplainer";
import { useLocale } from "@/i18n/context";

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
    color: "text-[var(--color-text-muted)]",
    border: "border-[var(--color-border)]",
    bg: "bg-[var(--color-surface-overlay)]",
  },
};

interface TimeSensitiveSignalsProps {
  signals: TimeSensitiveSignal[];
}

export default function TimeSensitiveSignals({
  signals,
}: TimeSensitiveSignalsProps) {
  const { t, locale } = useLocale();

  if (signals.length === 0) {
    return (
      <SectionCard title={t.timeSignals.title}>
        <p className="text-xs text-[var(--color-text-muted)] mb-4">
          {t.timeSignals.helperText}
        </p>
        <p className="text-sm text-[var(--color-text-muted)]">
          {t.timeSignals.noSignals}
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
      <SectionCard title={t.timeSignals.title}>
        <div className="flex flex-col gap-3">
          {signals.map((signal, i) => (
            <div
              key={i}
              className={`rounded-lg border px-3 py-3 ${uc.border} ${uc.bg}`}
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm font-medium text-[var(--color-text)]">{signal.label}</span>
                <span className={`ml-auto text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded border ${uc.color} ${uc.border}`}>
                  {t.common.low}
                </span>
              </div>
              <p className="text-xs text-[var(--color-text-muted)] leading-relaxed mb-1">{signal.description}</p>
              <p className="text-xs text-[var(--color-text-muted)]">
                {t.timeSignals.deadline} {formatDeadline(signal.deadline, locale, t)}
              </p>
            </div>
          ))}
        </div>
      </SectionCard>
    );
  }

  return (
    <SectionCard
      title={t.timeSignals.title}
      action={
        <span className="text-xs text-[var(--color-text-muted)]">
          {signals.length} {t.timeSignals.signals}
        </span>
      }
    >
      {/* Helper line */}
      <p className="text-xs text-[var(--color-text-muted)] mb-4">
        {t.timeSignals.helperTextWithReview}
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
                <span className="text-sm font-medium text-[var(--color-text)]">
                  {signal.label}
                </span>
                <span
                  className={`ml-auto text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded border ${uc.color} ${uc.border}`}
                >
                  {signal.urgency}
                </span>
              </div>

              {/* Description — hidden on mobile to reduce card height */}
              <p className="text-sm text-[var(--color-text)] leading-relaxed mb-1 hidden sm:block">
                {signal.description}
              </p>

              {/* Deadline */}
              <p className="text-xs text-[var(--color-text-muted)]">
                {t.timeSignals.deadline} {formatDeadline(signal.deadline, locale, t)}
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

function formatDeadline(isoString: string, locale: string = "en", t?: import("@/i18n/types").Translations): string {
  const d = new Date(isoString);
  const now = new Date();
  const diffMs = d.getTime() - now.getTime();
  const diffHours = Math.floor(diffMs / 3_600_000);
  const diffDays = Math.floor(diffHours / 24);

  const loc = locale === "zh" ? "zh-CN" : "en-US";
  const dateStr = d.toLocaleDateString(loc, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
  const timeStr = d.toLocaleTimeString(loc, {
    hour: "2-digit",
    minute: "2-digit",
    hour12: locale !== "zh",
  });

  if (t) {
    if (diffMs < 0) return `${dateStr} ${timeStr} ${t.formatDeadline.passed}`;
    if (diffDays < 1) return `${dateStr} ${timeStr}（${diffHours}${t.formatDeadline.hoursFromNow}`;
    const remHours = diffHours % 24;
    return `${dateStr} ${timeStr}（${diffDays}${t.formatDeadline.daysHoursFromNow.replace("{hours}", String(remHours))}`;
  }

  if (diffMs < 0) return `${dateStr} ${timeStr} (passed)`;
  if (diffDays < 1) return `${dateStr} ${timeStr} (${diffHours}h from now)`;
  return `${dateStr} ${timeStr} (${diffDays}d ${diffHours % 24}h from now)`;
}
