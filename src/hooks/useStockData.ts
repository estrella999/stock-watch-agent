"use client";

import { useState, useEffect, useCallback } from "react";
import type { StockPagePayload, AgentRun, PageState } from "@/types";
import { orchestrateStockPage } from "@/services/orchestrator";

interface UseStockDataReturn {
  state: PageState;
  data: StockPagePayload | null;
  agents: AgentRun[];
  error: string | null;
  refetch: () => void;
}

export function useStockData(ticker: string): UseStockDataReturn {
  const [state, setState] = useState<PageState>("loading");
  const [data, setData] = useState<StockPagePayload | null>(null);
  const [agents, setAgents] = useState<AgentRun[]>([]);
  const [error, setError] = useState<string | null>(null);

  const fetch = useCallback(async () => {
    setState("loading");
    setData(null);
    setError(null);
    setAgents([]);

    try {
      const result = await orchestrateStockPage(ticker, (agentStatus) => {
        setAgents(agentStatus);
      });

      if (result) {
        setData(result);
        setAgents(result.agents);
        setState("success");
      } else {
        setError(`No data found for ${ticker}`);
        setState("error");
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unknown error");
      setState("error");
    }
  }, [ticker]);

  useEffect(() => {
    fetch();
  }, [fetch]);

  return { state, data, agents, error, refetch: fetch };
}
