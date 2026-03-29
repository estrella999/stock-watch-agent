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
  const { context: investorContext } = useInvestorContext();
  const [state, setState] = useState<PageState>("loading");
  const [summary, setSummary] = useState<PortfolioSummary | null>(null);
  const [sectors, setSectors] = useState<SectorAggregation[]>([]);
  const [stressItems, setStressItems] = useState<MarketStressItem[]>([]);
  const [driftResult, setDriftResult] = useState<DriftResult | null>(null);

  // Use saved portfolio or fall back to mock
  const holdings =
    portfolio.holdings.length > 0 ? portfolio.holdings : mockPortfolioHoldings;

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

  // Risk distribution bar
  const riskDistBar = summary
    ? (() => {
        const total = summary.total_stocks || 1;
        const lowPct = (summary.low_risk_count / total) * 100;
        const medPct = (summary.medium_risk_count / total) * 100;
        const highPct = (summary.high_risk_count / total) * 100;
        return { lowPct, medPct, highPct };
      })()
    : null;

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-[var(--color-text)]">{t.portfolioPage.title}</h1>
          <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
            {holdings.length} {t.portfolioPage.holdings} &middot;
            {t.portfolioPage.equalWeight}
          </p>
        </div>
      </div>

      <StateWrapper
        state={state}
        emptyMessage={t.portfolioPage.emptyMessage}
        loadingMessage={t.portfolioPage.loadingMessage}
      >
        <div className="flex flex-col gap-5">
          {/* Portfolio summary sentence */}
          {state === "success" && (
            <div className="rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] p-4">
              <p className="text-sm text-[var(--color-text)]">
                {stressItems.length === 0
                  ? t.portfolioSummary.allSteady
                  : t.portfolioSummary.someNeedAttention.replace("{count}", String(stressItems.length))}
              </p>
            </div>
          )}

          {/* Needs Attention Now — stress panel (only when there are items) */}
          {stressItems.length > 0 && (
            <MarketStressPanel items={stressItems} variant="full" investorContext={investorContext} />
          )}

          {/* Summary cards */}
          {summary && <PortfolioRiskPanel summary={summary} />}

          {/* Advanced Analysis accordion */}
          <Accordion
            sections={[
              {
                id: "advanced-analysis",
                title: t.portfolioPage.advancedAnalysis,
                defaultOpen: false,
                children: (
                  <>
                    {/* Risk distribution bar */}
                    {riskDistBar && (
                      <SectionCard title={t.portfolioPage.riskDistribution}>
                        <div className="flex h-4 rounded-full overflow-hidden bg-[var(--color-surface-overlay)]">
                          {riskDistBar.lowPct > 0 && (
                            <div
                              className="bg-risk-low transition-all"
                              style={{ width: `${riskDistBar.lowPct}%` }}
                              title={`${t.common.low}: ${riskDistBar.lowPct.toFixed(0)}%`}
                            />
                          )}
                          {riskDistBar.medPct > 0 && (
                            <div
                              className="bg-risk-medium transition-all"
                              style={{ width: `${riskDistBar.medPct}%` }}
                              title={`${t.common.medium}: ${riskDistBar.medPct.toFixed(0)}%`}
                            />
                          )}
                          {riskDistBar.highPct > 0 && (
                            <div
                              className="bg-risk-high transition-all"
                              style={{ width: `${riskDistBar.highPct}%` }}
                              title={`${t.common.high}: ${riskDistBar.highPct.toFixed(0)}%`}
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
                    )}

                    {/* Sector aggregation */}
                    <SectionCard title={t.portfolioPage.sectorAggregation}>
                      <SectorAggregationTable sectors={sectors} />
                    </SectionCard>

                    {/* Allocation Drift Monitor */}
                    {driftResult && <DriftModule drift={driftResult} />}
                  </>
                ),
              },
            ]}
          />

          {/* Holdings table — exclude stress tickers to avoid duplication */}
          <SectionCard title={stressItems.length > 0 ? t.portfolioPage.otherHoldings : t.portfolioPage.holdingsTitle}>
            <PortfolioTable
              holdings={(() => {
                const stressTickers = new Set(stressItems.map(i => i.ticker));
                return holdings.filter(h => !stressTickers.has(h.ticker));
              })()}
              onRemove={portfolio.remove}
              onRowClick={(ticker) => router.push(`/stock/${ticker}`)}
            />
          </SectionCard>

          {/* Closing CTA */}
          <div className="flex items-center gap-3 mt-2">
            <Link href="/inbox/" className="px-3 py-1.5 text-xs rounded-md bg-[var(--color-primary)]/10 text-[var(--color-primary)] border border-[var(--color-primary)]/20 hover:bg-[var(--color-primary)]/20 transition-colors font-medium">
              {t.portfolioSummary.ctaInbox}
            </Link>
            <Link href="/missions/" className="text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors">
              {t.portfolioSummary.ctaCreateMission}
            </Link>
          </div>
        </div>
      </StateWrapper>
    </div>
  );
}
