import type { NewsItem } from "@/types";
import { mockNews } from "@/data/mock";

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** Future: replace with real news API + LLM classification */
export async function fetchNews(ticker: string): Promise<NewsItem[]> {
  await delay(800);
  return mockNews[ticker.toUpperCase()] ?? [];
}

/** Already deduplicated in mock data; real impl would filter here */
export function deduplicateNews(items: NewsItem[]): NewsItem[] {
  const seen = new Set<string>();
  return items.filter((item) => {
    const key = item.dedup_group ?? item.id;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/** Sort by importance (high > medium > low), then by published_at desc */
export function rankNewsByImportance(items: NewsItem[]): NewsItem[] {
  const order = { high: 0, medium: 1, low: 2 };
  return [...items].sort((a, b) => {
    const imp = order[a.importance] - order[b.importance];
    if (imp !== 0) return imp;
    return new Date(b.published_at).getTime() - new Date(a.published_at).getTime();
  });
}
