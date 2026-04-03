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
    market_cap: 3450,
    pe_ratio: 32.5,
    eps: 7.00,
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
    market_cap: 2180,
    pe_ratio: 65.2,
    eps: 13.48,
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
    market_cap: 580,
    pe_ratio: 48.3,
    eps: 3.81,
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
    market_cap: 3100,
    pe_ratio: 35.8,
    eps: 11.62,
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
    market_cap: 1280,
    pe_ratio: 26.4,
    eps: 19.42,
  },
  GOOG: {
    ticker: "GOOG",
    company_name: "Alphabet Inc.",
    sector: "Technology",
    theme: "Search / Cloud / AI",
    current_price: 178.50,
    perf_1d: 0.85,
    perf_5d: 2.1,
    perf_1m: 4.5,
    perf_1y: 28.3,
    updated_at: "2026-03-16T16:00:00Z",
    market_cap: 2200,
    pe_ratio: 24.1,
    eps: 7.41,
  },
  AMD: {
    ticker: "AMD",
    company_name: "Advanced Micro Devices",
    sector: "Technology",
    theme: "Semiconductors",
    current_price: 162.80,
    perf_1d: 1.45,
    perf_5d: 3.8,
    perf_1m: -5.2,
    perf_1y: 15.6,
    updated_at: "2026-03-16T16:00:00Z",
    market_cap: 265,
    pe_ratio: 42.8,
    eps: 3.80,
  },
  SMCI: {
    ticker: "SMCI",
    company_name: "Super Micro Computer",
    sector: "Technology",
    theme: "AI Infrastructure",
    current_price: 42.15,
    perf_1d: -4.2,
    perf_5d: -8.5,
    perf_1m: -22.3,
    perf_1y: -55.8,
    updated_at: "2026-03-16T16:00:00Z",
    market_cap: 14,
    pe_ratio: 12.5,
    eps: 3.37,
  },
  VOO: {
    ticker: "VOO",
    company_name: "Vanguard S&P 500 ETF",
    sector: "Index Fund",
    theme: "S&P 500",
    current_price: 498.20,
    perf_1d: 0.15,
    perf_5d: 0.8,
    perf_1m: 1.2,
    perf_1y: 22.5,
    updated_at: "2026-03-16T16:00:00Z",
    market_cap: undefined,
    pe_ratio: undefined,
    eps: undefined,
  },
  QQQ: {
    ticker: "QQQ",
    company_name: "Invesco QQQ Trust",
    sector: "Index Fund",
    theme: "Nasdaq-100",
    current_price: 485.60,
    perf_1d: 0.42,
    perf_5d: 1.5,
    perf_1m: 2.8,
    perf_1y: 30.1,
    updated_at: "2026-03-16T16:00:00Z",
    market_cap: undefined,
    pe_ratio: undefined,
    eps: undefined,
  },
  COST: {
    ticker: "COST",
    company_name: "Costco Wholesale",
    sector: "Consumer Staples",
    theme: "Retail / Membership",
    current_price: 912.30,
    perf_1d: 0.22,
    perf_5d: 0.5,
    perf_1m: 3.1,
    perf_1y: 35.2,
    updated_at: "2026-03-16T16:00:00Z",
    market_cap: 405,
    pe_ratio: 55.2,
    eps: 16.52,
  },
  KO: {
    ticker: "KO",
    company_name: "Coca-Cola",
    sector: "Consumer Staples",
    theme: "Beverages / Dividends",
    current_price: 62.45,
    perf_1d: -0.18,
    perf_5d: -0.3,
    perf_1m: 1.5,
    perf_1y: 8.2,
    updated_at: "2026-03-16T16:00:00Z",
    market_cap: 275,
    pe_ratio: 25.8,
    eps: 2.42,
  },
  SOXL: {
    ticker: "SOXL",
    company_name: "Direxion Semiconductor Bull 3X",
    sector: "Leveraged ETF",
    theme: "3x Semiconductors",
    current_price: 28.90,
    perf_1d: 3.5,
    perf_5d: 8.2,
    perf_1m: -12.5,
    perf_1y: 22.8,
    updated_at: "2026-03-16T16:00:00Z",
    market_cap: undefined,
    pe_ratio: undefined,
    eps: undefined,
  },
  ARM: {
    ticker: "ARM",
    company_name: "Arm Holdings",
    sector: "Technology",
    theme: "Chip Design / IP Licensing",
    current_price: 145.20,
    perf_1d: 2.1,
    perf_5d: 5.3,
    perf_1m: 8.7,
    perf_1y: 85.4,
    updated_at: "2026-03-16T16:00:00Z",
    market_cap: 148,
    pe_ratio: 185.0,
    eps: 0.78,
  },
  AMZN: {
    ticker: "AMZN",
    company_name: "Amazon.com",
    sector: "Consumer Discretionary",
    theme: "E-commerce / Cloud",
    current_price: 192.30,
    perf_1d: 0.65,
    perf_5d: 1.8,
    perf_1m: 5.2,
    perf_1y: 32.5,
    updated_at: "2026-03-16T16:00:00Z",
    market_cap: 2050,
    pe_ratio: 58.3,
    eps: 3.30,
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
  GOOG: [
    {
      id: "news-goog-001",
      ticker: "GOOG",
      title: "Google AI Overviews drive 15% increase in Search engagement",
      source: "Bloomberg",
      url: "#",
      published_at: "2026-03-15T10:30:00Z",
      sentiment: "bullish",
      importance: "high",
      rationale: "AI-enhanced Search strengthens core ad revenue moat and validates AI integration strategy.",
    },
    {
      id: "news-goog-002",
      ticker: "GOOG",
      title: "DOJ antitrust trial enters remedy phase for Google Search monopoly",
      source: "Reuters",
      url: "#",
      published_at: "2026-03-14T14:00:00Z",
      sentiment: "bearish",
      importance: "high",
      rationale: "Structural remedies could force Search distribution changes, impacting ad revenue model.",
    },
    {
      id: "news-goog-003",
      ticker: "GOOG",
      title: "Google Cloud Platform revenue accelerates to $12B quarterly run rate",
      source: "CNBC",
      url: "#",
      published_at: "2026-03-13T09:00:00Z",
      sentiment: "bullish",
      importance: "medium",
      rationale: "Cloud growth narrows gap with AWS and Azure, supporting diversification thesis.",
    },
  ],
  AMD: [
    {
      id: "news-amd-001",
      ticker: "AMD",
      title: "AMD MI350 AI accelerator benchmarks rival NVIDIA in inference workloads",
      source: "AnandTech",
      url: "#",
      published_at: "2026-03-15T11:00:00Z",
      sentiment: "bullish",
      importance: "high",
      rationale: "Competitive benchmark results strengthen AMD's position in the AI accelerator market against NVIDIA dominance.",
    },
    {
      id: "news-amd-002",
      ticker: "AMD",
      title: "AMD wins $2B data center contract with major cloud provider",
      source: "Bloomberg",
      url: "#",
      published_at: "2026-03-14T08:30:00Z",
      sentiment: "bullish",
      importance: "high",
      rationale: "Large contract validates enterprise demand for AMD server CPUs and AI chips in hyperscale deployments.",
    },
    {
      id: "news-amd-003",
      ticker: "AMD",
      title: "New US export restrictions may limit AMD chip sales to China",
      source: "WSJ",
      url: "#",
      published_at: "2026-03-13T13:00:00Z",
      sentiment: "bearish",
      importance: "medium",
      rationale: "China export risk could reduce revenue from a key market, though AMD has been diversifying geographically.",
    },
  ],
  SMCI: [
    {
      id: "news-smci-001",
      ticker: "SMCI",
      title: "Super Micro delays 10-K filing amid ongoing accounting review",
      source: "Reuters",
      url: "#",
      published_at: "2026-03-15T16:00:00Z",
      sentiment: "bearish",
      importance: "high",
      rationale: "Repeated filing delays raise governance red flags and risk Nasdaq delisting proceedings.",
    },
    {
      id: "news-smci-002",
      ticker: "SMCI",
      title: "SEC opens formal inquiry into Super Micro financial reporting practices",
      source: "WSJ",
      url: "#",
      published_at: "2026-03-14T10:00:00Z",
      sentiment: "bearish",
      importance: "high",
      rationale: "Formal SEC inquiry elevates legal and compliance risk significantly beyond prior informal review.",
    },
    {
      id: "news-smci-003",
      ticker: "SMCI",
      title: "Despite controversy, Super Micro AI server shipments grow 80% YoY",
      source: "Bloomberg",
      url: "#",
      published_at: "2026-03-13T11:30:00Z",
      sentiment: "bullish",
      importance: "medium",
      rationale: "Strong underlying demand for AI server infrastructure, but governance issues overshadow fundamentals.",
    },
  ],
  VOO: [
    {
      id: "news-voo-001",
      ticker: "VOO",
      title: "S&P 500 continues steady climb amid broadening market participation",
      source: "Bloomberg",
      url: "#",
      published_at: "2026-03-15T08:00:00Z",
      sentiment: "bullish",
      importance: "medium",
      rationale: "Broader market rally beyond mega-cap tech supports index-level stability and reduces concentration risk.",
    },
    {
      id: "news-voo-002",
      ticker: "VOO",
      title: "Vanguard S&P 500 ETF surpasses $500B in assets under management",
      source: "Financial Times",
      url: "#",
      published_at: "2026-03-12T09:00:00Z",
      sentiment: "neutral",
      importance: "low",
      rationale: "AUM milestone reflects continued passive investment flows but has no direct impact on index performance.",
    },
  ],
  QQQ: [
    {
      id: "news-qqq-001",
      ticker: "QQQ",
      title: "Tech earnings season expected to drive Nasdaq-100 volatility",
      source: "Barron's",
      url: "#",
      published_at: "2026-03-15T07:30:00Z",
      sentiment: "neutral",
      importance: "medium",
      rationale: "Upcoming mega-cap tech earnings could create near-term volatility in Nasdaq-heavy portfolios.",
    },
    {
      id: "news-qqq-002",
      ticker: "QQQ",
      title: "Analysts warn Nasdaq-100 AI concentration risk at historic highs",
      source: "Reuters",
      url: "#",
      published_at: "2026-03-13T10:00:00Z",
      sentiment: "bearish",
      importance: "medium",
      rationale: "Top 7 holdings represent 45% of index weight, creating outsized sensitivity to AI sentiment shifts.",
    },
  ],
  COST: [
    {
      id: "news-cost-001",
      ticker: "COST",
      title: "Costco membership renewals hit record 93% rate in latest quarter",
      source: "Bloomberg",
      url: "#",
      published_at: "2026-03-14T09:30:00Z",
      sentiment: "bullish",
      importance: "high",
      rationale: "Record renewal rate validates Costco's membership model and supports predictable recurring revenue.",
    },
    {
      id: "news-cost-002",
      ticker: "COST",
      title: "Costco accelerates international expansion with 12 new warehouse openings planned",
      source: "Reuters",
      url: "#",
      published_at: "2026-03-12T11:00:00Z",
      sentiment: "bullish",
      importance: "medium",
      rationale: "International growth runway extends addressable market, particularly in Asia and Europe.",
    },
  ],
  KO: [
    {
      id: "news-ko-001",
      ticker: "KO",
      title: "Coca-Cola raises annual dividend for 64th consecutive year",
      source: "CNBC",
      url: "#",
      published_at: "2026-03-14T12:00:00Z",
      sentiment: "bullish",
      importance: "medium",
      rationale: "Dividend aristocrat status reinforced; 3.2% yield remains attractive for income-focused investors.",
    },
    {
      id: "news-ko-002",
      ticker: "KO",
      title: "Coca-Cola reports strong volume growth in emerging markets",
      source: "Bloomberg",
      url: "#",
      published_at: "2026-03-12T08:00:00Z",
      sentiment: "bullish",
      importance: "medium",
      rationale: "Emerging market volume growth offsets mature market saturation and supports long-term revenue expansion.",
    },
  ],
  SOXL: [
    {
      id: "news-soxl-001",
      ticker: "SOXL",
      title: "Semiconductor cycle entering expansion phase, benefiting leveraged ETFs",
      source: "Barron's",
      url: "#",
      published_at: "2026-03-15T09:00:00Z",
      sentiment: "bullish",
      importance: "medium",
      rationale: "Cyclical upswing amplified by 3x leverage could produce outsized gains, but also amplifies downside risk.",
    },
    {
      id: "news-soxl-002",
      ticker: "SOXL",
      title: "Leveraged ETF risks highlighted as semiconductor volatility persists",
      source: "WSJ",
      url: "#",
      published_at: "2026-03-13T14:30:00Z",
      sentiment: "bearish",
      importance: "medium",
      rationale: "Daily rebalancing decay and 3x leverage create significant tracking error over holding periods longer than one day.",
    },
  ],
  ARM: [
    {
      id: "news-arm-001",
      ticker: "ARM",
      title: "Arm expands AI edge computing partnerships with major device makers",
      source: "Reuters",
      url: "#",
      published_at: "2026-03-15T13:00:00Z",
      sentiment: "bullish",
      importance: "high",
      rationale: "Edge AI partnerships broaden Arm's addressable market beyond mobile into IoT, automotive, and data center.",
    },
    {
      id: "news-arm-002",
      ticker: "ARM",
      title: "Arm licensing revenue surges 35% as v9 architecture adoption accelerates",
      source: "Bloomberg",
      url: "#",
      published_at: "2026-03-14T10:00:00Z",
      sentiment: "bullish",
      importance: "high",
      rationale: "v9 architecture commands higher royalty rates, directly boosting per-chip revenue for Arm's IP licensing model.",
    },
    {
      id: "news-arm-003",
      ticker: "ARM",
      title: "Analysts debate whether Arm's premium valuation is justified",
      source: "Financial Times",
      url: "#",
      published_at: "2026-03-13T08:30:00Z",
      sentiment: "bearish",
      importance: "medium",
      rationale: "Trading at 80x forward earnings, valuation debate creates headline risk even as fundamentals improve.",
    },
  ],
  AMZN: [
    {
      id: "news-amzn-001",
      ticker: "AMZN",
      title: "AWS revenue growth reaccelerates to 22% YoY on AI workload demand",
      source: "Bloomberg",
      url: "#",
      published_at: "2026-03-15T09:30:00Z",
      sentiment: "bullish",
      importance: "high",
      rationale: "AWS reacceleration driven by AI workloads validates Amazon's cloud infrastructure investments.",
    },
    {
      id: "news-amzn-002",
      ticker: "AMZN",
      title: "Amazon retail margins improve for third consecutive quarter",
      source: "CNBC",
      url: "#",
      published_at: "2026-03-14T11:00:00Z",
      sentiment: "bullish",
      importance: "medium",
      rationale: "Sustained margin improvement in retail segment signals successful cost optimization and fulfillment efficiency.",
    },
    {
      id: "news-amzn-003",
      ticker: "AMZN",
      title: "Amazon invests $15B in same-day delivery logistics network expansion",
      source: "Reuters",
      url: "#",
      published_at: "2026-03-13T14:00:00Z",
      sentiment: "neutral",
      importance: "medium",
      rationale: "Heavy capex investment strengthens competitive moat but pressures near-term free cash flow.",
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
  GOOG: {
    ticker: "GOOG",
    volatility_1y: 0.26,
    max_drawdown_1y: -14.2,
    short_term_vol_shift: 0.02,
    negative_news_count_7d: 1,
    high_importance_bearish_news_count_7d: 1,
    abnormal_move_flag: false,
    risk_level: "low",
    risk_score: 22,
    risk_trend_7d: "stable",
    risk_trend_30d: "stable",
    risk_rationale:
      "Low volatility (26%), moderate drawdown (-14.2%), one high-importance bearish item (antitrust) offset by strong AI Search momentum. No abnormal moves.",
    trend_explanation:
      "Risk score stable at 22 over both 7-day and 30-day windows. Antitrust risk is long-duration and already priced in.",
  },
  AMD: {
    ticker: "AMD",
    volatility_1y: 0.42,
    max_drawdown_1y: -28.5,
    short_term_vol_shift: 0.06,
    negative_news_count_7d: 1,
    high_importance_bearish_news_count_7d: 0,
    abnormal_move_flag: false,
    risk_level: "medium",
    risk_score: 45,
    risk_trend_7d: "rising",
    risk_trend_30d: "stable",
    risk_rationale:
      "Elevated volatility (42%) and notable drawdown (-28.5%). One negative news item (export risk) is medium importance. Strong recent product momentum partially offsets.",
    trend_explanation:
      "7-day risk score rose from 40 to 45 on China export headline. 30-day score stable at 45 range as competitive wins offset geopolitical headwinds.",
  },
  SMCI: {
    ticker: "SMCI",
    volatility_1y: 0.72,
    max_drawdown_1y: -65.3,
    short_term_vol_shift: 0.18,
    negative_news_count_7d: 2,
    high_importance_bearish_news_count_7d: 2,
    abnormal_move_flag: true,
    risk_level: "high",
    risk_score: 85,
    risk_trend_7d: "rising",
    risk_trend_30d: "rising",
    risk_rationale:
      "Very high volatility (72%), severe drawdown (-65.3%), large vol shift (+18%), 2 high-importance bearish events (accounting delay, SEC inquiry), abnormal move flag triggered.",
    trend_explanation:
      "Risk score surged from 72 to 85 over 7 days as SEC inquiry compounded accounting concerns. 30-day trend also rising from 60. Governance risk is the dominant driver.",
  },
  VOO: {
    ticker: "VOO",
    volatility_1y: 0.14,
    max_drawdown_1y: -6.2,
    short_term_vol_shift: 0.01,
    negative_news_count_7d: 0,
    high_importance_bearish_news_count_7d: 0,
    abnormal_move_flag: false,
    risk_level: "low",
    risk_score: 8,
    risk_trend_7d: "stable",
    risk_trend_30d: "stable",
    risk_rationale:
      "Very low volatility (14%), shallow drawdown (-6.2%), zero negative news. Broad index diversification provides inherent risk dampening.",
    trend_explanation:
      "Risk score stable at 8 across all windows. Index-level diversification smooths individual stock volatility.",
  },
  QQQ: {
    ticker: "QQQ",
    volatility_1y: 0.18,
    max_drawdown_1y: -8.5,
    short_term_vol_shift: 0.02,
    negative_news_count_7d: 1,
    high_importance_bearish_news_count_7d: 0,
    abnormal_move_flag: false,
    risk_level: "low",
    risk_score: 15,
    risk_trend_7d: "stable",
    risk_trend_30d: "falling",
    risk_rationale:
      "Low volatility (18%), modest drawdown (-8.5%), one bearish item on concentration risk. Tech-heavy but diversified across 100 names.",
    trend_explanation:
      "7-day score flat at 15. 30-day score improved from 20 to 15 as tech earnings fears eased.",
  },
  COST: {
    ticker: "COST",
    volatility_1y: 0.16,
    max_drawdown_1y: -7.8,
    short_term_vol_shift: 0.01,
    negative_news_count_7d: 0,
    high_importance_bearish_news_count_7d: 0,
    abnormal_move_flag: false,
    risk_level: "low",
    risk_score: 12,
    risk_trend_7d: "stable",
    risk_trend_30d: "stable",
    risk_rationale:
      "Low volatility (16%), shallow drawdown (-7.8%), zero negative news. Defensive consumer staples profile with high membership renewal rates.",
    trend_explanation:
      "Risk score stable at 12 across both windows. Consistent defensive performance with no material risk factor changes.",
  },
  KO: {
    ticker: "KO",
    volatility_1y: 0.12,
    max_drawdown_1y: -5.1,
    short_term_vol_shift: 0.01,
    negative_news_count_7d: 0,
    high_importance_bearish_news_count_7d: 0,
    abnormal_move_flag: false,
    risk_level: "low",
    risk_score: 10,
    risk_trend_7d: "stable",
    risk_trend_30d: "stable",
    risk_rationale:
      "Very low volatility (12%), minimal drawdown (-5.1%), zero negative news. Classic dividend aristocrat with defensive characteristics.",
    trend_explanation:
      "Risk score stable at 10 across both windows. Dividend aristocrat status and defensive sector provide stability floor.",
  },
  SOXL: {
    ticker: "SOXL",
    volatility_1y: 0.85,
    max_drawdown_1y: -52.4,
    short_term_vol_shift: 0.15,
    negative_news_count_7d: 1,
    high_importance_bearish_news_count_7d: 0,
    abnormal_move_flag: false,
    risk_level: "high",
    risk_score: 75,
    risk_trend_7d: "rising",
    risk_trend_30d: "stable",
    risk_rationale:
      "Extremely high volatility (85%) due to 3x leverage. Severe drawdown (-52.4%). Large vol shift (+15%). Leverage decay risk is structural.",
    trend_explanation:
      "7-day score rose from 68 to 75 as semiconductor sector volatility increased. 30-day score stable around 72 as leverage-driven risk is structural.",
  },
  ARM: {
    ticker: "ARM",
    volatility_1y: 0.48,
    max_drawdown_1y: -25.8,
    short_term_vol_shift: 0.04,
    negative_news_count_7d: 1,
    high_importance_bearish_news_count_7d: 0,
    abnormal_move_flag: false,
    risk_level: "medium",
    risk_score: 42,
    risk_trend_7d: "stable",
    risk_trend_30d: "falling",
    risk_rationale:
      "Elevated volatility (48%) and notable drawdown (-25.8%). One medium-importance bearish item (valuation debate). Strong momentum offsets risk factors.",
    trend_explanation:
      "7-day score stable at 42. 30-day score improved from 50 to 42 as licensing revenue growth reduced fundamental uncertainty.",
  },
  AMZN: {
    ticker: "AMZN",
    volatility_1y: 0.22,
    max_drawdown_1y: -11.3,
    short_term_vol_shift: 0.02,
    negative_news_count_7d: 0,
    high_importance_bearish_news_count_7d: 0,
    abnormal_move_flag: false,
    risk_level: "low",
    risk_score: 20,
    risk_trend_7d: "stable",
    risk_trend_30d: "stable",
    risk_rationale:
      "Low volatility (22%), moderate drawdown (-11.3%), zero negative news. Diversified revenue streams across AWS, retail, and advertising provide stability.",
    trend_explanation:
      "Risk score stable at 20 across both windows. Balanced news flow and steady fundamentals maintain low risk posture.",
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
  GOOG: {
    ticker: "GOOG",
    business_overview:
      "Alphabet operates Google Search, YouTube, Google Cloud, and other technology businesses. Search advertising remains the primary revenue driver (~57%), with Cloud (~11%) as the fastest-growing segment. The company is investing heavily in AI across all product lines.",
    performance_snapshot:
      "GOOG is up 0.85% today, 2.1% over 5 days, 4.5% over 1 month, and 28.3% over 1 year at $178.50. Steady appreciation driven by AI Search momentum and Cloud growth acceleration.",
    news_events_summary:
      "AI Overviews driving 15% Search engagement increase (bullish, high) is the key positive. DOJ antitrust remedy phase (bearish, high) is the primary risk. Cloud revenue acceleration to $12B run rate (bullish, medium) supports diversification narrative.",
    risk_signals_summary:
      "Risk level is LOW with a score of 22. Volatility at 26% is contained, drawdown moderate at -14.2%. Antitrust is a long-duration risk already reflected in valuation. Risk trends stable on both windows.",
    confidence: "high",
    confidence_rationale:
      "All data sources available. Antitrust timeline is well-documented. AI Search engagement data is first-party and reliable. Cloud revenue figures are from earnings disclosure.",
  },
  AMD: {
    ticker: "AMD",
    business_overview:
      "AMD designs and sells semiconductor products including CPUs (Ryzen, EPYC), GPUs (Radeon, Instinct), and adaptive computing chips (Xilinx). The company competes with Intel in CPUs and NVIDIA in AI accelerators. Data center segment is the primary growth driver.",
    performance_snapshot:
      "AMD is up 1.45% today, 3.8% over 5 days, down 5.2% over 1 month, and up 15.6% over 1 year at $162.80. Near-term volatility reflects mixed signals between AI chip wins and geopolitical headwinds.",
    news_events_summary:
      "MI350 benchmark results rivaling NVIDIA (bullish, high) and $2B cloud contract win (bullish, high) are strong positives. New US-China export restrictions (bearish, medium) create a geopolitical headwind for the China-exposed revenue base.",
    risk_signals_summary:
      "Risk level is MEDIUM with a score of 45. Elevated volatility (42%) and notable drawdown (-28.5%). 7-day trend rising due to export restriction headline. Upcoming earnings add event risk.",
    confidence: "medium",
    confidence_rationale:
      "Benchmark data is from independent source. Contract value is reported but not yet reflected in earnings. Export restriction scope is still being finalized — confidence capped at medium until regulation text is published.",
  },
  SMCI: {
    ticker: "SMCI",
    business_overview:
      "Super Micro Computer designs and manufactures high-performance server and storage solutions, with a focus on AI/ML workloads. The company provides GPU-optimized server platforms for data centers and is a key player in AI infrastructure buildout.",
    performance_snapshot:
      "SMCI is down 4.2% today, -8.5% over 5 days, -22.3% over 1 month, and -55.8% over 1 year at $42.15. Severe underperformance driven by accounting and governance concerns that overshadow strong underlying demand.",
    news_events_summary:
      "Governance crisis dominates: 10-K filing delay (bearish, high) and formal SEC inquiry (bearish, high) create existential risk. AI server shipment growth of 80% YoY (bullish, medium) shows underlying demand remains strong but is overshadowed by compliance issues.",
    risk_signals_summary:
      "Risk level is HIGH with a score of 85. Very high volatility (72%), severe drawdown (-65.3%), abnormal move flag active. 2 high-importance bearish events. Risk trend rising on both 7-day and 30-day windows. This is the highest-risk stock in the coverage universe.",
    confidence: "medium",
    confidence_rationale:
      "SEC inquiry is confirmed but scope and outcome are uncertain. Accounting review results are not yet available. Revenue and shipment data may be unreliable given auditing concerns. Confidence capped at medium due to financial reporting uncertainty.",
  },
  VOO: {
    ticker: "VOO",
    business_overview:
      "Vanguard S&P 500 ETF tracks the S&P 500 Index, providing diversified exposure to 500 large-cap US companies. With an expense ratio of 0.03%, it is one of the most cost-efficient ways to gain broad US equity market exposure.",
    performance_snapshot:
      "VOO is up 0.15% today, 0.8% over 5 days, 1.2% over 1 month, and 22.5% over 1 year at $498.20. Steady appreciation reflecting broad market strength and broadening participation beyond mega-cap tech.",
    news_events_summary:
      "Market participation broadening (bullish, medium) supports continued index stability. AUM milestone at $500B (neutral, low) reflects passive investment trend. No material negative catalysts at the index level.",
    risk_signals_summary:
      "Risk level is LOW with a score of 8. Very low volatility (14%), shallow drawdown (-6.2%), zero negative news. This is the lowest-risk asset in the coverage universe due to broad index diversification.",
    confidence: "high",
    confidence_rationale:
      "Index-level data is highly reliable. Diversification across 500 stocks smooths individual stock noise. No pending events that could materially shift risk profile.",
  },
  QQQ: {
    ticker: "QQQ",
    business_overview:
      "Invesco QQQ Trust tracks the Nasdaq-100 Index, providing exposure to the 100 largest non-financial companies on the Nasdaq. Heavily weighted toward technology, with top holdings including Apple, Microsoft, NVIDIA, Amazon, and Meta.",
    performance_snapshot:
      "QQQ is up 0.42% today, 1.5% over 5 days, 2.8% over 1 month, and 30.1% over 1 year at $485.60. Strong performance driven by AI and tech momentum, outpacing the broader S&P 500.",
    news_events_summary:
      "Tech earnings season approaching (neutral, medium) could drive near-term volatility. Concentration risk warning (bearish, medium) highlights dependence on top 7 holdings. Overall backdrop remains constructive for tech-heavy exposure.",
    risk_signals_summary:
      "Risk level is LOW with a score of 15. Low volatility (18%), modest drawdown (-8.5%). Concentration risk in AI names is the primary structural concern. 30-day trend improving as earnings fears ease.",
    confidence: "high",
    confidence_rationale:
      "Index composition and weighting data is publicly available and reliable. Concentration metrics are factual. Earnings calendar is known. No conflicting data sources.",
  },
  COST: {
    ticker: "COST",
    business_overview:
      "Costco Wholesale operates a chain of membership-only warehouse clubs. Revenue is driven by merchandise sales with high volume and low margins, supplemented by high-margin membership fees. The company operates 870+ warehouses globally.",
    performance_snapshot:
      "COST is up 0.22% today, 0.5% over 5 days, 3.1% over 1 month, and 35.2% over 1 year at $912.30. Consistent outperformance reflecting defensive quality and membership model durability.",
    news_events_summary:
      "Record 93% membership renewal rate (bullish, high) validates the business model's resilience. International expansion plans with 12 new warehouses (bullish, medium) extend the growth runway. No negative catalysts in the current cycle.",
    risk_signals_summary:
      "Risk level is LOW with a score of 12. Low volatility (16%), shallow drawdown (-7.8%), zero negative news. Defensive consumer staples profile provides stability in uncertain markets.",
    confidence: "high",
    confidence_rationale:
      "Membership renewal data is from company filings. Expansion plans are confirmed and funded. Consistent operational metrics provide high data reliability.",
  },
  KO: {
    ticker: "KO",
    business_overview:
      "Coca-Cola manufactures and distributes beverages worldwide, including carbonated soft drinks, water, juices, and energy drinks. The company operates through a global bottling partner network and generates ~70% of revenue from international markets.",
    performance_snapshot:
      "KO is down 0.18% today, -0.3% over 5 days, up 1.5% over 1 month, and up 8.2% over 1 year at $62.45. Low-beta performance consistent with dividend aristocrat profile and defensive positioning.",
    news_events_summary:
      "64th consecutive annual dividend increase (bullish, medium) reinforces income-investor appeal. Strong emerging market volume growth (bullish, medium) supports long-term revenue diversification. No negative catalysts.",
    risk_signals_summary:
      "Risk level is LOW with a score of 10. Very low volatility (12%), minimal drawdown (-5.1%), zero negative news. Second-lowest risk asset in coverage after VOO.",
    confidence: "high",
    confidence_rationale:
      "Dividend history is factual. Emerging market volume data is from quarterly earnings. Stable, predictable business model provides high confidence in all data points.",
  },
  SOXL: {
    ticker: "SOXL",
    business_overview:
      "Direxion Semiconductor Bull 3X is a leveraged ETF that seeks daily investment results of 300% of the ICE Semiconductor Index. It provides amplified exposure to the semiconductor sector but carries significant leverage decay risk over longer holding periods.",
    performance_snapshot:
      "SOXL is up 3.5% today, 8.2% over 5 days, down 12.5% over 1 month, and up 22.8% over 1 year at $28.90. Extreme short-term swings reflect 3x leverage amplification of semiconductor sector moves.",
    news_events_summary:
      "Semiconductor cycle expansion (bullish, medium) benefits leveraged exposure. Leverage risk warnings (bearish, medium) highlight structural decay and volatility drag inherent in 3x daily rebalancing.",
    risk_signals_summary:
      "Risk level is HIGH with a score of 75. Extremely high volatility (85%), severe drawdown (-52.4%). Risk is structural due to 3x leverage — not event-driven. Suitable only for short-term tactical positions.",
    confidence: "medium",
    confidence_rationale:
      "ETF mechanics are well-understood. Semiconductor cycle positioning is a consensus view. Confidence capped at medium because leveraged ETF behavior is inherently unpredictable over multi-day periods due to compounding effects.",
  },
  ARM: {
    ticker: "ARM",
    business_overview:
      "Arm Holdings designs and licenses processor architectures used in virtually all smartphones and an expanding range of IoT, automotive, and data center chips. Revenue comes from upfront licensing fees and per-chip royalties, creating a capital-light, high-margin business model.",
    performance_snapshot:
      "ARM is up 2.1% today, 5.3% over 5 days, 8.7% over 1 month, and 85.4% over 1 year at $145.20. Exceptional 1-year performance driven by AI edge computing narrative and v9 architecture royalty uplift.",
    news_events_summary:
      "AI edge computing partnerships (bullish, high) and 35% licensing revenue surge (bullish, high) validate the growth thesis. Valuation debate at 80x forward earnings (bearish, medium) creates headline risk but reflects growth premium.",
    risk_signals_summary:
      "Risk level is MEDIUM with a score of 42. Elevated volatility (48%) and -25.8% drawdown reflect growth-stock characteristics. 30-day trend improving as licensing revenue reduces uncertainty. Valuation is the primary risk factor.",
    confidence: "medium",
    confidence_rationale:
      "Licensing revenue data is from earnings. Partnership announcements are confirmed. Confidence capped at medium due to upcoming earnings event and high valuation sensitivity to guidance revisions.",
  },
  AMZN: {
    ticker: "AMZN",
    business_overview:
      "Amazon.com operates e-commerce, cloud computing (AWS), digital advertising, and entertainment businesses. AWS is the profit engine (~65% of operating income), while retail provides scale and customer acquisition. Advertising is the fastest-growing segment by margin contribution.",
    performance_snapshot:
      "AMZN is up 0.65% today, 1.8% over 5 days, 5.2% over 1 month, and 32.5% over 1 year at $192.30. Solid broad-based strength driven by AWS reacceleration and retail margin expansion.",
    news_events_summary:
      "AWS growth reaccelerating to 22% on AI workloads (bullish, high) is the key catalyst. Retail margin improvement for third quarter (bullish, medium) validates cost discipline. $15B logistics investment (neutral, medium) strengthens moat but pressures near-term FCF.",
    risk_signals_summary:
      "Risk level is LOW with a score of 20. Low volatility (22%), moderate drawdown (-11.3%), zero negative news. Diversified business model provides natural hedging across segments.",
    confidence: "high",
    confidence_rationale:
      "AWS revenue data is from earnings. Retail margin trend is multi-quarter and confirmed. Logistics investment is announced and funded. All data sources are reliable and consistent.",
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
    last_updated: "2026-03-17T10:30:00Z",
    upcoming_event: { type: "earnings", date: "2026-04-30", label: "Q2 FY26 Earnings" },
    volume_ratio: 1.1,
    spark_7d: [225.0, 224.1, 226.3, 228.5, 227.9, 228.6, 227.63],
    perf_premarket: 0.35,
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
    last_updated: "2026-03-17T11:45:00Z",
    volume_ratio: 2.4,
    spark_7d: [831.0, 838.5, 845.2, 852.0, 860.3, 872.1, 878.35],
    perf_premarket: 1.82,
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
    last_updated: "2026-03-17T11:58:00Z",
    upcoming_event: { type: "earnings", date: "2026-03-22", label: "Q1 FY26 Earnings" },
    volume_ratio: 3.1,
    spark_7d: [196.8, 194.5, 191.2, 189.0, 187.8, 185.9, 184.22],
    perf_premarket: -2.45,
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
    last_updated: "2026-03-17T09:15:00Z",
    upcoming_event: { type: "earnings", date: "2026-04-22", label: "Q3 FY26 Earnings" },
    volume_ratio: 0.9,
    spark_7d: [412.2, 413.0, 413.8, 414.5, 415.0, 415.4, 415.80],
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
    last_updated: "2026-03-17T11:50:00Z",
    upcoming_event: { type: "regulatory", date: "2026-03-24", label: "EU Hearing" },
    volume_ratio: 2.2,
    spark_7d: [524.7, 522.0, 519.5, 518.1, 516.3, 514.0, 512.47],
    perf_premarket: -0.68,
  },
  {
    ticker: "GOOG",
    company_name: "Alphabet Inc.",
    sector: "Technology",
    current_price: 178.50,
    perf_1d: 0.85,
    perf_5d: 2.1,
    risk_level: "low",
    risk_trend: "stable",
    top_news_title: "Google AI Overviews drive 15% increase in Search engagement",
    top_news_sentiment: "bullish",
    top_news_event_tier: "top",
    last_updated: "2026-03-17T08:40:00Z",
    volume_ratio: 1.0,
    spark_7d: [174.8, 175.3, 175.9, 176.5, 177.2, 177.8, 178.50],
  },
  {
    ticker: "AMD",
    company_name: "Advanced Micro Devices",
    sector: "Technology",
    current_price: 162.80,
    perf_1d: 1.45,
    perf_5d: 3.8,
    risk_level: "medium",
    risk_trend: "rising",
    top_news_title: "AMD MI350 AI accelerator benchmarks rival NVIDIA in inference workloads",
    top_news_sentiment: "bullish",
    top_news_event_tier: "top",
    last_updated: "2026-03-17T10:05:00Z",
    upcoming_event: { type: "product", date: "2026-03-20", label: "MI350 Launch Event" },
    volume_ratio: 1.8,
    spark_7d: [156.8, 157.5, 158.9, 159.2, 160.5, 161.8, 162.80],
  },
  {
    ticker: "SMCI",
    company_name: "Super Micro Computer",
    sector: "Technology",
    current_price: 42.15,
    perf_1d: -4.2,
    perf_5d: -8.5,
    risk_level: "high",
    risk_trend: "rising",
    top_news_title: "SEC opens formal inquiry into Super Micro financial reporting practices",
    top_news_sentiment: "bearish",
    top_news_event_tier: "top",
    last_updated: "2026-03-17T11:55:00Z",
    upcoming_event: { type: "regulatory", date: "2026-03-19", label: "SEC Filing Deadline" },
    volume_ratio: 4.6,
    spark_7d: [46.1, 45.2, 44.8, 44.0, 43.5, 42.8, 42.15],
    perf_premarket: -3.10,
  },
  {
    ticker: "VOO",
    company_name: "Vanguard S&P 500 ETF",
    sector: "Index Fund",
    current_price: 498.20,
    perf_1d: 0.15,
    perf_5d: 0.8,
    risk_level: "low",
    risk_trend: "stable",
    top_news_title: "S&P 500 continues steady climb amid broadening market participation",
    top_news_sentiment: "bullish",
    top_news_event_tier: "secondary",
    last_updated: "2026-03-16T20:00:00Z",
    volume_ratio: 0.8,
    spark_7d: [494.2, 494.8, 495.5, 496.1, 496.8, 497.5, 498.20],
  },
  {
    ticker: "QQQ",
    company_name: "Invesco QQQ Trust",
    sector: "Index Fund",
    current_price: 485.60,
    perf_1d: 0.42,
    perf_5d: 1.5,
    risk_level: "low",
    risk_trend: "stable",
    top_news_title: "Tech earnings season expected to drive Nasdaq-100 volatility",
    top_news_sentiment: "neutral",
    top_news_event_tier: "secondary",
    last_updated: "2026-03-16T20:00:00Z",
    volume_ratio: 1.3,
    spark_7d: [478.4, 480.1, 481.5, 482.8, 483.6, 484.5, 485.60],
  },
  {
    ticker: "COST",
    company_name: "Costco Wholesale",
    sector: "Consumer Staples",
    current_price: 912.30,
    perf_1d: 0.22,
    perf_5d: 0.5,
    risk_level: "low",
    risk_trend: "stable",
    top_news_title: "Costco membership renewals hit record 93% rate in latest quarter",
    top_news_sentiment: "bullish",
    top_news_event_tier: "top",
    last_updated: "2026-03-17T07:20:00Z",
    upcoming_event: { type: "earnings", date: "2026-03-18", label: "Q2 FY26 Earnings" },
    volume_ratio: 1.5,
    spark_7d: [907.5, 908.2, 909.0, 910.1, 910.8, 911.5, 912.30],
  },
  {
    ticker: "KO",
    company_name: "Coca-Cola",
    sector: "Consumer Staples",
    current_price: 62.45,
    perf_1d: -0.18,
    perf_5d: -0.3,
    risk_level: "low",
    risk_trend: "stable",
    top_news_title: "Coca-Cola raises annual dividend for 64th consecutive year",
    top_news_sentiment: "bullish",
    top_news_event_tier: "secondary",
    last_updated: "2026-03-16T16:30:00Z",
    volume_ratio: 0.7,
    spark_7d: [62.64, 62.58, 62.55, 62.50, 62.48, 62.47, 62.45],
  },
  {
    ticker: "SOXL",
    company_name: "Direxion Semiconductor Bull 3X",
    sector: "Leveraged ETF",
    current_price: 28.90,
    perf_1d: 3.5,
    perf_5d: 8.2,
    risk_level: "high",
    risk_trend: "rising",
    top_news_title: "Leveraged ETF risks highlighted as semiconductor volatility persists",
    top_news_sentiment: "bearish",
    top_news_event_tier: "secondary",
    last_updated: "2026-03-17T11:30:00Z",
    volume_ratio: 3.8,
    spark_7d: [26.7, 25.9, 26.8, 27.5, 28.0, 28.4, 28.90],
    perf_premarket: 4.15,
  },
  {
    ticker: "ARM",
    company_name: "Arm Holdings",
    sector: "Technology",
    current_price: 145.20,
    perf_1d: 2.1,
    perf_5d: 5.3,
    risk_level: "medium",
    risk_trend: "stable",
    top_news_title: "Arm expands AI edge computing partnerships with major device makers",
    top_news_sentiment: "bullish",
    top_news_event_tier: "top",
    last_updated: "2026-03-17T09:50:00Z",
    volume_ratio: 1.4,
    spark_7d: [137.9, 139.2, 140.5, 141.8, 143.0, 144.2, 145.20],
  },
  {
    ticker: "AMZN",
    company_name: "Amazon.com",
    sector: "Consumer Discretionary",
    current_price: 192.30,
    perf_1d: 0.65,
    perf_5d: 1.8,
    risk_level: "low",
    risk_trend: "stable",
    top_news_title: "AWS revenue growth reaccelerates to 22% YoY on AI workload demand",
    top_news_sentiment: "bullish",
    top_news_event_tier: "top",
    last_updated: "2026-03-17T10:20:00Z",
    upcoming_event: { type: "earnings", date: "2026-04-24", label: "Q1 2026 Earnings" },
    volume_ratio: 1.2,
    spark_7d: [188.9, 189.5, 190.0, 190.6, 191.2, 191.8, 192.30],
  },
];

// ── Portfolio ────────────────────────────────────────────────

export const mockPortfolioHoldings: PortfolioHolding[] = [
  { ticker: "AAPL", weight: 0.18 },
  { ticker: "MSFT", weight: 0.18 },
  { ticker: "NVDA", weight: 0.16 },
  { ticker: "TSLA", weight: 0.08 },
  { ticker: "COST", weight: 0.10 },
  { ticker: "VOO", weight: 0.20 },
  { ticker: "KO", weight: 0.05 },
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
  {
    id: "alert-006",
    scope: "stock",
    target: "SMCI",
    rule_type: "risk_high",
    active: true,
    last_triggered_at: "2026-03-15T16:30:00Z",
  },
  {
    id: "alert-007",
    scope: "stock",
    target: "SMCI",
    rule_type: "high_importance_bearish_news",
    active: true,
    last_triggered_at: "2026-03-14T10:30:00Z",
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
  {
    id: "triggered-004",
    rule_id: "alert-006",
    target: "SMCI",
    rule_type: "risk_high",
    message: "SMCI risk level changed to HIGH (score: 85). Accounting delays and SEC inquiry driving risk surge.",
    triggered_at: "2026-03-15T16:30:00Z",
  },
  {
    id: "triggered-005",
    rule_id: "alert-007",
    target: "SMCI",
    rule_type: "high_importance_bearish_news",
    message: "SMCI: High-importance bearish news detected — SEC opens formal inquiry into financial reporting.",
    triggered_at: "2026-03-14T10:30:00Z",
  },
];

// ── Sparkline mock data (7 data points for mini charts) ──────

export const mockSparklines: Record<string, number[]> = {
  AAPL: [24, 25, 24, 25, 25, 26, 25],
  NVDA: [55, 53, 51, 50, 49, 48, 48],
  TSLA: [58, 62, 65, 68, 72, 75, 78],
  MSFT: [24, 22, 21, 20, 19, 18, 18],
  META: [48, 47, 46, 48, 50, 51, 52],
  GOOG: [24, 23, 22, 22, 22, 22, 22],
  AMD: [40, 41, 42, 43, 44, 44, 45],
  SMCI: [60, 65, 70, 74, 78, 82, 85],
  VOO: [9, 9, 8, 8, 8, 8, 8],
  QQQ: [20, 19, 18, 17, 16, 15, 15],
  COST: [13, 13, 12, 12, 12, 12, 12],
  KO: [11, 10, 10, 10, 10, 10, 10],
  SOXL: [68, 70, 72, 73, 74, 74, 75],
  ARM: [50, 48, 47, 45, 44, 43, 42],
  AMZN: [21, 21, 20, 20, 20, 20, 20],
};

// ── Upcoming Events (structured) ─────────────────────────────

export const mockUpcomingEvents: Record<string, UpcomingEvent[]> = {
  AAPL: [{ type: "product", date: "2026-03-24", label: "Spring product event" }],
  NVDA: [{ type: "earnings", date: "2026-03-19", label: "Q1 FY2027 earnings" }],
  TSLA: [],
  MSFT: [{ type: "regulatory", date: "2026-03-23", label: "FTC AI partnership review" }],
  META: [{ type: "regulatory", date: "2026-03-18", label: "EU member state response deadline" }],
  GOOG: [{ type: "regulatory", date: "2026-04-15", label: "DOJ antitrust remedy hearing" }],
  AMD: [{ type: "earnings", date: "2026-03-25", label: "Q1 FY2026 earnings" }],
  SMCI: [{ type: "regulatory", date: "2026-03-31", label: "10-K filing deadline extension" }],
  VOO: [],
  QQQ: [],
  COST: [{ type: "earnings", date: "2026-04-10", label: "Q2 FY2026 earnings" }],
  KO: [],
  SOXL: [],
  ARM: [{ type: "earnings", date: "2026-03-26", label: "Q3 FY2026 earnings" }],
  AMZN: [{ type: "earnings", date: "2026-04-24", label: "Q1 FY2026 earnings" }],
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
  GOOG: {
    ticker: "GOOG",
    protocol: "normal",
    label: "Normal Monitoring",
    trigger_condition:
      "Risk score < 40, risk trend stable, no abnormal moves",
    why_triggered_now:
      "Triggered by low score (22), stable trends. Antitrust is long-duration and priced in.",
    suggested_action:
      "Continue standard monitoring. Antitrust remedy hearing in April — will shift to event_driven closer to date.",
    next_review: "Next scheduled review: Monday 2026-03-23 market open",
  },
  AMD: {
    ticker: "AMD",
    protocol: "event_driven",
    label: "Event-Driven Watch",
    trigger_condition:
      "Upcoming earnings within 7 days OR high-importance event with potential to shift risk profile",
    why_triggered_now:
      "Upcoming earnings (Wed 2026-03-25) within the event-watch threshold. China export restrictions add uncertainty to guidance outlook.",
    suggested_action:
      "Review position sizing before earnings. Export restriction headline creates above-normal guidance risk. Consider whether current allocation accounts for ±12-15% post-earnings move.",
    next_review: "Before earnings: Wed 2026-03-25 pre-market",
  },
  SMCI: {
    ticker: "SMCI",
    protocol: "elevated",
    label: "Elevated Risk Monitoring",
    trigger_condition:
      "Risk score ≥ 70 OR risk trend rising on 7D AND 30D OR abnormal move flag active",
    why_triggered_now:
      "Triggered by highest risk score in universe (85), rising trend on both windows, abnormal move flag, and 2 high-importance bearish events (SEC inquiry + filing delay).",
    suggested_action:
      "Immediate position review recommended. Governance risk is existential — SEC inquiry could lead to delisting if financial restatement is required. Assess whether holding is appropriate given risk tolerance.",
    next_review: "Next review: Daily until SEC inquiry resolution",
  },
  VOO: {
    ticker: "VOO",
    protocol: "normal",
    label: "Normal Monitoring",
    trigger_condition:
      "Risk score < 40, risk trend stable, no abnormal moves",
    why_triggered_now:
      "Triggered by lowest risk score in universe (8), stable trends. Broad index diversification.",
    suggested_action:
      "No action required. Core portfolio holding with lowest risk profile.",
    next_review: "Next scheduled review: Monday 2026-03-23 market open",
  },
  QQQ: {
    ticker: "QQQ",
    protocol: "normal",
    label: "Normal Monitoring",
    trigger_condition:
      "Risk score < 40, risk trend stable, no abnormal moves",
    why_triggered_now:
      "Triggered by low score (15), stable trends. Tech concentration is structural, not event-driven.",
    suggested_action:
      "Continue standard monitoring. Tech earnings season may temporarily increase volatility.",
    next_review: "Next scheduled review: Monday 2026-03-23 market open",
  },
  COST: {
    ticker: "COST",
    protocol: "normal",
    label: "Normal Monitoring",
    trigger_condition:
      "Risk score < 40, risk trend stable, no abnormal moves, no high-importance bearish events",
    why_triggered_now:
      "Triggered by low score (12), stable trends, zero negative news. Defensive quality profile.",
    suggested_action:
      "No action required. Continue standard monitoring cadence.",
    next_review: "Next scheduled review: Monday 2026-03-23 market open",
  },
  KO: {
    ticker: "KO",
    protocol: "normal",
    label: "Normal Monitoring",
    trigger_condition:
      "Risk score < 40, risk trend stable, no abnormal moves, no high-importance bearish events",
    why_triggered_now:
      "Triggered by low score (10), stable trends, zero negative news. Dividend aristocrat stability.",
    suggested_action:
      "No action required. Income-focused holding with minimal risk.",
    next_review: "Next scheduled review: Monday 2026-03-23 market open",
  },
  SOXL: {
    ticker: "SOXL",
    protocol: "elevated",
    label: "Elevated Risk Monitoring",
    trigger_condition:
      "Risk score ≥ 70 OR risk trend rising on 7D OR structural leverage risk",
    why_triggered_now:
      "Triggered by high score (75), rising 7D trend, and structural 3x leverage risk. Volatility is inherent to the product.",
    suggested_action:
      "Review holding period — leveraged ETFs are designed for single-day exposure. Multi-day holding creates compounding decay. Ensure position size is appropriate for speculative allocation.",
    next_review: "Next review: Daily given leverage risk",
  },
  ARM: {
    ticker: "ARM",
    protocol: "event_driven",
    label: "Event-Driven Watch",
    trigger_condition:
      "Upcoming earnings within 7 days OR high-importance event with potential to shift risk profile",
    why_triggered_now:
      "Upcoming earnings (Thu 2026-03-26) within event-watch threshold. At 80x forward earnings, guidance sensitivity is extreme.",
    suggested_action:
      "Review position sizing before earnings. Valuation premium means any guidance miss could trigger 15-20% drawdown. v9 licensing growth rate will be the key metric.",
    next_review: "Before earnings: Thu 2026-03-26 pre-market",
  },
  AMZN: {
    ticker: "AMZN",
    protocol: "normal",
    label: "Normal Monitoring",
    trigger_condition:
      "Risk score < 40, risk trend stable, no abnormal moves, no high-importance bearish events",
    why_triggered_now:
      "Triggered by low score (20), stable trends, zero negative news. Diversified business model provides stability.",
    suggested_action:
      "Continue standard monitoring. Earnings in April — will shift to event_driven closer to date.",
    next_review: "Next scheduled review: Monday 2026-03-23 market open",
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
  SMCI: {
    ticker: "SMCI",
    changes: [
      {
        type: "news_event",
        description:
          "10-K filing delayed again — high-importance bearish, raises Nasdaq delisting risk",
        date: "2026-03-15",
        impact: "negative",
      },
      {
        type: "regulatory",
        description:
          "SEC opened formal inquiry into financial reporting — high-importance bearish, elevates legal risk beyond informal review",
        date: "2026-03-14",
        impact: "negative",
      },
      {
        type: "price_move",
        description:
          "5D price decline of -8.5%, 1D drop of -4.2% — abnormal move flag triggered. Stock down 55.8% over 1Y.",
        date: "2026-03-16",
        impact: "negative",
      },
      {
        type: "volatility",
        description:
          "Short-term vol shift surged to +18%, highest in coverage universe. 1Y volatility at 72%.",
        date: "2026-03-16",
        impact: "negative",
      },
      {
        type: "risk_score",
        description:
          "Risk score surged from 72 to 85 (+13 points in 7 days). Highest score in coverage universe.",
        date: "2026-03-16",
        impact: "negative",
      },
    ],
    summary:
      "Risk score +13 to 85. SEC inquiry + filing delay create governance crisis. Abnormal move active, vol shift at +18%. Highest risk in universe.",
  },
  AMD: {
    ticker: "AMD",
    changes: [
      {
        type: "news_event",
        description:
          "MI350 AI accelerator benchmarks rival NVIDIA in inference — high-importance bullish competitive signal",
        date: "2026-03-15",
        impact: "positive",
      },
      {
        type: "news_event",
        description:
          "$2B cloud data center contract win — high-importance bullish demand validation",
        date: "2026-03-14",
        impact: "positive",
      },
      {
        type: "regulatory",
        description:
          "New US export restrictions may limit China chip sales — medium-importance bearish geopolitical risk",
        date: "2026-03-13",
        impact: "negative",
      },
      {
        type: "risk_score",
        description:
          "Risk score rose from 40 to 45 (+5 points in 7 days) on export restriction headline",
        date: "2026-03-16",
        impact: "negative",
      },
    ],
    summary:
      "Mixed week. Strong product wins offset by China export risk. Risk score +5 to 45. Earnings on Mar 25 add event risk.",
  },
  ARM: {
    ticker: "ARM",
    changes: [
      {
        type: "news_event",
        description:
          "AI edge computing partnerships expanded with major device makers — high-importance bullish",
        date: "2026-03-15",
        impact: "positive",
      },
      {
        type: "news_event",
        description:
          "Licensing revenue surged 35% on v9 architecture adoption — high-importance bullish revenue acceleration",
        date: "2026-03-14",
        impact: "positive",
      },
      {
        type: "analyst",
        description:
          "Valuation debate at 80x forward earnings — medium-importance bearish, creates headline risk",
        date: "2026-03-13",
        impact: "negative",
      },
      {
        type: "risk_score",
        description:
          "Risk score stable at 42. 30D trend improved from 50 to 42 as licensing growth reduced uncertainty.",
        date: "2026-03-16",
        impact: "positive",
      },
    ],
    summary:
      "Positive week. Strong licensing and partnership momentum. 30D risk improving. Earnings Thu Mar 26 is the key upcoming event.",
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
  SMCI: [
    {
      ticker: "SMCI",
      signal_type: "overnight_gap",
      label: "Overnight Governance Risk",
      description:
        "SMCI has abnormal move flag active with +18% vol shift. SEC inquiry developments or accounting restatement news could break outside trading hours.",
      urgency: "high",
      deadline: "2026-03-18T13:30:00Z",
      why_now:
        "Abnormal move flag active. Risk score 85 (highest in universe). SEC inquiry is active and could produce overnight headlines. Filing deadline extension on Mar 31.",
    },
    {
      ticker: "SMCI",
      signal_type: "before_close",
      label: "Pre-Close Position Review",
      description:
        "Review SMCI exposure before close. Stock down 4.2% today, 8.5% over 5 days. Governance risk is unresolved.",
      urgency: "high",
      deadline: "2026-03-17T19:45:00Z",
      why_now:
        "Highest risk score in universe (85). SEC inquiry active. Holding overnight carries above-normal gap risk.",
    },
  ],
  AMD: [
    {
      ticker: "AMD",
      signal_type: "before_earnings",
      label: "Earnings Wed Mar 25",
      description:
        "AMD Q1 FY2026 earnings report on Wed 2026-03-25. China export restrictions add above-normal guidance uncertainty. Historical post-earnings move: ±8-10%.",
      urgency: "high",
      deadline: "2026-03-25T20:00:00Z",
      why_now:
        "Earnings in 7 trading days. Export restriction headline creates additional guidance risk beyond normal. Review sizing relative to event exposure.",
    },
  ],
  ARM: [
    {
      ticker: "ARM",
      signal_type: "before_earnings",
      label: "Earnings Thu Mar 26",
      description:
        "ARM Q3 FY2026 earnings on Thu 2026-03-26. At 80x forward earnings, guidance sensitivity is extreme. v9 licensing growth rate is the key metric.",
      urgency: "high",
      deadline: "2026-03-26T20:00:00Z",
      why_now:
        "Earnings in 8 trading days. Premium valuation means any guidance miss could trigger 15-20% drawdown. Review position sizing.",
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
  GOOG: [
    {
      ...mockNews.GOOG[0],
      event_tier: "top",
      why_it_matters:
        "AI Search engagement increase directly validates Alphabet's core revenue engine. 15% engagement lift could translate to meaningful ad revenue uplift in coming quarters as advertisers respond to higher user interaction rates.",
    },
    {
      ...mockNews.GOOG[1],
      event_tier: "top",
      why_it_matters:
        "DOJ antitrust remedy phase is the highest-stakes regulatory event for GOOG. Structural remedies (browser choice screen, default search unbundling) could impact $100B+ in annual Search revenue. Timeline extends into 2027.",
    },
    {
      ...mockNews.GOOG[2],
      event_tier: "secondary",
      why_it_matters:
        "Cloud revenue acceleration to $12B run rate narrows the gap with AWS ($25B) and Azure ($18B). Validates Alphabet's multi-cloud AI strategy and reduces Search dependency.",
    },
  ],
  AMD: [
    {
      ...mockNews.AMD[0],
      event_tier: "top",
      why_it_matters:
        "MI350 benchmark parity with NVIDIA in inference is the most important competitive data point for AMD's AI chip strategy. If validated in production, it could break NVIDIA's near-monopoly in data center AI.",
    },
    {
      ...mockNews.AMD[1],
      event_tier: "top",
      why_it_matters:
        "$2B contract win is the largest single data center deal in AMD history. It validates enterprise willingness to adopt AMD for mission-critical AI workloads, not just cost-sensitive deployments.",
    },
    {
      ...mockNews.AMD[2],
      event_tier: "secondary",
      why_it_matters:
        "China export restrictions could reduce AMD's addressable market by 10-15%. However, AMD has been diversifying toward non-China customers. Impact depends on final regulation text.",
    },
  ],
  SMCI: [
    {
      ...mockNews.SMCI[1],
      event_tier: "top",
      why_it_matters:
        "SEC formal inquiry is the most consequential event for SMCI. If accounting irregularities are confirmed, potential outcomes include financial restatement, Nasdaq delisting, or executive liability. This is an existential-level risk.",
    },
    {
      ...mockNews.SMCI[0],
      event_tier: "top",
      why_it_matters:
        "Repeated 10-K filing delay compounds governance concerns. Nasdaq has compliance deadlines — continued delays risk automatic delisting proceedings regardless of SEC inquiry outcome.",
    },
    {
      ...mockNews.SMCI[2],
      event_tier: "secondary",
      why_it_matters:
        "80% YoY server shipment growth shows underlying demand is strong. However, if financial statements require restatement, reported revenue and margins may be unreliable. Fundamentals are overshadowed by governance risk.",
    },
  ],
  ARM: [
    {
      ...mockNews.ARM[0],
      event_tier: "top",
      why_it_matters:
        "Edge AI partnerships expand Arm's total addressable market from $20B (mobile) to $80B+ (mobile + IoT + automotive + data center). This is the key growth narrative for the next 3-5 years.",
    },
    {
      ...mockNews.ARM[1],
      event_tier: "top",
      why_it_matters:
        "35% licensing revenue growth driven by v9 architecture is the single most important fundamental metric. Higher royalty rates per chip directly flow to bottom line given Arm's capital-light model.",
    },
    {
      ...mockNews.ARM[2],
      event_tier: "secondary",
      why_it_matters:
        "At 80x forward earnings, valuation is the primary risk. Any guidance miss at upcoming earnings could trigger a 15-20% correction. Growth must continue at 30%+ to justify premium.",
    },
  ],
  AMZN: [
    {
      ...mockNews.AMZN[0],
      event_tier: "top",
      why_it_matters:
        "AWS reacceleration to 22% growth on AI workloads is the most important metric for AMZN valuation. AWS generates ~65% of operating income. AI-driven growth validates the $100B+ capex investments.",
    },
    {
      ...mockNews.AMZN[1],
      event_tier: "secondary",
      why_it_matters:
        "Third consecutive quarter of retail margin improvement signals sustainable cost discipline, not one-time savings. Operating margin expansion from 2% to 5% in retail is worth ~$15B annually.",
    },
    {
      ...mockNews.AMZN[2],
      event_tier: "secondary",
      why_it_matters:
        "$15B logistics investment strengthens same-day delivery moat but pressures near-term FCF. Market will watch for payback period data in earnings calls.",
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
