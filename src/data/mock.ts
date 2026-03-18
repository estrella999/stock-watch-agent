import type {
  StockQuote,
  NewsItem,
  RiskProfile,
  ResearchSummary,
  WatchlistItem,
  PortfolioHolding,
  AlertRule,
  TriggeredAlert,
  RiskProtocol,
  WhatChanged7d,
  TimeSensitiveSignal,
  PrioritizedNewsItem,
  InvestorContext,
  UpcomingEvent,
} from "@/types";

// ── Stock Quotes ─────────────────────────────────────────────

export const mockQuotes: Record<string, StockQuote> = {
  AAPL: {
    ticker: "AAPL",
    company_name: "Apple Inc.",
    sector: "Technology",
    theme: "Consumer Electronics",
    current_price: 227.63,
    perf_1d: -0.42,
    perf_5d: 1.15,
    perf_1m: -2.37,
    perf_1y: 18.92,
    updated_at: "2026-03-16T16:00:00Z",
  },
  NVDA: {
    ticker: "NVDA",
    company_name: "NVIDIA Corporation",
    sector: "Technology",
    theme: "AI / Semiconductors",
    current_price: 878.35,
    perf_1d: 2.14,
    perf_5d: 5.67,
    perf_1m: 8.23,
    perf_1y: 95.41,
    updated_at: "2026-03-16T16:00:00Z",
  },
  TSLA: {
    ticker: "TSLA",
    company_name: "Tesla, Inc.",
    sector: "Consumer Discretionary",
    theme: "Electric Vehicles / Energy",
    current_price: 184.22,
    perf_1d: -3.18,
    perf_5d: -6.42,
    perf_1m: -12.55,
    perf_1y: -8.73,
    updated_at: "2026-03-16T16:00:00Z",
  },
  MSFT: {
    ticker: "MSFT",
    company_name: "Microsoft Corporation",
    sector: "Technology",
    theme: "Cloud / Enterprise Software",
    current_price: 415.80,
    perf_1d: 0.31,
    perf_5d: 0.87,
    perf_1m: 1.45,
    perf_1y: 12.36,
    updated_at: "2026-03-16T16:00:00Z",
  },
  META: {
    ticker: "META",
    company_name: "Meta Platforms, Inc.",
    sector: "Communication Services",
    theme: "Social Media / Big Tech",
    current_price: 512.47,
    perf_1d: -1.05,
    perf_5d: -2.33,
    perf_1m: 3.18,
    perf_1y: 42.67,
    updated_at: "2026-03-16T16:00:00Z",
  },
};

// ── News Items ───────────────────────────────────────────────

export const mockNews: Record<string, NewsItem[]> = {
  AAPL: [
    {
      id: "news-aapl-001",
      ticker: "AAPL",
      title: "Apple announces new AI features for iPhone at spring event",
      source: "Reuters",
      url: "#",
      published_at: "2026-03-15T14:30:00Z",
      sentiment: "bullish",
      importance: "high",
      rationale: "Major product announcement with potential to drive upgrade cycle and revenue growth.",
      dedup_group: "aapl-spring-event",
    },
    {
      id: "news-aapl-002",
      ticker: "AAPL",
      title: "Apple Services revenue hits new quarterly record",
      source: "Bloomberg",
      url: "#",
      published_at: "2026-03-14T09:15:00Z",
      sentiment: "bullish",
      importance: "high",
      rationale: "Services segment strength supports margin expansion and recurring revenue narrative.",
    },
    {
      id: "news-aapl-003",
      ticker: "AAPL",
      title: "EU regulators open new inquiry into App Store policies",
      source: "Financial Times",
      url: "#",
      published_at: "2026-03-13T11:00:00Z",
      sentiment: "bearish",
      importance: "medium",
      rationale: "Regulatory pressure could impact App Store economics, though prior fines were absorbed.",
    },
    {
      id: "news-aapl-004",
      ticker: "AAPL",
      title: "Analyst upgrades Apple to overweight citing AI catalyst",
      source: "CNBC",
      url: "#",
      published_at: "2026-03-12T08:00:00Z",
      sentiment: "bullish",
      importance: "medium",
      rationale: "Analyst rating change reflects growing consensus on AI-driven hardware refresh.",
    },
    {
      id: "news-aapl-005",
      ticker: "AAPL",
      title: "Apple supplier reports steady component orders for Q2",
      source: "Nikkei Asia",
      url: "#",
      published_at: "2026-03-11T06:30:00Z",
      sentiment: "neutral",
      importance: "low",
      rationale: "Supply chain data consistent with normal seasonal patterns.",
    },
  ],
  NVDA: [
    {
      id: "news-nvda-001",
      ticker: "NVDA",
      title: "NVIDIA unveils next-gen Blackwell Ultra GPU for AI data centers",
      source: "Reuters",
      url: "#",
      published_at: "2026-03-15T10:00:00Z",
      sentiment: "bullish",
      importance: "high",
      rationale: "New GPU architecture reinforces NVIDIA dominance in AI infrastructure market.",
    },
    {
      id: "news-nvda-002",
      ticker: "NVDA",
      title: "Major cloud providers increase NVIDIA chip orders by 40%",
      source: "Bloomberg",
      url: "#",
      published_at: "2026-03-14T13:00:00Z",
      sentiment: "bullish",
      importance: "high",
      rationale: "Demand visibility strengthened by hyperscaler commitments.",
    },
    {
      id: "news-nvda-003",
      ticker: "NVDA",
      title: "NVIDIA faces antitrust scrutiny in China over AI chip market",
      source: "WSJ",
      url: "#",
      published_at: "2026-03-13T07:45:00Z",
      sentiment: "bearish",
      importance: "medium",
      rationale: "China market risk; however, export restrictions already limit direct exposure.",
    },
    {
      id: "news-nvda-004",
      ticker: "NVDA",
      title: "AI chip demand expected to sustain through 2027, analysts say",
      source: "Barron's",
      url: "#",
      published_at: "2026-03-12T14:20:00Z",
      sentiment: "bullish",
      importance: "medium",
      rationale: "Long-term demand thesis supports current valuation multiples.",
    },
    {
      id: "news-nvda-005",
      ticker: "NVDA",
      title: "NVIDIA partner ecosystem expands with 15 new software integrations",
      source: "TechCrunch",
      url: "#",
      published_at: "2026-03-11T11:00:00Z",
      sentiment: "neutral",
      importance: "low",
      rationale: "Ecosystem development is positive but incremental.",
    },
  ],
  TSLA: [
    {
      id: "news-tsla-001",
      ticker: "TSLA",
      title: "Tesla Q1 deliveries miss estimates as competition intensifies",
      source: "Reuters",
      url: "#",
      published_at: "2026-03-15T18:00:00Z",
      sentiment: "bearish",
      importance: "high",
      rationale: "Delivery miss signals demand weakness and competitive pressure in EV market.",
    },
    {
      id: "news-tsla-002",
      ticker: "TSLA",
      title: "Elon Musk faces new SEC inquiry over social media disclosures",
      source: "WSJ",
      url: "#",
      published_at: "2026-03-14T15:30:00Z",
      sentiment: "bearish",
      importance: "high",
      rationale: "Executive legal risk adds governance uncertainty and headline risk.",
    },
    {
      id: "news-tsla-003",
      ticker: "TSLA",
      title: "Tesla price cuts in China deepen margin concerns",
      source: "Bloomberg",
      url: "#",
      published_at: "2026-03-13T08:00:00Z",
      sentiment: "bearish",
      importance: "medium",
      rationale: "Continued price reductions pressure automotive gross margins.",
    },
    {
      id: "news-tsla-004",
      ticker: "TSLA",
      title: "Tesla Robotaxi permit approved in two additional states",
      source: "CNBC",
      url: "#",
      published_at: "2026-03-12T12:00:00Z",
      sentiment: "bullish",
      importance: "medium",
      rationale: "Regulatory progress on autonomy supports long-term revenue diversification.",
    },
    {
      id: "news-tsla-005",
      ticker: "TSLA",
      title: "Global EV market share data shows Tesla slipping to third in Europe",
      source: "Financial Times",
      url: "#",
      published_at: "2026-03-11T09:15:00Z",
      sentiment: "bearish",
      importance: "medium",
      rationale: "Market share erosion in key geography reinforces competitive risk narrative.",
    },
  ],
  MSFT: [
    {
      id: "news-msft-001",
      ticker: "MSFT",
      title: "Microsoft Azure AI revenue grows 55% year-over-year",
      source: "Bloomberg",
      url: "#",
      published_at: "2026-03-15T09:00:00Z",
      sentiment: "bullish",
      importance: "high",
      rationale: "Cloud AI growth rate exceeds expectations and validates enterprise AI spending trend.",
    },
    {
      id: "news-msft-002",
      ticker: "MSFT",
      title: "Microsoft expands Copilot to all Office 365 tiers",
      source: "The Verge",
      url: "#",
      published_at: "2026-03-14T11:30:00Z",
      sentiment: "bullish",
      importance: "medium",
      rationale: "Broader Copilot distribution could drive incremental ARPU growth across user base.",
    },
    {
      id: "news-msft-003",
      ticker: "MSFT",
      title: "FTC reviews Microsoft's AI partnerships for competition concerns",
      source: "Reuters",
      url: "#",
      published_at: "2026-03-13T14:00:00Z",
      sentiment: "bearish",
      importance: "medium",
      rationale: "Regulatory scrutiny of AI partnerships introduces modest headline risk.",
    },
    {
      id: "news-msft-004",
      ticker: "MSFT",
      title: "Microsoft raises dividend by 10%, announces $30B buyback",
      source: "CNBC",
      url: "#",
      published_at: "2026-03-12T16:00:00Z",
      sentiment: "bullish",
      importance: "medium",
      rationale: "Shareholder return program signals management confidence in cash flow durability.",
    },
    {
      id: "news-msft-005",
      ticker: "MSFT",
      title: "Microsoft Teams surpasses 400M monthly active users",
      source: "TechCrunch",
      url: "#",
      published_at: "2026-03-11T10:00:00Z",
      sentiment: "neutral",
      importance: "low",
      rationale: "Continued user growth is positive but largely priced in.",
    },
  ],
  META: [
    {
      id: "news-meta-001",
      ticker: "META",
      title: "Meta's Reality Labs losses narrow as Quest Pro 2 gains traction",
      source: "Bloomberg",
      url: "#",
      published_at: "2026-03-15T12:00:00Z",
      sentiment: "bullish",
      importance: "high",
      rationale: "Narrowing losses in metaverse segment reduce drag on consolidated earnings.",
    },
    {
      id: "news-meta-002",
      ticker: "META",
      title: "Instagram Reels ad revenue surpasses TikTok in US market",
      source: "WSJ",
      url: "#",
      published_at: "2026-03-14T08:45:00Z",
      sentiment: "bullish",
      importance: "high",
      rationale: "Short-form video monetization validates Meta's competitive positioning against TikTok.",
    },
    {
      id: "news-meta-003",
      ticker: "META",
      title: "EU fines Meta $1.2B over data transfer violations",
      source: "Reuters",
      url: "#",
      published_at: "2026-03-13T15:00:00Z",
      sentiment: "bearish",
      importance: "high",
      rationale: "Largest GDPR fine to date; sets precedent for future enforcement actions.",
    },
    {
      id: "news-meta-004",
      ticker: "META",
      title: "Meta open-sources new LLM model, intensifying AI competition",
      source: "TechCrunch",
      url: "#",
      published_at: "2026-03-12T10:30:00Z",
      sentiment: "neutral",
      importance: "medium",
      rationale: "Open-source strategy builds developer ecosystem but unclear near-term monetization.",
    },
    {
      id: "news-meta-005",
      ticker: "META",
      title: "Threads app reaches 200M daily active users",
      source: "The Verge",
      url: "#",
      published_at: "2026-03-11T13:00:00Z",
      sentiment: "bullish",
      importance: "low",
      rationale: "User milestone is positive but monetization timeline remains uncertain.",
    },
  ],
};

// ── Risk Profiles ────────────────────────────────────────────

export const mockRiskProfiles: Record<string, RiskProfile> = {
  AAPL: {
    ticker: "AAPL",
    volatility_1y: 0.24,
    max_drawdown_1y: -12.8,
    short_term_vol_shift: 0.02,
    negative_news_count_7d: 1,
    high_importance_bearish_news_count_7d: 0,
    abnormal_move_flag: false,
    risk_level: "low",
    risk_score: 25,
    risk_trend_7d: "stable",
    risk_trend_30d: "stable",
    risk_rationale:
      "Low volatility (24%), moderate drawdown (-12.8%), minimal negative news, no abnormal moves detected.",
    trend_explanation:
      "Risk score remained near 25 over both 7-day and 30-day windows. No material change in risk factors.",
  },
  NVDA: {
    ticker: "NVDA",
    volatility_1y: 0.45,
    max_drawdown_1y: -22.4,
    short_term_vol_shift: 0.05,
    negative_news_count_7d: 1,
    high_importance_bearish_news_count_7d: 0,
    abnormal_move_flag: false,
    risk_level: "medium",
    risk_score: 48,
    risk_trend_7d: "stable",
    risk_trend_30d: "falling",
    risk_rationale:
      "Elevated volatility (45%) and notable drawdown (-22.4%), but strong momentum offsets. One negative news item, not high importance.",
    trend_explanation:
      "7-day score flat at 48. 30-day score improved from 55 to 48 (−7 points) as volatility compressed.",
  },
  TSLA: {
    ticker: "TSLA",
    volatility_1y: 0.58,
    max_drawdown_1y: -34.2,
    short_term_vol_shift: 0.12,
    negative_news_count_7d: 4,
    high_importance_bearish_news_count_7d: 2,
    abnormal_move_flag: true,
    risk_level: "high",
    risk_score: 78,
    risk_trend_7d: "rising",
    risk_trend_30d: "rising",
    risk_rationale:
      "High 1Y volatility (58%), significant drawdown (-34.2%), elevated short-term vol shift (+12%), 4 negative news items including 2 high-importance bearish, abnormal move detected.",
    trend_explanation:
      "Risk score increased from 65 to 78 over 7 days driven by rising volatility and negative news accumulation. 30-day trend also rising from 58.",
  },
  MSFT: {
    ticker: "MSFT",
    volatility_1y: 0.21,
    max_drawdown_1y: -9.3,
    short_term_vol_shift: 0.01,
    negative_news_count_7d: 1,
    high_importance_bearish_news_count_7d: 0,
    abnormal_move_flag: false,
    risk_level: "low",
    risk_score: 18,
    risk_trend_7d: "stable",
    risk_trend_30d: "falling",
    risk_rationale:
      "Low volatility (21%), shallow drawdown (-9.3%), negligible vol shift, one minor negative news item. Stable blue-chip risk profile.",
    trend_explanation:
      "7-day score steady at 18. 30-day score improved from 24 to 18 (−6 points) as conditions stabilized.",
  },
  META: {
    ticker: "META",
    volatility_1y: 0.38,
    max_drawdown_1y: -18.7,
    short_term_vol_shift: 0.06,
    negative_news_count_7d: 1,
    high_importance_bearish_news_count_7d: 1,
    abnormal_move_flag: false,
    risk_level: "medium",
    risk_score: 52,
    risk_trend_7d: "rising",
    risk_trend_30d: "stable",
    risk_rationale:
      "Moderate volatility (38%), notable drawdown (-18.7%), one high-importance bearish news item (EU fine). No abnormal price moves.",
    trend_explanation:
      "7-day risk score rose from 44 to 52 driven by the EU regulatory fine. 30-day score stable around 50 as prior positives offset.",
  },
};

// ── Research Summaries ───────────────────────────────────────

export const mockResearch: Record<string, ResearchSummary> = {
  AAPL: {
    ticker: "AAPL",
    business_overview:
      "Apple designs, manufactures, and markets consumer electronics, software, and services. Revenue is driven by iPhone, Services (App Store, iCloud, Apple Music), Mac, iPad, and Wearables. The company has over 2 billion active devices globally.",
    performance_snapshot:
      "AAPL is down 0.42% today, up 1.15% over 5 days, down 2.37% over 1 month, and up 18.92% over 1 year. Current price is $227.63. Short-term weakness amid broader market rotation, but 1-year performance remains solid.",
    news_events_summary:
      "Key recent developments include a spring event announcing new AI features for iPhone (bullish, high importance), record Services revenue (bullish), and an EU App Store inquiry (bearish, medium importance). Overall news sentiment is net positive.",
    risk_signals_summary:
      "Risk level is LOW with a score of 25. Volatility is contained at 24%, max drawdown is modest at -12.8%, and there are no abnormal moves. Risk trend is stable across both 7-day and 30-day windows.",
    confidence: "high",
    confidence_rationale:
      "All data sources available. 5 news items with clear sentiment classification. Price and volatility data complete. No conflicting signals.",
  },
  NVDA: {
    ticker: "NVDA",
    business_overview:
      "NVIDIA designs GPUs and system-on-chip units for gaming, data center, professional visualization, and automotive markets. The company dominates the AI accelerator market with its CUDA ecosystem and GPU architectures.",
    performance_snapshot:
      "NVDA is up 2.14% today, 5.67% over 5 days, 8.23% over 1 month, and 95.41% over 1 year at $878.35. Strong momentum driven by AI infrastructure spending cycle.",
    news_events_summary:
      "Major developments include the Blackwell Ultra GPU unveiling and 40% increases in cloud provider orders (both bullish, high importance). China antitrust scrutiny (bearish, medium) is a watchpoint but limited direct impact given export restrictions.",
    risk_signals_summary:
      "Risk level is MEDIUM with a score of 48. Elevated volatility at 45% and -22.4% max drawdown are offset by strong momentum. 7-day trend stable; 30-day trend improving.",
    confidence: "medium",
    confidence_rationale:
      "Historical market data is complete. Post-earnings filings and updated guidance are not yet available. Event-outcome coverage is incomplete before earnings — data confidence capped at medium until new disclosures are published.",
  },
  TSLA: {
    ticker: "TSLA",
    business_overview:
      "Tesla designs, manufactures, and sells electric vehicles, energy storage systems, and solar products. Revenue is dominated by automotive sales, with growing contributions from energy generation and storage.",
    performance_snapshot:
      "TSLA is down 3.18% today, -6.42% over 5 days, -12.55% over 1 month, and -8.73% over 1 year at $184.22. Significant underperformance driven by delivery misses and competitive pressures.",
    news_events_summary:
      "Negative news flow dominates: Q1 delivery miss (bearish, high), new SEC inquiry into Musk (bearish, high), China price cuts (bearish, medium), and European market share loss (bearish, medium). Robotaxi permit progress is the lone positive catalyst.",
    risk_signals_summary:
      "Risk level is HIGH with a score of 78. Volatility is elevated at 58%, max drawdown is severe at -34.2%, short-term vol shift is +12%, and there are 4 negative news items with 2 high-importance bearish. Abnormal move flag is triggered. Risk trend is rising on both 7-day and 30-day windows.",
    confidence: "high",
    confidence_rationale:
      "All data sources available. High volume of news items (4 negative, 1 positive) provides strong signal. Risk metrics are unambiguous. SEC inquiry is confirmed, not speculative.",
  },
  MSFT: {
    ticker: "MSFT",
    business_overview:
      "Microsoft develops software, cloud services, and devices. Key segments include Intelligent Cloud (Azure), Productivity (Office 365, LinkedIn), and Personal Computing (Windows, Surface, Gaming). Azure is the primary growth driver.",
    performance_snapshot:
      "MSFT is up 0.31% today, 0.87% over 5 days, 1.45% over 1 month, and 12.36% over 1 year at $415.80. Steady, low-volatility appreciation consistent with large-cap quality profile.",
    news_events_summary:
      "Positive developments include Azure AI revenue growing 55% YoY (bullish, high), Copilot expansion (bullish, medium), and shareholder returns increase (bullish, medium). FTC AI partnership review (bearish, medium) is a minor headwind.",
    risk_signals_summary:
      "Risk level is LOW with a score of 18. Volatility is the lowest in the coverage set at 21%, max drawdown is shallow at -9.3%, and risk trends are stable to improving. Lowest risk profile among tracked stocks.",
    confidence: "high",
    confidence_rationale:
      "All data sources available. Stable blue-chip profile with consistent signals. FTC review is the only uncertainty — low probability of material impact.",
  },
  META: {
    ticker: "META",
    business_overview:
      "Meta Platforms operates social networking services including Facebook, Instagram, WhatsApp, and Messenger. Revenue is predominantly advertising-driven. Reality Labs pursues metaverse/AR/VR opportunities.",
    performance_snapshot:
      "META is down 1.05% today, -2.33% over 5 days, up 3.18% over 1 month, and up 42.67% over 1 year at $512.47. Short-term pullback within a strong 1-year uptrend.",
    news_events_summary:
      "Mixed signals: Reality Labs losses narrowing (bullish, high) and Reels ad revenue surpassing TikTok in US (bullish, high) are offset by a record $1.2B EU GDPR fine (bearish, high). Open-source LLM release is strategically neutral near-term.",
    risk_signals_summary:
      "Risk level is MEDIUM with a score of 52. Moderate volatility at 38% and -18.7% drawdown. The EU fine drove 7-day risk trend to rising, but 30-day trend remains stable. One high-importance bearish event.",
    confidence: "medium",
    confidence_rationale:
      "EU fine amount confirmed ($1.2B), but appeal filings and EU member state regulatory responses have not yet been published. Data coverage capped at medium until official follow-up documents are available.",
  },
};

// ── Watchlist Items ──────────────────────────────────────────

export const mockWatchlistItems: WatchlistItem[] = [
  {
    ticker: "AAPL",
    company_name: "Apple Inc.",
    sector: "Technology",
    current_price: 227.63,
    perf_1d: -0.42,
    perf_5d: 1.15,
    risk_level: "low",
    risk_trend: "stable",
    top_news_title: "Apple announces new AI features for iPhone at spring event",
    top_news_sentiment: "bullish",
    top_news_event_tier: "top",
    last_updated: "2026-03-16T16:00:00Z",
  },
  {
    ticker: "NVDA",
    company_name: "NVIDIA Corporation",
    sector: "Technology",
    current_price: 878.35,
    perf_1d: 2.14,
    perf_5d: 5.67,
    risk_level: "medium",
    risk_trend: "stable",
    top_news_title: "NVIDIA unveils next-gen Blackwell Ultra GPU for AI data centers",
    top_news_sentiment: "bullish",
    top_news_event_tier: "top",
    last_updated: "2026-03-16T16:00:00Z",
  },
  {
    ticker: "TSLA",
    company_name: "Tesla, Inc.",
    sector: "Consumer Discretionary",
    current_price: 184.22,
    perf_1d: -3.18,
    perf_5d: -6.42,
    risk_level: "high",
    risk_trend: "rising",
    top_news_title: "Tesla Q1 deliveries miss estimates as competition intensifies",
    top_news_sentiment: "bearish",
    top_news_event_tier: "top",
    last_updated: "2026-03-16T16:00:00Z",
  },
  {
    ticker: "MSFT",
    company_name: "Microsoft Corporation",
    sector: "Technology",
    current_price: 415.80,
    perf_1d: 0.31,
    perf_5d: 0.87,
    risk_level: "low",
    risk_trend: "stable",
    top_news_title: "Microsoft Azure AI revenue grows 55% year-over-year",
    top_news_sentiment: "bullish",
    top_news_event_tier: "top",
    last_updated: "2026-03-16T16:00:00Z",
  },
  {
    ticker: "META",
    company_name: "Meta Platforms, Inc.",
    sector: "Communication Services",
    current_price: 512.47,
    perf_1d: -1.05,
    perf_5d: -2.33,
    risk_level: "medium",
    risk_trend: "rising",
    top_news_title: "EU fines Meta $1.2B over data transfer violations",
    top_news_sentiment: "bearish",
    top_news_event_tier: "top",
    last_updated: "2026-03-16T16:00:00Z",
  },
];

// ── Portfolio ────────────────────────────────────────────────

export const mockPortfolioHoldings: PortfolioHolding[] = [
  { ticker: "AAPL", weight: 0.25 },
  { ticker: "NVDA", weight: 0.20 },
  { ticker: "TSLA", weight: 0.15 },
  { ticker: "MSFT", weight: 0.25 },
  { ticker: "META", weight: 0.15 },
];

// ── Alert Rules ──────────────────────────────────────────────

export const mockAlertRules: AlertRule[] = [
  {
    id: "alert-001",
    scope: "stock",
    target: "TSLA",
    rule_type: "risk_high",
    active: true,
    last_triggered_at: "2026-03-15T10:00:00Z",
  },
  {
    id: "alert-002",
    scope: "stock",
    target: "TSLA",
    rule_type: "daily_drop",
    threshold_value: 3,
    active: true,
    last_triggered_at: "2026-03-16T16:05:00Z",
  },
  {
    id: "alert-003",
    scope: "stock",
    target: "META",
    rule_type: "high_importance_bearish_news",
    active: true,
    last_triggered_at: "2026-03-13T15:30:00Z",
  },
  {
    id: "alert-004",
    scope: "portfolio",
    target: "portfolio",
    rule_type: "risk_rising",
    active: true,
    last_triggered_at: undefined,
  },
  {
    id: "alert-005",
    scope: "stock",
    target: "NVDA",
    rule_type: "bearish_news_count",
    threshold_value: 2,
    active: false,
    last_triggered_at: undefined,
  },
];

// ── Triggered Alerts History ─────────────────────────────────

export const mockTriggeredAlerts: TriggeredAlert[] = [
  {
    id: "triggered-001",
    rule_id: "alert-002",
    target: "TSLA",
    rule_type: "daily_drop",
    message: "TSLA dropped 3.18% today, exceeding your 3% threshold.",
    triggered_at: "2026-03-16T16:05:00Z",
  },
  {
    id: "triggered-002",
    rule_id: "alert-001",
    target: "TSLA",
    rule_type: "risk_high",
    message: "TSLA risk level changed to HIGH (score: 78).",
    triggered_at: "2026-03-15T10:00:00Z",
  },
  {
    id: "triggered-003",
    rule_id: "alert-003",
    target: "META",
    rule_type: "high_importance_bearish_news",
    message: "META: High-importance bearish news detected — EU fines Meta $1.2B over data transfer violations.",
    triggered_at: "2026-03-13T15:30:00Z",
  },
];

// ── Sparkline mock data (7 data points for mini charts) ──────

export const mockSparklines: Record<string, number[]> = {
  AAPL: [24, 25, 24, 25, 25, 26, 25],
  NVDA: [55, 53, 51, 50, 49, 48, 48],
  TSLA: [58, 62, 65, 68, 72, 75, 78],
  MSFT: [24, 22, 21, 20, 19, 18, 18],
  META: [48, 47, 46, 48, 50, 51, 52],
};

// ── Upcoming Events (structured) ─────────────────────────────

export const mockUpcomingEvents: Record<string, UpcomingEvent[]> = {
  AAPL: [{ type: "product", date: "2026-03-24", label: "Spring product event" }],
  NVDA: [{ type: "earnings", date: "2026-03-19", label: "Q1 FY2027 earnings" }],
  TSLA: [],
  MSFT: [{ type: "regulatory", date: "2026-03-23", label: "FTC AI partnership review" }],
  META: [{ type: "regulatory", date: "2026-03-18", label: "EU member state response deadline" }],
};

// ── Risk Protocols (legacy mock — replaced by assignProtocol in Phase 1) ──

export const mockRiskProtocols: Record<string, RiskProtocol> = {
  AAPL: {
    ticker: "AAPL",
    protocol: "normal",
    label: "Normal Monitoring",
    trigger_condition:
      "Risk score < 40, risk trend stable, no abnormal moves, no high-importance bearish events",
    why_triggered_now:
      "Triggered by low score (25), stable trends, and no abnormal signals.",
    suggested_action:
      "Continue standard monitoring cadence. No position review required at this time.",
    next_review: "Next scheduled review: Monday 2026-03-23 market open",
  },
  NVDA: {
    ticker: "NVDA",
    protocol: "event_driven",
    label: "Event-Driven Watch",
    trigger_condition:
      "Upcoming earnings within 7 days OR high-importance event with potential to shift risk profile",
    why_triggered_now:
      "Upcoming binary event (earnings Thu 2026-03-19) within the event-watch threshold. Score could shift ±15-20 points on outcome.",
    suggested_action:
      "Review position sizing relative to event exposure. 7D risk trend is stable — no action required on underlying risk, but event proximity warrants a pre-earnings check.",
    next_review: "Before earnings: Thu 2026-03-19 pre-market",
  },
  TSLA: {
    ticker: "TSLA",
    protocol: "elevated",
    label: "Elevated Risk Monitoring",
    trigger_condition:
      "Risk score ≥ 70 OR risk trend rising on 7D AND 30D OR abnormal move flag active",
    why_triggered_now:
      "Triggered by high score (78), rising trend on 7D and 30D windows, and abnormal move flag.",
    suggested_action:
      "Elevated review frequency recommended. Review position exposure relative to portfolio. Check if current allocation aligns with risk tolerance given score trajectory.",
    next_review: "Next review: Daily until risk trend stabilizes",
  },
  MSFT: {
    ticker: "MSFT",
    protocol: "weekend_gap",
    label: "Weekend Gap Caution",
    trigger_condition:
      "Friday close with pending regulatory or macro event that could cause Monday gap",
    why_triggered_now:
      "Triggered by pending FTC regulatory review with weekend gap exposure.",
    suggested_action:
      "Note pending FTC review status. No immediate action needed given low risk score, but be aware of potential Monday morning gap if FTC announces findings over the weekend.",
    next_review: "Monday 2026-03-23 pre-market check",
  },
  META: {
    ticker: "META",
    protocol: "elevated",
    label: "Elevated Risk Monitoring",
    trigger_condition:
      "Risk score ≥ 70 OR risk trend rising on 7D OR high-importance bearish event count ≥ 1",
    why_triggered_now:
      "Triggered by rising 7D trend (+8 pts), high-importance EU fine, and score crossing into medium-high range.",
    suggested_action:
      "Monitor EU fine impact on cash flow and potential appeal timeline. Review whether 7D risk trend continues rising or stabilizes after fine is priced in.",
    next_review: "Next review: Wed 2026-03-18 pre-market",
  },
};

// ── What Changed in Last 7 Days ─────────────────────────────

export const mockWhatChanged7d: Record<string, WhatChanged7d> = {
  AAPL: {
    ticker: "AAPL",
    changes: [
      {
        type: "news_event",
        description:
          "Spring event announced new AI features for iPhone — high-importance bullish event",
        date: "2026-03-15",
        impact: "positive",
      },
      {
        type: "news_event",
        description:
          "Services revenue hit new quarterly record — high-importance bullish signal",
        date: "2026-03-14",
        impact: "positive",
      },
      {
        type: "regulatory",
        description:
          "EU opened new App Store inquiry — medium-importance bearish, manageable based on precedent",
        date: "2026-03-13",
        impact: "negative",
      },
      {
        type: "analyst",
        description:
          "Analyst upgrade to Overweight citing AI catalyst",
        date: "2026-03-12",
        impact: "positive",
      },
    ],
    summary:
      "Net positive week. 2 high-importance bullish events offset by 1 medium bearish regulatory item. Risk score unchanged at 25. No material shift in risk posture.",
  },
  NVDA: {
    ticker: "NVDA",
    changes: [
      {
        type: "news_event",
        description:
          "Blackwell Ultra GPU unveiled — high-importance bullish, reinforces AI infrastructure dominance",
        date: "2026-03-15",
        impact: "positive",
      },
      {
        type: "news_event",
        description:
          "Cloud provider chip orders up 40% — high-importance bullish demand signal",
        date: "2026-03-14",
        impact: "positive",
      },
      {
        type: "regulatory",
        description:
          "China antitrust scrutiny on AI chip market — medium-importance bearish, limited direct exposure",
        date: "2026-03-13",
        impact: "negative",
      },
      {
        type: "risk_score",
        description:
          "Risk score stabilized at 48 (unchanged 7D). 30D trend improved from 55 to 48 (-7 points)",
        date: "2026-03-16",
        impact: "positive",
      },
    ],
    summary:
      "Positive product and demand catalysts; 30D risk trend improving from 55 to 48.",
  },
  TSLA: {
    ticker: "TSLA",
    changes: [
      {
        type: "news_event",
        description:
          "Q1 deliveries missed estimates — high-importance bearish, signaling demand weakness",
        date: "2026-03-15",
        impact: "negative",
      },
      {
        type: "news_event",
        description:
          "New SEC inquiry into Musk social media disclosures — high-importance bearish, governance risk",
        date: "2026-03-14",
        impact: "negative",
      },
      {
        type: "price_move",
        description:
          "5D price decline of -6.42%, 1D drop of -3.18% — abnormal move flag triggered",
        date: "2026-03-16",
        impact: "negative",
      },
      {
        type: "volatility",
        description:
          "Short-term vol shift increased to +12%, up from +7% one week ago",
        date: "2026-03-16",
        impact: "negative",
      },
      {
        type: "risk_score",
        description:
          "Risk score rose from 65 to 78 (+13 points in 7 days). Crossed into High risk territory",
        date: "2026-03-16",
        impact: "negative",
      },
    ],
    summary:
      "Risk score +13 to 78. 4 negative events, abnormal move flag active, vol shift doubled.",
  },
  MSFT: {
    ticker: "MSFT",
    changes: [
      {
        type: "news_event",
        description:
          "Azure AI revenue grew 55% YoY — high-importance bullish, validates cloud AI thesis",
        date: "2026-03-15",
        impact: "positive",
      },
      {
        type: "news_event",
        description:
          "Dividend raised 10%, $30B buyback announced — medium-importance bullish capital return",
        date: "2026-03-12",
        impact: "positive",
      },
      {
        type: "regulatory",
        description:
          "FTC reviewing AI partnerships — medium-importance bearish, modest headline risk",
        date: "2026-03-13",
        impact: "negative",
      },
      {
        type: "risk_score",
        description:
          "Risk score stable at 18. 30D trend improved from 24 to 18 (-6 points)",
        date: "2026-03-16",
        impact: "positive",
      },
    ],
    summary:
      "Quiet week. 30D risk trend improved from 24 to 18. Pending FTC review is the only watchpoint.",
  },
  META: {
    ticker: "META",
    changes: [
      {
        type: "regulatory",
        description:
          "EU GDPR fine of $1.2B — high-importance bearish, largest fine to date, sets enforcement precedent",
        date: "2026-03-13",
        impact: "negative",
      },
      {
        type: "news_event",
        description:
          "Reality Labs losses narrowing with Quest Pro 2 traction — high-importance bullish",
        date: "2026-03-15",
        impact: "positive",
      },
      {
        type: "news_event",
        description:
          "Instagram Reels ad revenue surpassed TikTok in US — high-importance bullish competitive signal",
        date: "2026-03-14",
        impact: "positive",
      },
      {
        type: "risk_score",
        description:
          "Risk score rose from 44 to 52 (+8 points in 7 days) driven by EU fine. Crossed above 50 threshold.",
        date: "2026-03-16",
        impact: "negative",
      },
    ],
    summary:
      "Risk score +8 to 52. EU fine offset by strong product signals (Reality Labs, Reels).",
  },
};

// ── Time-Sensitive Signals ──────────────────────────────────

export const mockTimeSensitiveSignals: Record<string, TimeSensitiveSignal[]> = {
  AAPL: [
    {
      ticker: "AAPL",
      signal_type: "before_weekend",
      label: "Weekend Holding Review",
      description:
        "No pending high-risk events over the weekend. Normal weekend exposure.",
      urgency: "low",
      deadline: "2026-03-20T20:00:00Z",
      why_now:
        "Risk score 25, stable trend, 0 pending regulatory or event catalysts. Low weekend gap probability.",
    },
  ],
  NVDA: [
    {
      ticker: "NVDA",
      signal_type: "before_earnings",
      label: "Earnings Thu Mar 19",
      description:
        "NVDA Q1 FY2027 earnings report on Thu 2026-03-19. Historical post-earnings move: ±8-12%. Current implied move from options: ±10.2%.",
      urgency: "high",
      deadline: "2026-03-19T20:00:00Z",
      why_now:
        "2 trading days until earnings. Options implied move ±10.2%. Review sizing before the event window closes.",
    },
    {
      ticker: "NVDA",
      signal_type: "before_close",
      label: "Pre-Close Review",
      description:
        "Consider reviewing NVDA position before today's close given proximity to earnings (Thu 2026-03-19).",
      urgency: "medium",
      deadline: "2026-03-17T19:45:00Z",
      why_now:
        "Last trading session before earnings proximity tightens. Gamma exposure increases as event window narrows.",
    },
  ],
  TSLA: [
    {
      ticker: "TSLA",
      signal_type: "overnight_gap",
      label: "Overnight Gap Sensitivity",
      description:
        "TSLA has abnormal move flag active with +12% vol shift. Overnight news flow could amplify gap risk at open.",
      urgency: "high",
      deadline: "2026-03-18T13:30:00Z",
      why_now:
        "Abnormal move flag active. 5D decline of -6.42%. SEC inquiry news still developing. Overnight headline risk elevated.",
    },
    {
      ticker: "TSLA",
      signal_type: "before_weekend",
      label: "Weekend Exposure Warning",
      description:
        "TSLA entering weekend with risk score 78 (High), active SEC inquiry, and abnormal move flag. Weekend developments cannot be acted on until Monday.",
      urgency: "high",
      deadline: "2026-03-20T20:00:00Z",
      why_now:
        "Risk score 78, 4 negative news items, SEC inquiry pending. Weekend gap risk significantly elevated vs. normal conditions.",
    },
    {
      ticker: "TSLA",
      signal_type: "before_close",
      label: "Pre-Close Position Check",
      description:
        "Review TSLA exposure before close. Current 1D drop: -3.18%. Abnormal move flag triggered.",
      urgency: "high",
      deadline: "2026-03-17T19:45:00Z",
      why_now:
        "Intraday drop -3.18% on top of -6.42% 5D decline. Vol shift +12%. Review if current portfolio allocation matches risk tolerance.",
    },
  ],
  MSFT: [
    {
      ticker: "MSFT",
      signal_type: "before_weekend",
      label: "Weekend Regulatory Watch",
      description:
        "FTC AI partnership review pending. Regulatory announcements sometimes land on weekends. Low probability but worth noting.",
      urgency: "low",
      deadline: "2026-03-20T20:00:00Z",
      why_now:
        "FTC review published 2026-03-13, no resolution yet. Risk score low (18) so impact likely contained, but monitor Monday open.",
    },
  ],
  META: [
    {
      ticker: "META",
      signal_type: "overnight_gap",
      label: "Overnight Regulatory Sensitivity",
      description:
        "EU fine fallout still developing. Additional EU member state reactions or appeal announcements could come outside US trading hours.",
      urgency: "medium",
      deadline: "2026-03-18T13:30:00Z",
      why_now:
        "EU fine announced 2026-03-13. 7D risk trend rising (+8 points). Follow-on regulatory actions from individual EU states are a possibility.",
    },
    {
      ticker: "META",
      signal_type: "before_weekend",
      label: "Weekend Regulatory Exposure",
      description:
        "META carries regulatory event exposure into the weekend. EU enforcement developments may emerge before Monday open.",
      urgency: "medium",
      deadline: "2026-03-20T20:00:00Z",
      why_now:
        "1 high-importance bearish event (EU fine) with unresolved appeal status. Risk score at 52 and trending up.",
    },
  ],
};

// ── Prioritized News ────────────────────────────────────────

export const mockPrioritizedNews: Record<string, PrioritizedNewsItem[]> = {
  AAPL: [
    {
      ...mockNews.AAPL[0],
      event_tier: "top",
      why_it_matters:
        "Spring event is Apple's primary product catalyst for H1. New AI features could drive an upgrade supercycle, directly impacting revenue estimates for Q3/Q4 2026.",
    },
    {
      ...mockNews.AAPL[1],
      event_tier: "secondary",
      why_it_matters:
        "Record Services revenue supports the margin expansion thesis. Services is now 25%+ of total revenue with 70%+ gross margins.",
    },
    {
      ...mockNews.AAPL[2],
      event_tier: "secondary",
      why_it_matters:
        "EU App Store scrutiny is a recurring risk. Prior fines ($1.8B total) were absorbed without material impact. Watch for structural remedy vs. monetary fine outcome.",
    },
    {
      ...mockNews.AAPL[3],
      event_tier: "background",
      why_it_matters:
        "Analyst upgrade reflects consensus shift, not new information. Already reflected in recent price action.",
    },
    {
      ...mockNews.AAPL[4],
      event_tier: "background",
      why_it_matters:
        "Supply chain data confirms normal seasonal production. No surprise signal in either direction.",
    },
  ],
  NVDA: [
    {
      ...mockNews.NVDA[0],
      event_tier: "top",
      why_it_matters:
        "Blackwell Ultra is the next architecture cycle. It determines NVDA's competitive moat for the next 12-18 months in the $100B+ AI accelerator market.",
    },
    {
      ...mockNews.NVDA[1],
      event_tier: "secondary",
      why_it_matters:
        "40% order increase from cloud providers validates demand durability. This data point de-risks the 'AI spending cliff' bear thesis.",
    },
    {
      ...mockNews.NVDA[2],
      event_tier: "secondary",
      why_it_matters:
        "China antitrust is a medium-term headwind. Export restrictions already limit China revenue to ~10% of total. Manageable but creates headline volatility.",
    },
    {
      ...mockNews.NVDA[3],
      event_tier: "background",
      why_it_matters:
        "Long-term demand forecast is consensus view. Confirms narrative but provides no new edge.",
    },
    {
      ...mockNews.NVDA[4],
      event_tier: "background",
      why_it_matters:
        "Ecosystem expansion is incrementally positive for lock-in effects. Not a near-term price driver.",
    },
  ],
  TSLA: [
    {
      ...mockNews.TSLA[0],
      event_tier: "top",
      why_it_matters:
        "Delivery miss is the highest-signal data point for TSLA. It directly impacts revenue, margin, and the demand narrative. Miss occurred amid rising competition from BYD, Hyundai, and VW in key markets.",
    },
    {
      ...mockNews.TSLA[1],
      event_tier: "top",
      why_it_matters:
        "SEC inquiry adds governance risk premium. Musk-related legal actions historically cause 5-10% drawdowns. This is the 3rd SEC action in 18 months.",
    },
    {
      ...mockNews.TSLA[2],
      event_tier: "secondary",
      why_it_matters:
        "China price cuts confirm margin pressure. Automotive gross margin has contracted from 25% to 17% over 4 quarters. Each round of cuts reduces earnings estimates.",
    },
    {
      ...mockNews.TSLA[3],
      event_tier: "secondary",
      why_it_matters:
        "Robotaxi permits are the key long-term value driver. Progress is genuine but revenue contribution is 2+ years out. Does not offset near-term delivery weakness.",
    },
    {
      ...mockNews.TSLA[4],
      event_tier: "secondary",
      why_it_matters:
        "European market share loss to third position confirms competitive pressure is global, not just China. Reinforces the delivery miss narrative.",
    },
  ],
  MSFT: [
    {
      ...mockNews.MSFT[0],
      event_tier: "top",
      why_it_matters:
        "Azure AI growth at 55% YoY is the most important single metric for MSFT valuation. It validates that enterprise AI spending is real and MSFT is capturing share vs. AWS and GCP.",
    },
    {
      ...mockNews.MSFT[1],
      event_tier: "secondary",
      why_it_matters:
        "Copilot expansion to all Office 365 tiers broadens the addressable base from enterprise to SMB. Incremental ARPU uplift of $10-30/user/month is material at 400M+ user scale.",
    },
    {
      ...mockNews.MSFT[2],
      event_tier: "secondary",
      why_it_matters:
        "FTC review creates a small overhang. Historical precedent: FTC reviews of MSFT partnerships have not resulted in structural remedies. Monitor but low probability of material impact.",
    },
    {
      ...mockNews.MSFT[3],
      event_tier: "background",
      why_it_matters:
        "Dividend and buyback increase is a confirmation of management confidence but is expected given MSFT's cash generation. Already priced in.",
    },
    {
      ...mockNews.MSFT[4],
      event_tier: "background",
      why_it_matters:
        "Teams user growth is a lagging indicator. The 400M MAU milestone is positive for ecosystem lock-in but doesn't drive incremental revenue surprise.",
    },
  ],
  META: [
    {
      ...mockNews.META[2],
      event_tier: "top",
      why_it_matters:
        "Largest GDPR fine in history at $1.2B. Sets enforcement precedent that could affect META's data-driven ad targeting model across the EU. Potential for cascading fines from individual member states.",
    },
    {
      ...mockNews.META[0],
      event_tier: "secondary",
      why_it_matters:
        "Reality Labs loss narrowing is a positive inflection point. Losses peaked at $4.6B/quarter and are now trending down. Reduces the drag on consolidated EPS by ~$0.50/share annually if trend continues.",
    },
    {
      ...mockNews.META[1],
      event_tier: "secondary",
      why_it_matters:
        "Reels surpassing TikTok in US ad revenue validates META's short-form video pivot. This is the key competitive battleground for attention and ad dollars in 2026.",
    },
    {
      ...mockNews.META[3],
      event_tier: "background",
      why_it_matters:
        "Open-source LLM strategy builds developer goodwill and ecosystem, but monetization path is unclear. Strategic value, not a near-term P&L driver.",
    },
    {
      ...mockNews.META[4],
      event_tier: "background",
      why_it_matters:
        "Threads DAU milestone shows platform viability but monetization is nascent. Twitter/X competitive positioning is the narrative, not revenue contribution.",
    },
  ],
};

// ── Default Investor Context ────────────────────────────────

export const defaultInvestorContext: InvestorContext = {
  risk_sensitivity: "conservative",
  focus_sectors: ["Technology"],
  muted_tickers: [],
  review_playbook: "event_driven",
  // Investment Plan defaults (seeded for demo)
  investment_horizon: "medium",
  target_allocations: {
    "Technology": 30,
    "Consumer Discretionary": 15,
    "Communication Services": 10,
    "Healthcare": 10,
    "Financials": 10,
    "Energy": 10,
    "Industrials": 10,
  },
  max_single_stock_weight: 15,
  max_sector_weight: 40,
  cash_minimum: 5,
  restricted_sectors: [],
  excluded_tickers: [],
  playbook_style: "event_driven",
};
