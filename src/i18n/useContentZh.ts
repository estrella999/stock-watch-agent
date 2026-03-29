/**
 * Hooks to translate dynamic content when locale is "zh".
 * Wraps stock data objects and returns Chinese versions of prose fields.
 */
import { useLocale } from "./context";
import {
  riskRationaleZh,
  trendExplanationZh,
  researchZh,
  newsTitleZh,
  researchBriefZh,
  mockChangeDescZh,
  mockChangeSummaryZh,
  mockSignalDescZh,
  mockSignalLabelZh,
  protocolTextZh,
  newsRationaleZh,
  newsWhyItMattersZh,
  protocolLabelZh,
  translateWhyTriggeredNow,
  translateNextReview,
  translateTrendExplanation,
  translateWhatChanged as translateWhatChangedText,
  translateWhyItMatters as translateWhyItMattersText,
} from "./contentZh";
import type {
  RiskProfile,
  ResearchSummary,
  ResearchBrief,
  WatchlistItem,
  RiskProtocol,
  WhatChanged7d,
  TimeSensitiveSignal,
  PrioritizedNewsItem,
  StockDerivedFacts,
} from "@/types";

export function useIsZh(): boolean {
  const { locale } = useLocale();
  return locale === "zh";
}

export function useTranslateRisk(ticker: string, risk: RiskProfile): RiskProfile {
  const { locale } = useLocale();
  if (locale !== "zh" || !risk?.risk_level) return risk;
  const k = ticker.toUpperCase();
  return {
    ...risk,
    risk_rationale: riskRationaleZh[k] ?? risk.risk_rationale,
    trend_explanation: trendExplanationZh[k] ?? risk.trend_explanation,
  };
}

export function useTranslateResearch(ticker: string, research: ResearchSummary): ResearchSummary {
  const { locale } = useLocale();
  if (locale !== "zh" || !research?.business_overview) return research;
  const k = ticker.toUpperCase();
  const zh = researchZh[k];
  if (!zh) return research;
  return {
    ...research,
    business_overview: zh.business_overview,
    performance_snapshot: zh.performance_snapshot,
    news_events_summary: zh.news_events_summary,
    confidence_rationale: zh.confidence_rationale,
  };
}

export function useTranslateResearchBrief(ticker: string, brief: ResearchBrief | null): ResearchBrief | null {
  const { locale } = useLocale();
  if (locale !== "zh" || !brief) return brief;
  const k = ticker.toUpperCase();
  const zh = researchBriefZh[k];
  if (!zh) return brief;
  return {
    ...brief,
    thesis: zh.thesis,
    what_changed_summary: zh.what_changed_summary,
    check_summary: zh.check_summary ?? brief.check_summary,
    risks: (brief.risks ?? []).map((r, i) => ({
      ...r,
      statement: zh.risks[i]?.statement ?? r.statement,
      evidence: zh.risks[i]?.evidence ?? r.evidence,
    })),
    catalysts: (brief.catalysts ?? []).map((c, i) => ({
      ...c,
      statement: zh.catalysts[i]?.statement ?? c.statement,
      evidence: zh.catalysts[i]?.evidence ?? c.evidence,
    })),
  };
}

export function useTranslateProtocol(protocol: RiskProtocol): RiskProtocol {
  const { locale } = useLocale();
  if (locale !== "zh" || !protocol?.protocol) return protocol;
  const zh = protocolTextZh[protocol.protocol];
  return {
    ...protocol,
    label: protocolLabelZh[protocol.label] ?? protocol.label,
    trigger_condition: zh?.trigger_condition ?? protocol.trigger_condition,
    suggested_action: zh?.suggested_action ?? protocol.suggested_action,
    why_triggered_now: translateWhyTriggeredNow(protocol.why_triggered_now),
    next_review: translateNextReview(protocol.next_review),
  };
}

export function useTranslateWhatChanged(ticker: string, data: WhatChanged7d): WhatChanged7d {
  const { locale } = useLocale();
  if (locale !== "zh" || !data?.changes) return data;
  const k = ticker.toUpperCase();
  return {
    ...data,
    summary: mockChangeSummaryZh[k] ?? translateSummary(data.summary),
    changes: data.changes.map((c) => ({
      ...c,
      description: mockChangeDescZh[c.description] ?? translateWhatChangedText(c.description),
    })),
  };
}

/** Translate summary like "2 positive, 5 negative changes. Risk score +13 to 78." */
function translateSummary(text: string): string {
  let r = text;
  r = r.replace(/(\d+) positive, (\d+) negative changes\./, "$1 项正面、$2 项负面变化。");
  r = r.replace(/Risk score ([+-]?\d+) to (\d+)\./, "风险评分 $1 至 $2。");
  return r;
}

export function useTranslateSignals(signals: TimeSensitiveSignal[]): TimeSensitiveSignal[] {
  const { locale } = useLocale();
  if (locale !== "zh") return signals;
  return signals.map((s) => ({
    ...s,
    label: mockSignalLabelZh[s.label] ?? translateSignalLabel(s.label),
    description: mockSignalDescZh[s.description] ?? translateSignalDesc(s.description),
    why_now: mockSignalDescZh[s.why_now] ?? translateSignalWhyNow(s.why_now),
  }));
}

function translateSignalLabel(text: string): string {
  let r = text;
  r = r.replace(/^Earnings (.+)$/, "财报 $1");
  r = r.replace(/^Overnight Gap Sensitivity$/, "隔夜缺口敏感度");
  r = r.replace(/^Pre-Close Review$/, "收盘前审查");
  r = r.replace(/^Weekend (.+) Watch$/, "周末$1观察");
  r = r.replace(/Weekend Risk Watch/, "周末风险观察");
  r = r.replace(/Weekend Earnings Watch/, "周末财报观察");
  return r;
}

function translateSignalDesc(text: string): string {
  let r = text;
  // "TSLA has abnormal move flag active with +12% vol shift. Overnight news could amplify gap risk."
  r = r.replace(
    /(\w+) has abnormal move flag active with \+(\d+)% vol shift\. Overnight news could amplify gap risk\./,
    "$1 异常波动标志激活，波动偏移 +$2%。隔夜新闻可能放大缺口风险。"
  );
  // "NVDA Q1 FY2027 earnings report on Thu 2026-03-19."
  r = r.replace(
    /(\w+) (.+) on (.+)\./,
    (match, ticker, event, date) => {
      if (match.includes("abnormal")) return match; // skip if already handled
      return `${ticker} ${event} 于 ${date}。`;
    }
  );
  // "Risk score X, rising trend. Weekend developments cannot be acted on until Monday."
  r = r.replace(
    /Risk score (\d+), (\w+) trend\. Weekend developments cannot be acted on until Monday\./,
    "风险评分 $1，$2趋势。周末期间无法交易应对。"
  );
  r = r.replace(/rising趋势/, "上升趋势");
  r = r.replace(/stable趋势/, "稳定趋势");
  r = r.replace(/falling趋势/, "改善趋势");
  // "Earnings pending. Weekend developments..."
  r = r.replace(
    /(.+) pending\. Weekend developments cannot be acted on until Monday\./,
    "$1 待决。周末期间无法交易应对。"
  );
  // "Consider reviewing X risk exposure before market close given overnight gap sensitivity."
  r = r.replace(
    /Consider reviewing (\w+) risk exposure before market close given (.+)\./,
    "建议在收盘前审查 $1 风险敞口，鉴于$2。"
  );
  r = r.replace(/overnight gap sensitivity/, "隔夜缺口敏感度");
  return r;
}

function translateSignalWhyNow(text: string): string {
  let r = text;
  r = r.replace(/Abnormal move flag active\./g, "异常波动标志激活。");
  r = r.replace(/Risk trend rising\./g, "风险趋势上升。");
  r = r.replace(/Overnight headline risk elevated\./g, "隔夜新闻风险升高。");
  r = r.replace(/High-urgency signal active\. Last opportunity to assess before close\./g, "高紧急度信号激活。收盘前最后评估机会。");
  r = r.replace(/Event approaching\. Review risk exposure before the event window closes\./g, "事件临近。请在事件窗口关闭前审查风险敞口。");
  r = r.replace(/(\d+) trading days until earnings\./g, "距财报还有 $1 个交易日。");
  r = r.replace(/Pending event could produce weekend headlines\./g, "待决事件可能产生周末新闻。");
  r = r.replace(/Elevated score warrants weekend awareness\./g, "升高评分需要周末关注。");
  // "Risk score X, rising trend. ..."
  r = r.replace(/Risk score (\d+), (\w+) trend\./g, (_, score, trend) => {
    const trendZh: Record<string, string> = { rising: "上升", stable: "稳定", falling: "改善" };
    return `风险评分 ${score}，${trendZh[trend] ?? trend}趋势。`;
  });
  return r;
}

export function useTranslateNews<T extends { title: string; rationale?: string; why_it_matters?: string }>(items: T[]): T[] {
  const { locale } = useLocale();
  if (locale !== "zh") return items;
  return items.map((item) => ({
    ...item,
    title: newsTitleZh[item.title] ?? item.title,
    ...(item.rationale != null && {
      rationale: newsRationaleZh[item.rationale] ?? item.rationale,
    }),
    ...(item.why_it_matters != null && {
      why_it_matters: newsWhyItMattersZh[item.why_it_matters] ?? item.why_it_matters,
    }),
  }));
}

export function useTranslateWatchlistItems(items: WatchlistItem[]): WatchlistItem[] {
  const { locale } = useLocale();
  if (locale !== "zh") return items;
  return items.map((item) => ({
    ...item,
    top_news_title: newsTitleZh[item.top_news_title] ?? item.top_news_title,
  }));
}

export function useTranslateDerivedFacts(facts: StockDerivedFacts | undefined): StockDerivedFacts | undefined {
  const { locale } = useLocale();
  if (locale !== "zh" || !facts) return facts;
  return {
    ...facts,
    trend_explanation_derived: translateTrendExplanation(facts.trend_explanation_derived),
    next_review_text: translateNextReview(facts.next_review_text),
    active_signal_deadlines: facts.active_signal_deadlines.map((s) => ({
      ...s,
      label: mockSignalLabelZh[s.label] ?? s.label,
    })),
  };
}
