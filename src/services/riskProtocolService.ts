import type { PrioritizedNewsItem } from "@/types";
import { mockPrioritizedNews } from "@/data/mock";

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** Fetch prioritized news with tiers and why-it-matters (still mock) */
export async function fetchPrioritizedNews(
  ticker: string
): Promise<PrioritizedNewsItem[]> {
  await delay(100);
  return mockPrioritizedNews[ticker.toUpperCase()] ?? [];
}
