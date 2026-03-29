"use client";

import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useLocale } from "@/i18n/context";
import { useTranslateRisk, useTranslateResearch, useTranslateResearchBrief, useTranslateProtocol, useTranslateWhatChanged, useTranslateSignals, useTranslateNews, useTranslateDerivedFacts } from "@/i18n/useContentZh";
import { useStockData } from "@/hooks/useStockData";
import { useWatchlist } from "@/hooks/useWatchlist";
import { useToast } from "@/components/shared/Toast";
import { usePortfolio } from "@/hooks/usePortfolio";
import { useInvestorContext } from "@/hooks/useInvestorContext";
import { fetchRiskSparkline } from "@/services/riskService";
import StateWrapper from "@/components/shared/StateWrapper";
import Accordion from "@/components/shared/Accordion";
import StockHeaderCard from "@/components/stock/StockHeaderCard";
import TldrCard from "@/components/stock/TldrCard";

import RiskModule from "@/components/stock/RiskModule";
import RiskTrendModule from "@/components/stock/RiskTrendModule";
import RiskProtocolCard from "@/components/stock/RiskProtocolCard";
import WhatChangedCard from "@/components/stock/WhatChangedCard";
import TimeSensitiveSignals from "@/components/stock/TimeSensitiveSignals";
import PrioritizedNewsList from "@/components/stock/PrioritizedNewsList";
import AgentStatusPanel from "@/components/agents/AgentStatusPanel";
import SetAlertDrawer from "@/components/stock/SetAlertDrawer";

import Link from "next/link";
import ScoreContextBlock from "@/components/stock/ScoreContextBlock";
import ResearchBriefCard from "@/components/stock/ResearchBriefCard";
import TaskContextBanner from "@/components/stock/TaskContextBanner";

export default function StockDetailClient() {
  const params = useParams<{ ticker: string }>();
  const router = useRouter();
  const searchParams = useSearchParams();
  const ticker = (params.ticker ?? "").toUpperCase();
  const taskId = searchParams.get("task_id");

  const { state, data, agents, error } = useStockData(ticker);
  const watchlist = useWatchlist();
  const portfolio = usePortfolio();
  const { toast } = useToast();
  const { context: investorContext } = useInvestorContext();
  const { t } = useLocale();
  const tRisk = useTranslateRisk(ticker, data?.risk ?? {} as any);
  const tResearch = useTranslateResearch(ticker, data?.research ?? {} as any);
  const tBrief = useTranslateResearchBrief(ticker, data?.research_brief ?? null);
  const tProtocol = useTranslateProtocol(data?.risk_protocol ?? {} as any);
  const tWhatChanged = useTranslateWhatChanged(ticker, data?.what_changed_7d ?? {} as any);
  const tSignals = useTranslateSignals(data?.time_sensitive_signals ?? []);
  const tNews = useTranslateNews(data?.prioritized_news ?? []);
  const tDerivedFacts = useTranslateDerivedFacts(data?.derived_facts);
  const [sparkline, setSparkline] = useState<number[]>([]);
  const [alertOpen, setAlertOpen] = useState(false);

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

  if (state === "loading" && agents.length > 0) {
    return (
      <div className="max-w-4xl mx-auto flex flex-col items-center gap-3 py-10">
        <h1 className="text-xl font-bold text-[var(--color-text)]">{ticker}</h1>
        <div className="w-8 h-8 border-2 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin" />
        <p className="text-sm text-[var(--color-text-muted)]">
          {t.stock.runningAgents} {ticker}...
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <button
        onClick={() => router.back()}
        className="mb-2 text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors flex items-center gap-1"
      >
        ← {t.common.back}
      </button>
      {taskId && <TaskContextBanner taskId={taskId} />}

      <StateWrapper
        state={state}
        errorMessage={error ?? `${t.common.error} — ${ticker}`}
        loadingMessage={`${t.stock.runningAgents} ${ticker}...`}
      >
        {data && (
          <div className="flex flex-col gap-3 sm:gap-5 animate-stagger">
            {/* ── Header ── */}
            <StockHeaderCard
              quote={data.quote}
              riskLevel={data.risk.risk_level}
              riskTrend={data.risk.risk_trend_7d}
              inWatchlist={watchlist.has(ticker)}
              inPortfolio={portfolio.has(ticker)}
              onAddWatchlist={() => {
                if (watchlist.has(ticker)) {
                  watchlist.remove(ticker);
                  toast("已从关注列表移除", "info");
                } else {
                  watchlist.add(ticker);
                  toast("已加入关注列表", "success");
                }
              }}
              onAddCompare={() => router.push(`/compare?add=${ticker}`)}
              onAddPortfolio={() =>
                portfolio.has(ticker)
                  ? portfolio.remove(ticker)
                  : portfolio.add(ticker)
              }
              onSetAlert={() => setAlertOpen(true)}
            />

            {/* ── TL;DR Card — one glance summary ── */}
            <TldrCard
              ticker={ticker}
              riskScore={data.risk.risk_score}
              riskLevel={data.risk.risk_level}
              riskTrend={data.risk.risk_trend_7d}
              whatChanged={tWhatChanged?.summary}
            />

            {/* Source-aware CTA */}
            <div className="flex items-center gap-3">
              {taskId ? (
                <Link href="/inbox/" className="text-xs text-[var(--color-primary)] hover:underline">
                  {t.stock.ctaBackToInbox}
                </Link>
              ) : (
                <button
                  onClick={() => setAlertOpen(true)}
                  className="text-xs text-[var(--color-primary)] hover:underline"
                >
                  {t.stock.ctaSetAlert}
                </button>
              )}
            </div>

            {/* ── Accordion sections ── */}
            <Accordion
              sections={[
                {
                  id: "overview",
                  title: t.stock.sectionOverview,
                  defaultOpen: true,
                  children: (
                    <>
                      <ScoreContextBlock
                        risk={tRisk}
                        eventState={data.event_monitoring}
                      />
                      <RiskModule risk={tRisk} />
                      <RiskTrendModule
                        risk={tRisk}
                        sparklineData={sparkline}
                        derivedFacts={tDerivedFacts}
                      />
                      <RiskProtocolCard
                        protocol={tProtocol}
                        riskLevel={data.risk.risk_level}
                        riskScore={data.risk.risk_score}
                        sector={data.quote.sector}
                        investorContext={investorContext}
                      />
                    </>
                  ),
                },
                {
                  id: "research",
                  title: tBrief || tNews.length > 0
                    ? `${t.stock.sectionResearch}（${t.stock.sectionResearchPreview.replace("{briefCount}", tBrief ? "1" : "0").replace("{newsCount}", String(tNews.length))}）`
                    : t.stock.sectionResearch,
                  children: (
                    <>
                      {tBrief && (
                        <ResearchBriefCard
                          brief={tBrief}
                          riskLevel={data.risk.risk_level}
                          protocol={data.risk_protocol.protocol}
                          investorContext={investorContext}
                          sector={data.quote.sector}
                          source={data.research_brief_source}
                        />
                      )}
                      <WhatChangedCard data={tWhatChanged} />
                      <TimeSensitiveSignals signals={tSignals} />
                      <PrioritizedNewsList items={tNews} />
                    </>
                  ),
                },
                {
                  id: "pipeline",
                  title: t.stock.sectionPipeline,
                  children: (
                    <AgentStatusPanel agents={data.agents} />
                  ),
                },
              ]}
            />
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
