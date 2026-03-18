import type {
  StockCanonical,
  WhatChanged7d,
  StockChange,
  ChangeType,
  ChangeImpact,
} from "@/types";

/**
 * Detects what changed in the last 7 days from the canonical data object.
 * Replaces the hardcoded mockWhatChanged7d lookup.
 *
 * previousScore: risk score from 7 days ago (from sparkline data for now).
 */
export function detectChanges(
  canonical: StockCanonical,
  previousScore: number | null,
  today: Date
): WhatChanged7d {
  const changes: StockChange[] = [];
  const sevenDaysAgo = new Date(today);
  sevenDaysAgo.setUTCDate(sevenDaysAgo.getUTCDate() - 7);

  // 1. News items within 7 days → news_event or regulatory items
  for (const item of canonical.news) {
    const pubDate = new Date(item.published_at);
    if (pubDate < sevenDaysAgo) continue;

    const type: ChangeType =
      item.title.toLowerCase().includes("regulatory") ||
      item.title.toLowerCase().includes("sec ") ||
      item.title.toLowerCase().includes("ftc") ||
      item.title.toLowerCase().includes("eu ") ||
      item.title.toLowerCase().includes("fine") ||
      item.title.toLowerCase().includes("antitrust")
        ? "regulatory"
        : "news_event";

    const impact: ChangeImpact =
      item.sentiment === "bullish"
        ? "positive"
        : item.sentiment === "bearish"
          ? "negative"
          : "neutral";

    changes.push({
      type,
      description: `${item.title} — ${item.importance}-importance ${item.sentiment}`,
      date: pubDate.toISOString().slice(0, 10),
      impact,
    });
  }

  // 2. Risk score change (if we have a previous score)
  if (previousScore !== null) {
    const delta = canonical.risk_score - previousScore;
    if (Math.abs(delta) > 3) {
      changes.push({
        type: "risk_score",
        description: `Risk score ${delta > 0 ? "+" : ""}${delta} to ${canonical.risk_score} (${previousScore} → ${canonical.risk_score})`,
        date: today.toISOString().slice(0, 10),
        impact: delta > 0 ? "negative" : "positive",
      });
    }
  }

  // 3. Volatility shift if notable
  if (canonical.short_term_vol_shift >= 0.08) {
    changes.push({
      type: "volatility",
      description: `Short-term vol shift at +${(canonical.short_term_vol_shift * 100).toFixed(0)}% — elevated`,
      date: today.toISOString().slice(0, 10),
      impact: "negative",
    });
  }

  // Sort by date descending
  changes.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  // Build summary
  const positiveCount = changes.filter((c) => c.impact === "positive").length;
  const negativeCount = changes.filter((c) => c.impact === "negative").length;
  const scorePart =
    previousScore !== null
      ? ` Risk score ${canonical.risk_score - previousScore > 0 ? "+" : ""}${canonical.risk_score - previousScore} to ${canonical.risk_score}.`
      : "";
  const summary = `${positiveCount} positive, ${negativeCount} negative changes.${scorePart}`;

  return {
    ticker: canonical.ticker,
    changes,
    summary,
  };
}
