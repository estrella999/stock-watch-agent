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
  const [taskSectionTarget, setTaskSectionTarget] = useState<string | null>(null);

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
    const completedCount = agents.filter(a => a.status === "success" || a.status === "error").length;
    const runningAgent = agents.find(a => a.status === "running");
    const agentLabelKey: Record<string, keyof typeof t.agentPanel> = {
      orchestrator: "orchestratorLabel",
      financial: "financialLabel",
      news: "newsLabel",
      quant: "quantLabel",
      risk_engine: "riskEngineLabel",
      alert_evaluator: "alertEvalLabel",
    };
    const runningLabel = runningAgent
      ? (t.agentPanel[agentLabelKey[runningAgent.agent]] ?? runningAgent.agent)
      : "";

    return (
      <div className="max-w-4xl mx-auto flex flex-col gap-4 py-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 border-2 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin shrink-0" />
          <div>
            <h1 className="text-lg font-bold text-[var(--color-text)]">
              {t.stock.analyzingTitle.replace("{ticker}", ticker)}
            </h1>
            <p className="text-xs text-[var(--color-text-muted)]">
              {t.stock.analyzingProgress
                .replace("{done}", String(completedCount))
                .replace("{total}", String(agents.length))}
              {runningLabel && ` · ${t.stock.analyzingCurrentStep.replace("{step}", runningLabel as string)}`}
            </p>
          </div>
        </div>

        {/* Live agent pipeline */}
        <AgentStatusPanel agents={agents} defaultOpen={true} />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <button
        onClick={() => router.back()}
        className="mb-3 px-2.5 py-1 rounded-lg text-xs font-medium text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-surface-overlay)] transition-all flex items-center gap-1.5"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
        {t.common.back}
      </button>
      {taskId && (
        <TaskContextBanner
          taskId={taskId}
          onTaskLoaded={(task) => {
            const tr = task.trigger_reason ?? "";
            if (tr.includes("news") || tr.includes("bearish") || tr.includes("event") || tr.includes("earnings")) {
              setTaskSectionTarget("research");
            } else {
              setTaskSectionTarget("overview");
            }
          }}
        />
      )}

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

            {/* Source-aware CTA — only show inbox link when coming from a task */}
            {taskId && (
              <div className="flex items-center gap-3">
                <Link href="/inbox/" className="text-xs text-[var(--color-primary)] hover:underline">
                  {t.stock.ctaBackToInbox}
                </Link>
              </div>
            )}

            {/* ── Accordion sections ── */}
            <Accordion
              forceOpenIds={taskSectionTarget ? [taskSectionTarget] : undefined}
              highlightId={taskSectionTarget ?? undefined}
              sections={[
                {
                  id: "overview",
                  title: t.stock.sectionOverview,
                  defaultOpen: true,
                  children: (
                    <>
                      <RiskModule
                        risk={tRisk}
                        eventState={data.event_monitoring}
                        sparklineData={sparkline}
                        derivedFacts={tDerivedFacts}
                      />
                      {tSignals.length > 0 && <TimeSensitiveSignals signals={tSignals} />}
                    </>
                  ),
                },
                ...(tBrief ? [{
                  id: "brief",
                  title: t.stock.sectionBrief,
                  defaultOpen: true,
                  children: (
                    <ResearchBriefCard
                      brief={tBrief}
                      riskLevel={data.risk.risk_level}
                      protocol={data.risk_protocol.protocol}
                      investorContext={investorContext}
                      sector={data.quote.sector}
                      source={data.research_brief_source}
                    />
                  ),
                }] : []),
                {
                  id: "research",
                  title: tNews.length > 0
                    ? `${t.stock.sectionResearch}（${tNews.length} 条）`
                    : t.stock.sectionResearch,
                  defaultOpen: true,
                  children: (
                    <PrioritizedNewsList items={tNews} />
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
