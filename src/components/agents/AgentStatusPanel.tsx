"use client";

import { useEffect, useState } from "react";
import type { AgentRun, AgentName } from "@/types";

interface AgentStatusPanelProps {
  agents: AgentRun[];
  defaultOpen?: boolean;
}

const agentMeta: Record<
  AgentName,
  { label: string; role: string; icon: string }
> = {
  orchestrator: {
    label: "Orchestrator",
    role: "Validates input, dispatches agents, aggregates final payload",
    icon: "O",
  },
  financial: {
    label: "Financial Agent",
    role: "Fetches quote, company profile, generates AI research summary",
    icon: "F",
  },
  news: {
    label: "News Agent",
    role: "Fetches news, deduplicates, ranks by importance, tags sentiment",
    icon: "N",
  },
  quant: {
    label: "Quant Agent",
    role: "Computes volatility, drawdown, risk score, trend analysis",
    icon: "Q",
  },
  risk_engine: {
    label: "Risk Engine",
    role: "Assigns protocol, evaluates time signals, logs changes",
    icon: "R",
  },
  alert_evaluator: {
    label: "Alert Evaluator",
    role: "Evaluates alert rules, computes urgency, flags escalation",
    icon: "A",
  },
};

const statusConfig: Record<
  AgentRun["status"],
  { dot: string; text: string; label: string; bar: string }
> = {
  idle: {
    dot: "bg-slate-600",
    text: "text-slate-500",
    label: "Waiting",
    bar: "bg-slate-700",
  },
  running: {
    dot: "bg-accent animate-pulse",
    text: "text-accent-hover",
    label: "Running",
    bar: "bg-accent",
  },
  success: {
    dot: "bg-risk-low",
    text: "text-risk-low",
    label: "Complete",
    bar: "bg-risk-low",
  },
  error: {
    dot: "bg-risk-high",
    text: "text-risk-high",
    label: "Error",
    bar: "bg-risk-high",
  },
};

function ElapsedTime({ startedAt, finishedAt }: { startedAt?: string; finishedAt?: string }) {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!startedAt) return;

    if (finishedAt) {
      setElapsed(new Date(finishedAt).getTime() - new Date(startedAt).getTime());
      return;
    }

    const start = new Date(startedAt).getTime();
    const interval = setInterval(() => {
      setElapsed(Date.now() - start);
    }, 100);
    return () => clearInterval(interval);
  }, [startedAt, finishedAt]);

  if (!startedAt) return null;

  return (
    <span className="text-[10px] text-slate-600 tabular-nums">
      {(elapsed / 1000).toFixed(1)}s
    </span>
  );
}

const AGENT_ORDER: AgentName[] = [
  "orchestrator",
  "financial",
  "news",
  "quant",
  "risk_engine",
  "alert_evaluator",
];

export default function AgentStatusPanel({ agents, defaultOpen = false }: AgentStatusPanelProps) {
  const [expandedAgent, setExpandedAgent] = useState<AgentName | null>(null);
  const [panelOpen, setPanelOpen] = useState(defaultOpen);
  const agentMap = new Map(agents.map((a) => [a.agent, a]));
  const completedCount = agents.filter(
    (a) => a.status === "success" || a.status === "error"
  ).length;
  const totalCount = agents.length;
  const overallProgress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;
  const allDone = completedCount === totalCount && totalCount > 0;

  return (
    <div className="rounded-xl bg-surface-raised border border-surface-border hover:border-surface-border/80 transition-colors duration-200">
      {/* Header — clickable to expand/collapse */}
      <button
        onClick={() => setPanelOpen(!panelOpen)}
        className="flex items-center justify-between w-full px-5 py-3 text-left"
      >
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-semibold text-slate-200">System View</h2>
          <span className="text-[10px] font-medium uppercase tracking-wider text-slate-600 bg-surface-overlay border border-surface-border rounded px-1.5 py-px">
            Demo Architecture
          </span>
        </div>
        <div className="flex items-center gap-2">
          {allDone ? (
            <span className="text-xs text-risk-low font-medium">
              {totalCount} agents complete
            </span>
          ) : (
            <span className="text-xs text-slate-500">
              {completedCount}/{totalCount} complete
            </span>
          )}
          <span className="text-[10px] text-slate-600">
            {panelOpen ? "▲" : "▼"}
          </span>
        </div>
      </button>

      {/* Collapsible body */}
      {panelOpen && (
      <div className="px-5 pb-5 pt-0 border-t border-surface-border">
      {/* Disclosure */}
      <p className="text-[10px] text-slate-600 mt-3 mb-4">
        Pipeline is simulated for demo purposes. Risk scoring is computed. Protocol, signals, and change detection are rule-based. Research Brief is AI-generated when an API key is configured, otherwise demo content.
      </p>

      <div className="flex flex-col gap-1">
        {/* Overall progress bar */}
        <div className="flex items-center gap-3 mb-3">
          <span className="text-[10px] text-slate-500 uppercase tracking-wider w-16 shrink-0">
            Progress
          </span>
          <div className="flex-1 h-1.5 rounded-full bg-surface-overlay overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ease-out ${
                allDone ? "bg-risk-low" : "bg-accent"
              }`}
              style={{ width: `${overallProgress}%` }}
            />
          </div>
          <span className="text-[10px] text-slate-500 tabular-nums w-8 text-right">
            {Math.round(overallProgress)}%
          </span>
        </div>

        {/* Workflow diagram */}
        <div className="flex flex-col gap-0">
          {AGENT_ORDER.map((agentName, index) => {
            const agent = agentMap.get(agentName);
            if (!agent) return null;
            const meta = agentMeta[agentName];
            const style = statusConfig[agent.status];
            const isLast = index === AGENT_ORDER.length - 1;
            const isExpanded = expandedAgent === agentName;

            return (
              <div key={agentName} className="flex gap-3">
                {/* Timeline connector */}
                <div className="flex flex-col items-center w-8 shrink-0">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                      agent.status === "success"
                        ? "bg-risk-low/15 text-risk-low border border-risk-low/30"
                        : agent.status === "running"
                          ? "bg-accent/15 text-accent-hover border border-accent/30"
                          : agent.status === "error"
                            ? "bg-risk-high/15 text-risk-high border border-risk-high/30"
                            : "bg-surface-overlay text-slate-500 border border-surface-border"
                    }`}
                  >
                    {agent.status === "success" ? (
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M3 7L6 10L11 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    ) : agent.status === "error" ? (
                      "!"
                    ) : (
                      meta.icon
                    )}
                  </div>
                  {!isLast && (
                    <div
                      className={`w-0.5 transition-colors duration-300 ${
                        agent.status === "success"
                          ? "bg-risk-low/30"
                          : "bg-surface-border"
                      } ${isExpanded ? "h-auto min-h-6" : "h-6"}`}
                    />
                  )}
                </div>

                {/* Agent info */}
                <div className="flex-1 min-w-0 pb-3">
                  <button
                    onClick={() => setExpandedAgent(isExpanded ? null : agentName)}
                    className="flex items-center justify-between w-full text-left"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-slate-200">
                        {meta.label}
                      </span>
                      <span className={`text-xs font-medium ${style.text}`}>
                        {style.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <ElapsedTime
                        startedAt={agent.started_at}
                        finishedAt={agent.finished_at}
                      />
                      <span className="text-[10px] text-slate-600">
                        {isExpanded ? "▲" : "▼"}
                      </span>
                    </div>
                  </button>

                  {/* Role line — always visible */}
                  <p className="text-xs text-slate-500 mt-0.5">
                    {meta.role}
                  </p>

                  {/* Progress bar */}
                  <div className="mt-1.5 h-1 rounded-full bg-surface-overlay overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${style.bar}`}
                      style={{
                        width:
                          agent.status === "success" || agent.status === "error"
                            ? "100%"
                            : agent.status === "running"
                              ? "60%"
                              : "0%",
                      }}
                    />
                  </div>

                  {/* Expanded detail: I/O, handoff, fallback */}
                  {isExpanded && agent.status !== "idle" && (
                    <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {agent.input && (
                        <DetailField label="Input" value={agent.input} />
                      )}
                      {agent.output && (
                        <DetailField label="Output" value={agent.output} />
                      )}
                      {agent.handoff_condition && (
                        <DetailField label="Handoff" value={agent.handoff_condition} />
                      )}
                      {agent.fallback_behavior && (
                        <DetailField label="Fallback" value={agent.fallback_behavior} />
                      )}
                    </div>
                  )}

                  {agent.error_message && (
                    <p className="text-xs text-risk-high mt-1">
                      {agent.error_message}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      </div>
      )}
    </div>
  );
}

function DetailField({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded px-2 py-1.5 bg-surface-overlay/50 border border-surface-border">
      <span className="text-[9px] font-semibold uppercase tracking-wider text-slate-600 block mb-0.5">
        {label}
      </span>
      <p className="text-[11px] text-slate-400 leading-relaxed">{value}</p>
    </div>
  );
}
