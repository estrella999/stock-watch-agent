"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useStockData } from "@/hooks/useStockData";
import { useWatchlist } from "@/hooks/useWatchlist";
import { usePortfolio } from "@/hooks/usePortfolio";
import { useInvestorContext } from "@/hooks/useInvestorContext";
import { fetchRiskSparkline } from "@/services/riskService";
import StateWrapper from "@/components/shared/StateWrapper";
import StockHeaderCard from "@/components/stock/StockHeaderCard";
import ResearchSummaryCard from "@/components/cards/ResearchSummaryCard";
import RiskModule from "@/components/stock/RiskModule";
import RiskTrendModule from "@/components/stock/RiskTrendModule";
import RiskProtocolCard from "@/components/stock/RiskProtocolCard";
import WhatChangedCard from "@/components/stock/WhatChangedCard";
import TimeSensitiveSignals from "@/components/stock/TimeSensitiveSignals";
import PrioritizedNewsList from "@/components/stock/PrioritizedNewsList";
import AgentStatusPanel from "@/components/agents/AgentStatusPanel";
import SetAlertDrawer from "@/components/stock/SetAlertDrawer";
import SummaryStrip from "@/components/stock/SummaryStrip";
import ScoreContextBlock from "@/components/stock/ScoreContextBlock";
import ResearchBriefCard from "@/components/stock/ResearchBriefCard";

export default function StockDetailClient() {
  const params = useParams<{ ticker: string }>();
  const router = useRouter();
  const ticker = (params.ticker ?? "").toUpperCase();

  const { state, data, agents, error } = useStockData(ticker);
  const watchlist = useWatchlist();
  const portfolio = usePortfolio();
  const { context: investorContext } = useInvestorContext();
  const [sparkline, setSparkline] = useState<number[]>([]);
  const [alertOpen, setAlertOpen] = useState(false);

  // Track recently viewed — only when user actually opens a stock detail page
  useEffect(() => {
    if (!ticker) return;
    try {
      const RECENT_KEY = "swa-recent-viewed";
      const stored = localStorage.getItem(RECENT_KEY);
      const recent: string[] = stored ? JSON.parse(stored) : [];
      const updated = [ticker, ...recent.filter((t) => t !== ticker)].slice(0, 5);
      localStorage.setItem(RECENT_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
  }, [ticker]);

  useEffect(() => {
    fetchRiskSparkline(ticker).then(setSparkline);
  }, [ticker]);

  // Show agent status during loading
  if (state === "loading" && agents.length > 0) {
    return (
      <div className="max-w-4xl mx-auto flex flex-col gap-6">
        <h1 className="text-xl font-bold text-white">{ticker}</h1>
        <AgentStatusPanel agents={agents} defaultOpen />
        <div className="flex flex-col items-center gap-3 py-10">
          <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-slate-500">
            Running agents for {ticker}...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <StateWrapper
        state={state}
        errorMessage={error ?? `Failed to load data for ${ticker}`}
        loadingMessage={`Running agents for ${ticker}...`}
      >
        {data && (
          <div className="flex flex-col gap-3 sm:gap-5 animate-stagger">
            {/* ── Layer 1: What is happening now ── */}

            {/* 1. Header */}
            <StockHeaderCard
              quote={data.quote}
              riskLevel={data.risk.risk_level}
              riskTrend={data.risk.risk_trend_7d}
              inWatchlist={watchlist.has(ticker)}
              inPortfolio={portfolio.has(ticker)}
              onAddWatchlist={() =>
                watchlist.has(ticker)
                  ? watchlist.remove(ticker)
                  : watchlist.add(ticker)
              }
              onAddCompare={() =>
                router.push(`/compare?add=${ticker}`)
              }
              onAddPortfolio={() =>
                portfolio.has(ticker)
                  ? portfolio.remove(ticker)
                  : portfolio.add(ticker)
              }
              onSetAlert={() => setAlertOpen(true)}
            />

            {/* 2. Summary Strip — Now / Why / What needs checking */}
            <SummaryStrip
              risk={data.risk}
              protocol={data.risk_protocol}
              brief={data.research_brief ?? undefined}
              canonical={data.canonical}
              eventState={data.event_monitoring}
            />

            {/* 2b. Score Context — bridge between summary and risk framework */}
            <ScoreContextBlock
              risk={data.risk}
              eventState={data.event_monitoring}
            />

            {/* ── Layer 2: Risk framework ── */}

            {/* 3. Risk Analysis */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <RiskModule risk={data.risk} />
              {/* 4. Risk Trend */}
              <RiskTrendModule
                risk={data.risk}
                sparklineData={sparkline}
                derivedFacts={data.derived_facts}
              />
            </div>

            {/* 5. Risk Protocol */}
            <RiskProtocolCard
              protocol={data.risk_protocol}
              riskLevel={data.risk.risk_level}
              riskScore={data.risk.risk_score}
              sector={data.quote.sector}
              investorContext={investorContext}
            />

            {/* ── Layer 3: Research interpretation ── */}

            {/* 6. AI Research Summary — beginner-friendly overview */}
            <ResearchSummaryCard research={data.research} />

            {/* 7. Research Brief — analyst-prep layer (LLM-generated or mock fallback) */}
            {data.research_brief && (
              <ResearchBriefCard
                brief={data.research_brief}
                riskLevel={data.risk.risk_level}
                protocol={data.risk_protocol.protocol}
                investorContext={investorContext}
                sector={data.quote.sector}
                source={data.research_brief_source}
              />
            )}

            {/* ── Layer 4: Evidence / event detail ── */}

            {/* 8. What Changed in the Last 7 Days */}
            <WhatChangedCard data={data.what_changed_7d} />

            {/* 9. Time-Sensitive Signals */}
            <TimeSensitiveSignals signals={data.time_sensitive_signals} />

            {/* 10. Events & News */}
            <PrioritizedNewsList items={data.prioritized_news} />

            {/* 11. Agent Pipeline */}
            <AgentStatusPanel agents={data.agents} />
          </div>
        )}
      </StateWrapper>

      <SetAlertDrawer
        ticker={ticker}
        open={alertOpen}
        onClose={() => setAlertOpen(false)}
      />
    </div>
  );
}
