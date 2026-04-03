"use client";

import type { PortfolioSummary, PortfolioHolding, DriftResult, UpcomingEvent } from "@/types";
import { getQuote } from "@/services/overviewService";
import { mockUpcomingEvents } from "@/data/mock";
import { useLocale } from "@/i18n/context";
import { getRiskBand } from "@/lib/riskBand";

interface PortfolioRiskPanelProps {
  summary: PortfolioSummary;
  holdings: PortfolioHolding[];
  driftResult: DriftResult | null;
}

/** Compute weighted 5-day return for portfolio */
function computeWeeklyReturn(holdings: PortfolioHolding[]): number {
  let total = 0;
  for (const h of holdings) {
    const q = getQuote(h.ticker);
    if (q) total += q.perf_5d * h.weight;
  }
  return total;
}

/** Find next upcoming event across holdings */
function findNextEvent(holdings: PortfolioHolding[]): { ticker: string; event: UpcomingEvent } | null {
  const today = new Date().toISOString().slice(0, 10);
  let nearest: { ticker: string; event: UpcomingEvent } | null = null;

  for (const h of holdings) {
    const events = mockUpcomingEvents[h.ticker] ?? [];
    for (const ev of events) {
      if (ev.date >= today) {
        if (!nearest || ev.date < nearest.event.date) {
          nearest = { ticker: h.ticker, event: ev };
        }
      }
    }
  }
  return nearest;
}

export default function PortfolioRiskPanel({
  summary,
  holdings,
  driftResult,
}: PortfolioRiskPanelProps) {
  const { t, locale } = useLocale();
  const isZh = locale === "zh";

  const weeklyReturn = computeWeeklyReturn(holdings);
  const weeklySign = weeklyReturn > 0 ? "+" : "";
  const weeklyColor =
    weeklyReturn > 0
      ? "text-risk-low"
      : weeklyReturn < 0
        ? "text-risk-high"
        : "text-[var(--color-text-muted)]";

  // Risk distribution
  const total = summary.total_stocks || 1;
  const lowPct = (summary.low_risk_count / total) * 100;
  const medPct = (summary.medium_risk_count / total) * 100;
  const highPct = (summary.high_risk_count / total) * 100;

  // Drift status
  const driftSeverity = driftResult?.overall_drift_severity ?? "none";
  const breachCount = driftResult?.rule_breaches.length ?? 0;

  // Next event
  const nextEvent = findNextEvent(holdings);
  const daysUntil = nextEvent
    ? Math.max(0, Math.ceil((new Date(nextEvent.event.date).getTime() - Date.now()) / 86400000))
    : null;

  return (
    <div className="rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] p-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Card 1: Weekly performance */}
        <div className="flex flex-col gap-1">
          <span className="text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider font-semibold">
            {isZh ? "本周表现" : "Weekly Return"}
          </span>
          <span className={`text-xl font-bold ${weeklyColor}`}>
            {weeklySign}{weeklyReturn.toFixed(2)}%
          </span>
          <span className="text-[11px] text-[var(--color-text-muted)]">
            {isZh ? "近 5 个交易日" : "Past 5 trading days"}
          </span>
        </div>

        {/* Card 2: Risk distribution inline */}
        <div className="flex flex-col gap-1.5">
          <span className="text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider font-semibold">
            {isZh ? "风险分布" : "Risk Breakdown"}
          </span>
          <div className="flex h-3 rounded-full overflow-hidden bg-[var(--color-surface-overlay)] mt-0.5">
            {lowPct > 0 && (
              <div className="bg-risk-low transition-all" style={{ width: `${lowPct}%` }} />
            )}
            {medPct > 0 && (
              <div className="bg-risk-medium transition-all" style={{ width: `${medPct}%` }} />
            )}
            {highPct > 0 && (
              <div className="bg-risk-high transition-all" style={{ width: `${highPct}%` }} />
            )}
          </div>
          <div className="flex items-center gap-3 text-[11px] text-[var(--color-text-muted)]">
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-risk-low" />
              {isZh ? "平稳" : "Low"} {summary.low_risk_count}
            </span>
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-risk-medium" />
              {isZh ? "留意" : "Med"} {summary.medium_risk_count}
            </span>
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-risk-high" />
              {isZh ? "警惕" : "High"} {summary.high_risk_count}
            </span>
          </div>
        </div>

        {/* Card 3: Next event or drift alert */}
        <div className="flex flex-col gap-1">
          {breachCount > 0 ? (
            <>
              <span className="text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider font-semibold">
                {isZh ? "偏移警告" : "Drift Alert"}
              </span>
              <div className="flex items-baseline gap-1">
                <span className="text-xl font-bold text-risk-high">{breachCount}</span>
                <span className="text-sm text-risk-high/70">{isZh ? "项" : (breachCount === 1 ? "issue" : "issues")}</span>
              </div>
              <span className="text-[11px] text-[var(--color-text-muted)]">
                {isZh ? "超出投资计划限制" : "Exceeds plan constraints"}
              </span>
            </>
          ) : nextEvent && daysUntil !== null ? (
            <>
              <span className="text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider font-semibold">
                {isZh ? "下一个关键事件" : "Next Event"}
              </span>
              <div className="flex items-baseline gap-1.5">
                <span className="text-xl font-bold text-[var(--color-text)]">
                  {daysUntil === 0
                    ? (isZh ? "今天" : "Today")
                    : `${daysUntil}${isZh ? "天后" : "d"}`}
                </span>
                <span className="text-xs font-medium text-[var(--color-primary)]">
                  {nextEvent.ticker}
                </span>
              </div>
              <span className="text-[11px] text-[var(--color-text-muted)] truncate">
                {nextEvent.event.label}
              </span>
            </>
          ) : (
            <>
              <span className="text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider font-semibold">
                {isZh ? "计划状态" : "Plan Status"}
              </span>
              <span className="text-xl font-bold text-risk-low">
                {isZh ? "符合计划" : "On Plan"}
              </span>
              <span className="text-[11px] text-[var(--color-text-muted)]">
                {isZh ? "无偏移，无即将到来的事件" : "No drift, no upcoming events"}
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
