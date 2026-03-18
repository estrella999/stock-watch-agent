import type { StockQuote, ResearchSummary } from "@/types";
import { mockQuotes, mockResearch } from "@/data/mock";

// Simulates network delay
function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const VALID_TICKERS = Object.keys(mockQuotes);

export function isValidTicker(ticker: string): boolean {
  return VALID_TICKERS.includes(ticker.toUpperCase());
}

export function getAvailableTickers(): string[] {
  return VALID_TICKERS;
}

/** Future: replace with real API call */
export async function fetchStockQuote(
  ticker: string
): Promise<StockQuote | null> {
  await delay(600);
  return mockQuotes[ticker.toUpperCase()] ?? null;
}

/** Future: replace with LLM-generated summary */
export async function fetchResearchSummary(
  ticker: string
): Promise<ResearchSummary | null> {
  await delay(400);
  return mockResearch[ticker.toUpperCase()] ?? null;
}
