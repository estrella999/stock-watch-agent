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

export default function PortfolioPage() {
  const router = useRouter();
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
          <h1 className="text-xl font-bold text-white">Portfolio</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            {holdings.length} holding{holdings.length !== 1 ? "s" : ""} &middot;
            Equal weight default
          </p>
        </div>
      </div>

      <StateWrapper
        state={state}
        emptyMessage="No holdings. Add stocks from the stock detail page."
        loadingMessage="Computing portfolio risk..."
      >
        <div className="flex flex-col gap-5">
          {/* Needs Attention Now — stress panel (top position for urgency) */}
          <MarketStressPanel items={stressItems} variant="full" investorContext={investorContext} />

          {/* Summary cards */}
          {summary && <PortfolioRiskPanel summary={summary} />}

          {/* Risk distribution bar */}
          {riskDistBar && (
            <SectionCard title="Risk Distribution">
              <div className="flex h-4 rounded-full overflow-hidden bg-surface-overlay">
                {riskDistBar.lowPct > 0 && (
                  <div
                    className="bg-risk-low transition-all"
                    style={{ width: `${riskDistBar.lowPct}%` }}
                    title={`Low: ${riskDistBar.lowPct.toFixed(0)}%`}
                  />
                )}
                {riskDistBar.medPct > 0 && (
                  <div
                    className="bg-risk-medium transition-all"
                    style={{ width: `${riskDistBar.medPct}%` }}
                    title={`Medium: ${riskDistBar.medPct.toFixed(0)}%`}
                  />
                )}
                {riskDistBar.highPct > 0 && (
                  <div
                    className="bg-risk-high transition-all"
                    style={{ width: `${riskDistBar.highPct}%` }}
                    title={`High: ${riskDistBar.highPct.toFixed(0)}%`}
                  />
                )}
              </div>
              <div className="flex items-center gap-4 mt-2 text-xs text-slate-400">
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-risk-low" /> Low
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-risk-medium" /> Medium
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-risk-high" /> High
                </span>
              </div>
            </SectionCard>
          )}

          {/* Sector aggregation */}
          <SectionCard title="Sector Aggregation">
            <SectorAggregationTable sectors={sectors} />
          </SectionCard>

          {/* Allocation Drift Monitor */}
          {driftResult && <DriftModule drift={driftResult} />}

          {/* Holdings table */}
          <SectionCard title="Holdings">
            <PortfolioTable
              holdings={holdings}
              onRemove={portfolio.remove}
              onRowClick={(ticker) => router.push(`/stock/${ticker}`)}
            />
          </SectionCard>
        </div>
      </StateWrapper>
    </div>
  );
}
