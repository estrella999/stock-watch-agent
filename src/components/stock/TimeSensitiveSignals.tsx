"use client";

import type { TimeSensitiveSignal, SignalUrgency } from "@/types";
import SectionCard from "@/components/cards/SectionCard";
import { useLocale } from "@/i18n/context";

const urgencyDot: Record<SignalUrgency, string> = {
  high: "bg-risk-high",
  medium: "bg-risk-medium",
  low: "bg-[var(--color-neutral)]",
};

const urgencyLabel: Record<SignalUrgency, string> = {
  high: "紧急",
  medium: "留意",
  low: "了解",
};

const urgencyLabelEn: Record<SignalUrgency, string> = {
  high: "Urgent",
  medium: "Watch",
  low: "FYI",
};

interface TimeSensitiveSignalsProps {
  signals: TimeSensitiveSignal[];
}

export default function TimeSensitiveSignals({ signals }: TimeSensitiveSignalsProps) {
  const { t, locale } = useLocale();

  if (signals.length === 0) {
    return (
      <SectionCard title={t.timeSignals.title}>
        <p className="text-sm text-[var(--color-text-muted)]">{t.timeSignals.noSignals}</p>
      </SectionCard>
    );
  }

  const sorted = [...signals].sort((a, b) => {
    const order: Record<SignalUrgency, number> = { high: 0, medium: 1, low: 2 };
    return order[a.urgency] - order[b.urgency];
  });

  const labels = locale === "zh" ? urgencyLabel : urgencyLabelEn;

  return (
    <SectionCard
      title={t.timeSignals.title}
      action={<span className="text-xs text-[var(--color-text-muted)]">{signals.length} {t.timeSignals.signals}</span>}
    >
      <p className="text-xs text-[var(--color-text-muted)] mb-3">{t.timeSignals.helperText}</p>

      <div className="flex flex-col gap-2">
        {sorted.map((signal, i) => {
          const dot = urgencyDot[signal.urgency];
          return (
            <div
              key={i}
              className="flex items-start gap-3 rounded-lg px-3 py-2.5 bg-[var(--color-surface-overlay)] border border-[var(--color-border)]"
            >
              <div className={`w-2 h-2 rounded-full ${dot} shrink-0 mt-1.5`} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-sm font-medium text-[var(--color-text)]">{signal.label}</span>
                  <span className={`text-[10px] font-medium ${signal.urgency === "high" ? "text-risk-high" : signal.urgency === "medium" ? "text-risk-medium" : "text-[var(--color-text-muted)]"}`}>
                    {labels[signal.urgency]}
                  </span>
                </div>
                <p className="text-xs text-[var(--color-text-muted)] leading-relaxed">{signal.description}</p>
                <p className="text-[10px] text-[var(--color-text-muted)]/60 mt-1">
                  {t.timeSignals.deadline}{formatDeadline(signal.deadline, locale, t)}
                </p>
              </div>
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
  const dateStr = d.toLocaleDateString(loc, { weekday: "short", month: "short", day: "numeric" });
  const timeStr = d.toLocaleTimeString(loc, { hour: "2-digit", minute: "2-digit", hour12: locale !== "zh" });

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
