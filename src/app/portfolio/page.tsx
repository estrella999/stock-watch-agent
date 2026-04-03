"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import type { MarketStressItem, DriftResult, PageState } from "@/types";
import { usePortfolio } from "@/hooks/usePortfolio";
import { mockPortfolioHoldings } from "@/data/mock";
import type { PortfolioSummary, SectorAggregation } from "@/types";
import {
  computePortfolioOverview,
  computeSectorOverview,
  computeStressOverview,
} from "@/services/overviewService";
import { computeDrift } from "@/services/driftService";
import { useInvestorContext } from "@/hooks/useInvestorContext";
import { EVALUATION_DATE } from "@/lib/marketTime";
import StateWrapper from "@/components/shared/StateWrapper";
import SectionCard from "@/components/cards/SectionCard";
import PortfolioRiskPanel from "@/components/portfolio/PortfolioRiskPanel";
import SectorAggregationTable from "@/components/portfolio/SectorAggregationTable";
import PortfolioTable from "@/components/portfolio/PortfolioTable";
import MarketStressPanel from "@/components/portfolio/MarketStressPanel";
import DriftModule from "@/components/portfolio/DriftModule";
import Link from "next/link";
import Accordion from "@/components/shared/Accordion";
import { useLocale } from "@/i18n/context";

export default function PortfolioPage() {
  const router = useRouter();
  const { t, locale } = useLocale();
  const isZh = locale === "zh";
  const portfolio = usePortfolio();
  const { context: investorContext, hasCustomPlan } = useInvestorContext();
  const [state, setState] = useState<PageState>("loading");
  const [summary, setSummary] = useState<PortfolioSummary | null>(null);
  const [sectors, setSectors] = useState<SectorAggregation[]>([]);
  const [stressItems, setStressItems] = useState<MarketStressItem[]>([]);
  const [driftResult, setDriftResult] = useState<DriftResult | null>(null);

  // Use saved portfolio or fall back to mock
  const holdings =
    portfolio.holdings.length > 0 ? portfolio.holdings : mockPortfolioHoldings;
  const isSingleHolding = holdings.length === 1;

  useEffect(() => {
    async function load() {
      setState("loading");
      try {
        const s = computePortfolioOverview(holdings);
        const sec = computeSectorOverview(holdings);
        setSummary(s);
        setSectors(sec);
        setStressItems(computeStressOverview(holdings));
        setDriftResult(computeDrift(holdings, investorContext));
        setState(holdings.length === 0 ? "empty" : "success");
      } catch {
        setState("error");
      }
    }
    load();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [holdings.length, investorContext.max_single_stock_weight]);

  const hasBreaches = driftResult ? driftResult.rule_breaches.length > 0 : false;

  // Format data timestamp
  const dataDate = EVALUATION_DATE;
  const dataTimestamp = isZh
    ? `${dataDate.getUTCFullYear()} 年 ${dataDate.getUTCMonth() + 1} 月 ${dataDate.getUTCDate()} 日收盘`
    : `As of ${dataDate.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" })} close`;

  return (
    <div className="max-w-6xl mx-auto">
      {/* ── Page Header ── */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-[var(--color-text)]">{t.portfolioPage.title}</h1>
          <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
            {holdings.length} {t.portfolioPage.holdings}
            <span className="mx-1.5 text-[var(--color-text-muted)]/30">·</span>
            <span className="text-[var(--color-text-muted)]/60">{dataTimestamp}</span>
          </p>
        </div>
      </div>

      <StateWrapper
        state={state}
        emptyMessage={t.portfolioPage.emptyMessage}
        loadingMessage={t.portfolioPage.loadingMessage}
      >
        <div className="flex flex-col gap-5">

          {/* ── 0. Status Summary: 组合状态一句话 ── */}
          {state === "success" && (
            <p className="text-sm text-[var(--color-text)] leading-relaxed">
              {stressItems.length > 0 && hasBreaches
                ? isZh
                  ? `你的组合有 ${stressItems.length} 只持仓需要优先留意，其中 ${stressItems[0]?.ticker} 风险最高。`
                  : `${stressItems.length} holding(s) need attention. ${stressItems[0]?.ticker} carries the highest risk.`
                : stressItems.length > 0
                  ? isZh
                    ? isSingleHolding
                      ? `你的组合目前有 1 只持仓需要留意，建议先看看。`
                      : `你的组合目前有 ${stressItems.length} 只持仓需要留意，建议先从风险更高的开始看。`
                    : `${stressItems.length} holding(s) need attention. Start with the highest risk.`
                  : hasBreaches
                    ? isZh
                      ? "你的组合偏离了原计划，主要问题是持仓过度集中。"
                      : "Your portfolio has drifted from plan — primarily due to concentration."
                    : t.portfolioSummary.allSteady}
            </p>
          )}

          {/* ── 1. Stress Items: "需要你留意的" ── */}
          {state === "success" && (
            <MarketStressPanel
              items={stressItems}
              variant="full"
              investorContext={investorContext}
            />
          )}

          {/* ── 2. Drift / No-plan CTA ── */}
          {state === "success" && !hasCustomPlan ? (
            <div className="rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] border-dashed p-5">
              <p className="text-sm text-[var(--color-text)] font-medium mb-1">
                {isZh ? "还没有设定投资计划" : "No investment plan configured"}
              </p>
              <p className="text-xs text-[var(--color-text-muted)] mb-3 leading-relaxed">
                {isZh
                  ? "设定目标配比后，系统会自动监控持仓是否偏离计划，并在超出限制时提醒你。"
                  : "Set your target allocation so the system can monitor drift and alert you when holdings exceed limits."}
              </p>
              <Link
                href="/settings"
                className="inline-flex items-center px-3 py-1.5 text-xs font-medium rounded-md bg-[var(--color-primary)]/10 text-[var(--color-primary)] hover:bg-[var(--color-primary)]/20 transition-colors"
              >
                {isZh ? "去设定计划" : "Set up plan"}
              </Link>
            </div>
          ) : state === "success" && hasBreaches && driftResult ? (
            <DriftModule drift={driftResult} singleHolding={isSingleHolding} />
          ) : null}

          {/* ── 3. Portfolio Overview: 概览区 ── */}
          {summary && (
            <PortfolioRiskPanel
              summary={summary}
              holdings={holdings}
              driftResult={driftResult}
            />
          )}

          {/* ── 4. Holdings Table ── */}
          <SectionCard title={t.portfolioPage.holdingsTitle}>
            <PortfolioTable
              holdings={holdings}
              onRemove={portfolio.remove}
              onRowClick={(ticker) => router.push(`/stock/${ticker}`)}
            />
          </SectionCard>

          {/* ── 5. Advanced Analysis (accordion) ── */}
          <Accordion
            sections={[
              {
                id: "advanced-analysis",
                title: t.portfolioPage.advancedAnalysis,
                defaultOpen: false,
                children: (
                  <>
                    {/* Risk distribution bar */}
                    {summary && (() => {
                      const total = summary.total_stocks || 1;
                      const lowPct = (summary.low_risk_count / total) * 100;
                      const medPct = (summary.medium_risk_count / total) * 100;
                      const highPct = (summary.high_risk_count / total) * 100;
                      return (
                        <SectionCard title={t.portfolioPage.riskDistribution}>
                          <div className="flex h-4 rounded-full overflow-hidden bg-[var(--color-surface-overlay)]">
                            {lowPct > 0 && (
                              <div
                                className="bg-risk-low transition-all"
                                style={{ width: `${lowPct}%` }}
                                title={`${t.common.low}: ${lowPct.toFixed(0)}%`}
                              />
                            )}
                            {medPct > 0 && (
                              <div
                                className="bg-risk-medium transition-all"
                                style={{ width: `${medPct}%` }}
                                title={`${t.common.medium}: ${medPct.toFixed(0)}%`}
                              />
                            )}
                            {highPct > 0 && (
                              <div
                                className="bg-risk-high transition-all"
                                style={{ width: `${highPct}%` }}
                                title={`${t.common.high}: ${highPct.toFixed(0)}%`}
                              />
                            )}
                          </div>
                          <div className="flex items-center gap-4 mt-2 text-xs text-[var(--color-text-muted)]">
                            <span className="flex items-center gap-1">
                              <span className="w-2 h-2 rounded-full bg-risk-low" /> {t.common.low}
                            </span>
                            <span className="flex items-center gap-1">
                              <span className="w-2 h-2 rounded-full bg-risk-medium" /> {t.common.medium}
                            </span>
                            <span className="flex items-center gap-1">
                              <span className="w-2 h-2 rounded-full bg-risk-high" /> {t.common.high}
                            </span>
                          </div>
                        </SectionCard>
                      );
                    })()}

                    {/* Sector aggregation */}
                    <SectionCard title={t.portfolioPage.sectorAggregation}>
                      <SectorAggregationTable sectors={sectors} />
                    </SectionCard>

                    {/* Full Drift Module (when no breaches, still available here) */}
                    {hasCustomPlan && driftResult && !hasBreaches && (
                      <DriftModule drift={driftResult} singleHolding={isSingleHolding} />
                    )}
                  </>
                ),
              },
            ]}
          />

          {/* ── Closing CTA: only when all steady ── */}
          {stressItems.length === 0 && !hasBreaches && (
            <div className="rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] p-4 text-center">
              <p className="text-sm text-[var(--color-text-muted)] mb-2">
                {t.portfolioSummary.allSteady}
              </p>
              <Link href="/missions/" className="text-xs text-[var(--color-primary)] hover:underline transition-colors font-medium">
                {isZh ? "把组合加入监控" : "Add portfolio to monitoring"}
              </Link>
            </div>
          )}

          {/* ── Page Footer: Disclaimer (always visible) ── */}
          <div className="pt-2 pb-4 border-t border-[var(--color-border)]/50">
            <p className="text-[11px] text-[var(--color-text-muted)]/50 leading-relaxed">
              {t.disclaimer.text}
            </p>
          </div>
        </div>
      </StateWrapper>
    </div>
  );
}
