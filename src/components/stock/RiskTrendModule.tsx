"use client";

import type { RiskProfile, StockDerivedFacts } from "@/types";
import { useLocale } from "@/i18n/context";
import SectionCard from "@/components/cards/SectionCard";
import TrendBadge from "@/components/badges/TrendBadge";

interface RiskTrendModuleProps {
  risk: RiskProfile;
  sparklineData: number[];
  derivedFacts?: StockDerivedFacts;
}

function Sparkline({ data }: { data: number[] }) {
  if (data.length < 2) return null;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const width = 160;
  const height = 40;
  const padding = 2;

  const points = data
    .map((v, i) => {
      const x = padding + (i / (data.length - 1)) * (width - padding * 2);
      const y = height - padding - ((v - min) / range) * (height - padding * 2);
      return `${x},${y}`;
    })
    .join(" ");

  // Determine color based on trend direction
  const isRising = data[data.length - 1] > data[0];
  const isFlat = data[data.length - 1] === data[0];
  const strokeColor = isRising
    ? "#ef4444"
    : isFlat
      ? "#94a3b8"
      : "#22c55e";

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="overflow-visible"
    >
      <polyline
        points={points}
        fill="none"
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* End dot */}
      {(() => {
        const lastX =
          padding + ((data.length - 1) / (data.length - 1)) * (width - padding * 2);
        const lastY =
          height -
          padding -
          ((data[data.length - 1] - min) / range) * (height - padding * 2);
        return (
          <circle cx={lastX} cy={lastY} r="3" fill={strokeColor} />
        );
      })()}
    </svg>
  );
}

export default function RiskTrendModule({
  risk,
  sparklineData,
  derivedFacts,
}: RiskTrendModuleProps) {
  const { t } = useLocale();
  return (
    <SectionCard title={t.riskTrend.title}>
      <div className="flex items-center gap-6 mb-4">
        <div className="flex flex-col gap-1">
          <span className="text-[10px] text-[var(--color-text-muted)] uppercase">{t.riskTrend.trend7d}</span>
          <TrendBadge trend={risk.risk_trend_7d} />
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-[10px] text-[var(--color-text-muted)] uppercase">{t.riskTrend.trend30d}</span>
          <TrendBadge trend={risk.risk_trend_30d} />
        </div>
        <div className="ml-auto">
          <Sparkline data={sparklineData} />
        </div>
      </div>

      <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
        {derivedFacts?.trend_explanation_derived ?? risk.trend_explanation}
      </p>
    </SectionCard>
  );
}
