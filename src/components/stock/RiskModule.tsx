"use client";

import type { RiskProfile, EventMonitoringState, StockDerivedFacts } from "@/types";
import { useLocale } from "@/i18n/context";
import type { Translations } from "@/i18n/types";
import SectionCard from "@/components/cards/SectionCard";
import TrendBadge from "@/components/badges/TrendBadge";
import InfoTooltip from "@/components/shared/InfoTooltip";

interface RiskModuleProps {
  risk: RiskProfile;
  eventState?: EventMonitoringState;
  sparklineData?: number[];
  derivedFacts?: StockDerivedFacts;
}

// ── Semicircular gauge ──────────────────────────────────────

function ScoreGauge({ score, level }: { score: number; level: string }) {
  const size = 160;
  const strokeWidth = 12;
  const radius = (size - strokeWidth) / 2;
  const centerX = size / 2;
  const centerY = size / 2 + 8;

  // Clamp score to avoid SVG rendering issues at extremes
  const clampedScore = Math.max(1, Math.min(99, score));

  const startAngle = Math.PI;
  const sweepAngle = Math.PI;
  const progressAngle = startAngle - (clampedScore / 100) * sweepAngle;

  const bgStartX = centerX + radius * Math.cos(startAngle);
  const bgStartY = centerY - radius * Math.sin(startAngle);
  const bgEndX = centerX + radius * Math.cos(0);
  const bgEndY = centerY - radius * Math.sin(0);

  const progressEndX = centerX + radius * Math.cos(progressAngle);
  const progressEndY = centerY - radius * Math.sin(progressAngle);

  // The sweep from startAngle to progressAngle
  const arcSweep = (clampedScore / 100) * Math.PI;
  const largeArc = arcSweep > Math.PI / 2 ? 1 : 0;

  const color =
    level === "high" ? "#ef4444" : level === "medium" ? "#f59e0b" : "#22c55e";

  const bgPath = `M ${bgStartX} ${bgStartY} A ${radius} ${radius} 0 1 1 ${bgEndX} ${bgEndY}`;
  const progressPath = `M ${bgStartX} ${bgStartY} A ${radius} ${radius} 0 ${largeArc} 1 ${progressEndX} ${progressEndY}`;

  // Color thresholds for gauge segments
  const segments = [
    { pct: 40, color: "#22c55e" },  // 0-40: green
    { pct: 70, color: "#f59e0b" },  // 40-70: amber
    { pct: 100, color: "#ef4444" }, // 70-100: red
  ];

  return (
    <div className="relative flex flex-col items-center" style={{ width: size, height: size / 2 + 20 }}>
      <svg width={size} height={size / 2 + 20} viewBox={`0 0 ${size} ${size / 2 + 20}`}>
        {/* Background arc */}
        <path d={bgPath} fill="none" stroke="var(--color-border)" strokeWidth={strokeWidth} strokeLinecap="round" />

        {/* Colored progress arc */}
        {score > 0 && (
          <path d={progressPath} fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round"
            style={{ filter: `drop-shadow(0 0 6px ${color}40)` }} />
        )}

        {/* Threshold tick marks */}
        {[40, 70].map((threshold) => {
          const angle = startAngle - (threshold / 100) * sweepAngle;
          const innerR = radius - strokeWidth / 2 - 2;
          const outerR = radius + strokeWidth / 2 + 2;
          return (
            <line
              key={threshold}
              x1={centerX + innerR * Math.cos(angle)}
              y1={centerY - innerR * Math.sin(angle)}
              x2={centerX + outerR * Math.cos(angle)}
              y2={centerY - outerR * Math.sin(angle)}
              stroke="var(--color-surface)"
              strokeWidth="2"
            />
          );
        })}

        {/* Labels */}
        <text x={strokeWidth / 2} y={centerY + 16} fill="var(--color-text-muted)" fontSize="9" textAnchor="middle" opacity="0.4">0</text>
        <text x={size - strokeWidth / 2} y={centerY + 16} fill="var(--color-text-muted)" fontSize="9" textAnchor="middle" opacity="0.4">100</text>
      </svg>
      <div className="absolute inset-0 flex items-end justify-center">
        <span className="text-3xl font-bold text-[var(--color-text)] leading-none">{score}</span>
      </div>
    </div>
  );
}

// ── Sparkline ───────────────────────────────────────────────

function Sparkline({ data }: { data: number[] }) {
  if (data.length < 2) return null;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const width = 140;
  const height = 36;
  const padding = 2;

  const points = data
    .map((v, i) => {
      const x = padding + (i / (data.length - 1)) * (width - padding * 2);
      const y = height - padding - ((v - min) / range) * (height - padding * 2);
      return `${x},${y}`;
    })
    .join(" ");

  const isRising = data[data.length - 1] > data[0];
  const isFlat = data[data.length - 1] === data[0];
  const strokeColor = isRising ? "#ef4444" : isFlat ? "#94a3b8" : "#22c55e";

  // Fill gradient
  const fillPoints = `${padding},${height} ${points} ${width - padding},${height}`;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
      <defs>
        <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={strokeColor} stopOpacity="0.15" />
          <stop offset="100%" stopColor={strokeColor} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={fillPoints} fill="url(#sparkFill)" />
      <polyline points={points} fill="none" stroke={strokeColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {(() => {
        const lastX = padding + ((data.length - 1) / (data.length - 1)) * (width - padding * 2);
        const lastY = height - padding - ((data[data.length - 1] - min) / range) * (height - padding * 2);
        return <circle cx={lastX} cy={lastY} r="3" fill={strokeColor} />;
      })()}
    </svg>
  );
}

// ── Score context ───────────────────────────────────────────

function buildContext(risk: RiskProfile, es?: EventMonitoringState, t?: Translations): string | null {
  if (!es || !t) return null;
  if (es.protocol_state === "normal") return null;

  if (es.protocol_state === "event_driven" && risk.risk_level !== "high") {
    const whyNotHigher = risk.risk_trend_30d === "falling"
      ? t.scoreContext.longerTermImproving : t.scoreContext.signalsWithinRange;
    const eventDetail = es.event_label
      ? `${t.scoreContext.theUpcoming}${es.event_label}` : `${t.scoreContext.theUpcoming}${t.scoreContextExtra.pendingEvent}`;
    return `${t.scoreContext.riskRemains}${risk.risk_level}${t.scoreContext.ratherThanHigh}${whyNotHigher}${t.scoreContext.monitoringElevated}${eventDetail}${t.scoreContext.couldShiftScore}`;
  }
  if (es.protocol_state === "weekend_gap" && risk.risk_level === "low") {
    const eventDetail = es.event_label ?? t.scoreContextExtra.pendingEvent;
    return `${t.scoreContext.overallRiskLow}${eventDetail}${t.scoreContext.createsWeekendExposure}${t.scoreContext.protocolAddressesGap}`;
  }
  if (es.protocol_state === "elevated" && risk.risk_level === "medium") {
    return t.scoreContext.riskMediumOverall;
  }
  return null;
}

// ── Compact metric row ──────────────────────────────────────

function MetricRow({ label, value, isAlert, tooltip }: { label: string; value: string; isAlert: boolean; tooltip?: string }) {
  return (
    <div className={`flex items-center justify-between py-2 px-3 ${isAlert ? "bg-risk-high/5" : ""}`}>
      <span className="text-xs text-[var(--color-text-muted)] flex items-center gap-1">
        {label}
        {tooltip && <InfoTooltip text={tooltip} />}
      </span>
      <span className={`text-sm font-semibold tabular-nums ${isAlert ? "text-risk-high" : "text-[var(--color-text)]"}`}>{value}</span>
    </div>
  );
}

// ── Main component ──────────────────────────────────────────

export default function RiskModule({ risk, eventState, sparklineData, derivedFacts }: RiskModuleProps) {
  const { t } = useLocale();
  const context = buildContext(risk, eventState, t);

  const riskLabel =
    risk.risk_level === "high" ? t.riskBadge.high
      : risk.risk_level === "medium" ? t.riskBadge.medium : t.riskBadge.low;

  const riskColor =
    risk.risk_level === "high" ? "text-risk-high bg-risk-high/10 border-risk-high/25"
      : risk.risk_level === "medium" ? "text-risk-medium bg-risk-medium/10 border-risk-medium/25"
        : "text-risk-low bg-risk-low/10 border-risk-low/25";

  return (
    <SectionCard title={t.riskModule.title} action={
      <span className="text-[10px] text-[var(--color-text-muted)]/60">{t.riskModule.dataWindow}</span>
    }>
      {/* ── Hero: Score gauge + badges ── */}
      <div className="flex flex-col items-center mb-3">
        <ScoreGauge score={risk.risk_score} level={risk.risk_level} />
        <div className="flex items-center gap-2 -mt-1">
          <span className={`px-2.5 py-0.5 rounded-md text-xs font-semibold border ${riskColor}`}>{riskLabel}</span>
          <InfoTooltip text={t.riskScore.tooltip} />
        </div>
      </div>

      {/* ── Context + rationale ── */}
      {context && (
        <div className="px-3 py-2 rounded-lg bg-[var(--color-primary)]/5 border border-[var(--color-primary)]/15 mb-3">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] block mb-0.5">
            {t.scoreContext.title}
          </span>
          <p className="text-xs text-[var(--color-text-muted)] leading-relaxed">{context}</p>
        </div>
      )}

      <p className="text-xs text-[var(--color-text-muted)] leading-relaxed mb-4">
        {risk.risk_rationale}
      </p>

      {/* ── Two-column: Metrics + Trend ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Left: Metric rows */}
        <div className="rounded-xl border border-[var(--color-border)] divide-y divide-[var(--color-border)] overflow-hidden">
          <div className="px-3 py-1.5 bg-[var(--color-surface-overlay)]">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
              {t.riskModule.keyMetrics}
            </span>
          </div>
          <MetricRow
            label={t.riskModule.volatility1Y}
            value={`${(risk.volatility_1y * 100).toFixed(0)}%`}
            isAlert={risk.volatility_1y >= 0.4}
            tooltip={t.riskModule.volatility1YTip}
          />
          <MetricRow
            label={t.riskModule.maxDrawdown1Y}
            value={`${risk.max_drawdown_1y.toFixed(1)}%`}
            isAlert={risk.max_drawdown_1y <= -25}
            tooltip={t.riskModule.maxDrawdown1YTip}
          />
          <MetricRow
            label={t.riskModule.volShift}
            value={`+${(risk.short_term_vol_shift * 100).toFixed(0)}%`}
            isAlert={risk.short_term_vol_shift >= 0.08}
            tooltip={t.riskModule.volShiftTip}
          />
          <MetricRow
            label={t.riskModule.negNews7d}
            value={String(risk.negative_news_count_7d)}
            isAlert={risk.negative_news_count_7d >= 3}
            tooltip={t.riskModule.negNews7dTip}
          />
        </div>

        {/* Right: Trend */}
        <div className="rounded-xl border border-[var(--color-border)] overflow-hidden flex flex-col">
          <div className="px-3 py-1.5 bg-[var(--color-surface-overlay)]">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
              {t.riskTrend.title}
            </span>
          </div>
          <div className="p-3 flex-1 flex flex-col gap-3">
            {/* Trend badges */}
            <div className="flex items-center gap-4">
              <div className="flex flex-col gap-0.5">
                <span className="text-[10px] text-[var(--color-text-muted)]">{t.riskTrend.trend7d}</span>
                <TrendBadge trend={risk.risk_trend_7d} />
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-[10px] text-[var(--color-text-muted)]">{t.riskTrend.trend30d}</span>
                <TrendBadge trend={risk.risk_trend_30d} />
              </div>
            </div>

            {/* Sparkline */}
            {sparklineData && sparklineData.length > 1 && (
              <div className="flex-1 flex items-center justify-center">
                <Sparkline data={sparklineData} />
              </div>
            )}

            {/* Trend explanation */}
            <p className="text-[11px] text-[var(--color-text-muted)] leading-relaxed">
              {derivedFacts?.trend_explanation_derived ?? risk.trend_explanation}
            </p>
          </div>
        </div>
      </div>

      {/* ── Abnormal move warning ── */}
      {risk.abnormal_move_flag && (
        <div className="mt-3 px-3 py-2.5 rounded-lg bg-risk-high/10 border border-risk-high/20 text-xs text-risk-high font-medium flex items-center gap-2">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          <span className="flex-1">{t.riskModule.abnormalMove}</span>
          <InfoTooltip text={t.riskModule.abnormalMoveTip} />
        </div>
      )}
    </SectionCard>
  );
}
