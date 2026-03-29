"use client";

import SectionCard from "@/components/cards/SectionCard";
import MetricCard from "@/components/cards/MetricCard";
import { useLocale } from "@/i18n/context";

export default function SystemQualityPanel() {
  const { t } = useLocale();

  return (
    <div className="flex flex-col gap-5">
      <SectionCard title={t.qualityPanel.title}>
        <p className="text-xs text-[var(--color-text-muted)] mb-4">
          {t.qualityPanel.subtitle}
        </p>

        {/* Quality metrics grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
          <MetricCard
            label={t.qualityPanel.alertUsefulness}
            value="87%"
            subValue={t.qualityPanel.alertUsefulnessDesc}
            trend="positive"
          />
          <MetricCard
            label={t.qualityPanel.falsePositiveRate}
            value="8.3%"
            subValue={t.qualityPanel.falsePositiveDesc}
            trend="positive"
          />
          <MetricCard
            label={t.qualityPanel.newsDedupQuality}
            value="96%"
            subValue={t.qualityPanel.newsDedupDesc}
            trend="positive"
          />
          <MetricCard
            label={t.qualityPanel.timeToInsight}
            value="2.4s"
            subValue={t.qualityPanel.timeToInsightDesc}
            trend="neutral"
          />
        </div>

        {/* Detailed breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 mb-5">
          <div className="rounded-lg px-3 py-2.5 bg-[var(--color-surface-overlay)] border border-[var(--color-border)]">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] block mb-2">
              {t.qualityPanel.alertQualityBreakdown}
            </span>
            <div className="flex flex-col gap-1.5">
              <QualityRow label={t.qualityPanel.riskLevelAlerts} value={`92% ${t.qualityPanel.usefulSuffix}`} trend="positive" />
              <QualityRow label={t.qualityPanel.newsDrivenAlerts} value={`84% ${t.qualityPanel.usefulSuffix}`} trend="neutral" />
              <QualityRow label={t.qualityPanel.trendChangeAlerts} value={`88% ${t.qualityPanel.usefulSuffix}`} trend="positive" />
              <QualityRow label={t.qualityPanel.timeSensitiveSignals} value={`79% ${t.qualityPanel.usefulSuffix}`} trend="neutral" />
            </div>
          </div>
          <div className="rounded-lg px-3 py-2.5 bg-[var(--color-surface-overlay)] border border-[var(--color-border)]">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] block mb-2">
              {t.qualityPanel.agentPerformance}
            </span>
            <div className="flex flex-col gap-1.5">
              <QualityRow label={t.qualityPanel.newsAgentPerf} value={`1.1s ${t.qualityPanel.avgSuffix}`} trend="positive" />
              <QualityRow label={t.qualityPanel.quantAgentPerf} value={`0.8s ${t.qualityPanel.avgSuffix}`} trend="positive" />
              <QualityRow label={t.qualityPanel.riskEnginePerf} value={`0.3s ${t.qualityPanel.avgSuffix}`} trend="positive" />
              <QualityRow label={t.qualityPanel.alertEvalPerf} value={`0.2s ${t.qualityPanel.avgSuffix}`} trend="positive" />
            </div>
          </div>
        </div>

        {/* Confidence distribution */}
        <div className="rounded-lg px-3 py-2.5 bg-[var(--color-surface-overlay)] border border-[var(--color-border)] mb-5">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] block mb-2">
            {t.qualityPanel.confidenceDistribution}
          </span>
          <div className="flex items-center gap-3 mb-2">
            <div className="flex-1 h-3 rounded-full overflow-hidden bg-[var(--color-surface)] flex">
              <div className="bg-risk-low h-full" style={{ width: "60%" }} title={t.qualityPanel.highConfidence} />
              <div className="bg-risk-medium h-full" style={{ width: "32%" }} title={t.qualityPanel.mediumConfidence} />
              <div className="bg-risk-high h-full" style={{ width: "8%" }} title={t.qualityPanel.lowConfidence} />
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs text-[var(--color-text-muted)]">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-risk-low" /> {t.qualityPanel.highConfidence}
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-risk-medium" /> {t.qualityPanel.mediumConfidence}
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-risk-high" /> {t.qualityPanel.lowConfidence}
            </span>
          </div>
        </div>
      </SectionCard>

      {/* System Boundaries */}
      <SectionCard title={t.qualityPanel.systemBoundaries}>
        <p className="text-xs text-[var(--color-text-muted)] mb-4">
          {t.qualityPanel.systemBoundariesDesc}
        </p>
        <div className="flex flex-col gap-2">
          <BoundaryItem
            label={t.qualityPanel.noTradeExecution}
            description={t.qualityPanel.noTradeExecutionDesc}
          />
          <BoundaryItem
            label={t.qualityPanel.noDirectionalAdvice}
            description={t.qualityPanel.noDirectionalAdviceDesc}
          />
          <BoundaryItem
            label={t.qualityPanel.humanDecisionRequired}
            description={t.qualityPanel.humanDecisionRequiredDesc}
          />
          <BoundaryItem
            label={t.qualityPanel.confidenceTransparency}
            description={t.qualityPanel.confidenceTransparencyDesc}
          />
          <BoundaryItem
            label={t.qualityPanel.escalationOverAutomation}
            description={t.qualityPanel.escalationOverAutomationDesc}
          />
        </div>
      </SectionCard>

      {/* About Demo Mode */}
      <SectionCard title={t.demo.aboutTitle}>
        <div className="flex flex-col gap-2">
          <p className="text-sm text-[var(--color-text)] leading-relaxed">
            {t.demo.aboutLine1}
          </p>
          <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
            {t.demo.aboutLine2}
          </p>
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
        : "text-[var(--color-text-muted)]";
  return (
    <div className="flex items-center justify-between">
      <span className="text-xs text-[var(--color-text-muted)]">{label}</span>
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
    <div className="rounded-lg px-3 py-2.5 bg-[var(--color-surface-overlay)] border border-[var(--color-border)]">
      <div className="flex items-center gap-2 mb-1">
        <span className="w-1.5 h-1.5 rounded-full bg-risk-medium shrink-0" />
        <span className="text-sm font-medium text-[var(--color-text)]">{label}</span>
      </div>
      <p className="text-xs text-[var(--color-text-muted)] leading-relaxed ml-3.5">
        {description}
      </p>
    </div>
  );
}
