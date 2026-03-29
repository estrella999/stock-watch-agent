import type { ResearchBrief } from "@/types";

export const mockResearchBriefs: Record<string, ResearchBrief> = {
  AAPL: {
    ticker: "AAPL",
    thesis:
      "Apple is in a stable monitoring phase with a positive near-term catalyst (Spring product event) offset by moderate EU regulatory headwinds. Risk profile is low and trending stable, supported by strong Services momentum.",
    what_changed_summary:
      "Risk score moved from 20 to 22 over 7 days — minimal shift. The primary driver was a minor uptick in EU regulatory noise (App Store compliance review). Services revenue hit a new record, partially offsetting the regulatory concern.",
    risks: [
      {
        statement: "EU regulatory scrutiny creates recurring compliance cost risk",
        evidence: [
          "EU App Store compliance review opened Mar 14",
          "Prior EU fines totaling $1.8B absorbed without material margin impact",
          "New Digital Markets Act enforcement cycle beginning Q2 2026",
        ],
        confidence: "medium",
      },
      {
        statement: "China market softness could pressure hardware revenue",
        evidence: [
          "iPhone shipments in China declined 3% YoY in Q1 2026",
          "Local competitors (Huawei, Xiaomi) gaining share in premium segment",
        ],
        confidence: "low",
      },
    ],
    catalysts: [
      {
        statement: "Spring event could trigger AI-driven upgrade supercycle",
        evidence: [
          "Spring product event scheduled for next week",
          "Apple Intelligence features expanding to 3 new device categories",
          "Analyst consensus: 8-12% iPhone unit growth if AI features resonate",
        ],
        confidence: "medium",
      },
      {
        statement: "Services margin expansion continues to accelerate",
        evidence: [
          "Services revenue hit all-time high in latest quarter",
          "Services gross margin above 70% — highest in company history",
          "Recurring revenue base now exceeds 1B paid subscriptions",
        ],
        confidence: "high",
      },
    ],
    overall_confidence: "high",
    human_review_suggested: false,
  },

  NVDA: {
    ticker: "NVDA",
    thesis:
      "NVIDIA's core demand thesis remains intact — AI infrastructure spending is accelerating and Blackwell production is ahead of schedule. The tension is between strong underlying momentum and concentrated binary risk from earnings, where historical post-report moves of ±8-15% could materially reprice the stock in either direction.",
    what_changed_summary:
      "Risk score stable at 48. 5-day performance +5.67% suggests pre-earnings positioning. Volatility shift of +0.06 indicates market pricing higher near-term uncertainty.",
    risks: [
      {
        statement: "Post-earnings gap risk is elevated given historical volatility",
        evidence: [
          "Earnings report in 2 trading days (Thu 2026-03-19)",
          "Historical post-earnings move: ±8-15% in last 6 quarters",
          "Options market pricing ±10.2% implied move",
          "Short-term vol shift +0.06 above baseline",
        ],
        confidence: "high",
      },
      {
        statement: "AI capex cycle deceleration could compress valuation",
        evidence: [
          "3 hyperscaler CFOs flagged capex efficiency reviews in Q4 calls",
          "NVDA trades at 35x forward earnings — pricing sustained growth",
        ],
        confidence: "low",
      },
    ],
    catalysts: [
      {
        statement: "Data center revenue guidance could exceed consensus",
        evidence: [
          "Blackwell architecture production ramping ahead of schedule",
          "2 major cloud providers announced expanded NVDA partnerships this month",
          "Consensus data center estimate may be 5-8% below internal trajectory",
        ],
        confidence: "medium",
      },
    ],
    overall_confidence: "medium",
    human_review_suggested: true,
    check_summary: "Review position sizing before earnings — event outcome could materially shift the score.",
  },

  TSLA: {
    ticker: "TSLA",
    thesis:
      "Tesla is in an elevated-risk phase driven by converging governance and competitive headwinds. Risk score jumped 65→78 in 7 days with 2 top-tier bearish events and abnormal price action requiring attention.",
    what_changed_summary:
      "Risk score surged from 65 to 78 in 7 days — the largest shift in the current portfolio. Q1 delivery miss and SEC inquiry combined with a -3.18% single-day drop and -6.42% 5-day decline to push the risk profile into high territory.",
    risks: [
      {
        statement: "Regulatory and governance pressure from multiple fronts",
        evidence: [
          "SEC inquiry into Musk social media disclosures (Mar 14)",
          "Q1 deliveries missed estimates — demand weakness signal (Mar 15)",
          "Risk score +13 points in 7 days (65→78)",
          "4 negative news items, 2 high-importance bearish",
        ],
        confidence: "high",
      },
      {
        statement: "Price momentum breakdown signals potential trend reversal",
        evidence: [
          "1-day return -3.18%, 5-day -6.42%, 1-month -12.55%",
          "Abnormal move flag triggered",
          "Short-term vol shift +12% — highest in portfolio",
        ],
        confidence: "high",
      },
    ],
    catalysts: [
      {
        statement: "Robotaxi regulatory progress could shift narrative",
        evidence: [
          "Pending NHTSA autonomous vehicle framework review",
          "FSD V13 showing improved safety metrics in limited testing",
        ],
        confidence: "low",
      },
    ],
    overall_confidence: "medium",
    human_review_suggested: true,
    check_summary: "Assess whether governance and delivery headwinds are stabilizing or accelerating.",
  },

  MSFT: {
    ticker: "MSFT",
    thesis:
      "Microsoft is in a low-risk stable phase with broad diversification across cloud, enterprise software, and AI. No major negative shift in the recent period — 30D risk trend is improving and key growth drivers are intact. Routine monitoring remains sufficient outside the pending FTC weekend watchpoint.",
    what_changed_summary:
      "Risk score unchanged at 18 over 7 days. Minor positive movement: Azure revenue growth accelerated for the second consecutive quarter. No negative signals detected. All monitoring indicators within normal range.",
    risks: [
      {
        statement: "Antitrust scrutiny on cloud bundling could create regulatory drag",
        evidence: [
          "FTC cloud market study ongoing since Q4 2025",
          "EU Digital Markets Act compliance audit scheduled for Q2 2026",
        ],
        confidence: "low",
      },
    ],
    catalysts: [
      {
        statement: "Copilot enterprise adoption reaching inflection point",
        evidence: [
          "Copilot revenue grew 40% QoQ in latest earnings",
          "Fortune 500 adoption rate exceeded 60%",
          "Average seat expansion of 3.2x within 6 months of initial deployment",
        ],
        confidence: "high",
      },
      {
        statement: "Azure AI services driving cloud revenue acceleration",
        evidence: [
          "Azure growth re-accelerated to 33% YoY (from 29% prior quarter)",
          "AI services now 12% of Azure revenue, up from 6% a year ago",
        ],
        confidence: "high",
      },
    ],
    overall_confidence: "high",
    human_review_suggested: false,
  },

  META: {
    ticker: "META",
    thesis:
      "Meta is navigating a medium-risk period driven by a significant EU regulatory fine and ongoing privacy scrutiny. The underlying business remains strong with advertising revenue growth, but the regulatory overhang creates near-term uncertainty.",
    what_changed_summary:
      "Risk score increased from 44 to 52 over 7 days, primarily driven by the EU privacy fine ($1.2B) and subsequent regulatory commentary. Risk trend shifted from stable to rising. The advertising business fundamentals remain intact with 22% YoY growth.",
    risks: [
      {
        statement: "EU privacy enforcement creates ongoing regulatory and financial risk",
        evidence: [
          "EU privacy fine of $1.2B announced Mar 13",
          "Appeal process could take 12-18 months",
          "Additional EU member state actions possible",
          "Risk score +8 points in 7 days",
        ],
        confidence: "high",
      },
      {
        statement: "Reality Labs losses could face increased investor scrutiny",
        evidence: [
          "Reality Labs operating loss $4.6B in latest quarter",
          "2 analyst downgrades citing metaverse spending concerns this month",
        ],
        confidence: "medium",
      },
    ],
    catalysts: [
      {
        statement: "AI-driven advertising targeting improvements expanding margins",
        evidence: [
          "Ad revenue per user up 18% YoY",
          "Advantage+ AI campaigns now 35% of total ad spend",
          "Advertiser retention rate at 5-year high",
        ],
        confidence: "high",
      },
    ],
    overall_confidence: "medium",
    human_review_suggested: true,
    check_summary: "Monitor EU follow-up actions and whether positive product signals offset the regulatory overhang.",
  },

  GOOG: {
    ticker: "GOOG",
    thesis:
      "Alphabet remains a low-risk core holding anchored by search monopoly economics and accelerating Cloud/AI revenue. The primary headwind is the DOJ antitrust remedy phase, which could force structural changes to default search distribution — but timeline extends into 2027+ and financial impact remains speculative.",
    what_changed_summary:
      "Risk score steady at 25 over 7 days. Google Cloud revenue growth re-accelerated to 30% YoY, offsetting minor negative sentiment from the ongoing DOJ remedy hearings. No abnormal price action detected.",
    risks: [
      {
        statement: "DOJ antitrust remedies could disrupt default search distribution revenue",
        evidence: [
          "DOJ remedy phase hearings ongoing since Q1 2026",
          "Potential loss of Apple default search deal worth ~$20B/year",
          "Remedy implementation timeline extends to 2027 at earliest",
        ],
        confidence: "medium",
      },
    ],
    catalysts: [
      {
        statement: "Google Cloud and Gemini AI adoption driving revenue diversification",
        evidence: [
          "Google Cloud revenue grew 30% YoY in latest quarter",
          "Gemini API calls up 5x QoQ across enterprise customers",
          "Cloud operating margin turned positive for third consecutive quarter",
        ],
        confidence: "high",
      },
      {
        statement: "YouTube advertising and subscriptions creating durable growth engine",
        evidence: [
          "YouTube ad revenue up 16% YoY",
          "YouTube Premium/Music subscribers exceeded 120M globally",
        ],
        confidence: "high",
      },
    ],
    overall_confidence: "high",
    human_review_suggested: false,
  },

  AMD: {
    ticker: "AMD",
    thesis:
      "AMD is in a medium-risk phase balancing strong AI GPU momentum against intense competitive pressure from NVIDIA. The MI300X ramp is progressing but market share gains are slower than bulls expected. Upcoming earnings will be a key catalyst to validate the AI revenue trajectory.",
    what_changed_summary:
      "Risk score moved from 38 to 42 over 7 days. Mixed signals: MI300X shipments grew but fell short of elevated buy-side expectations. NVIDIA's Blackwell ramp intensifies competitive pressure. Earnings report approaching in 10 days.",
    risks: [
      {
        statement: "NVIDIA's Blackwell ramp could limit AMD's AI GPU market share gains",
        evidence: [
          "NVIDIA Blackwell production ahead of schedule with superior benchmark results",
          "AMD MI300X share of AI accelerator market ~12%, below 15% target",
          "Two hyperscaler procurement reviews favored NVIDIA for next cycle",
        ],
        confidence: "medium",
      },
      {
        statement: "Earnings expectations elevated — miss risk above average",
        evidence: [
          "Earnings report in ~10 trading days",
          "Consensus AI revenue estimate revised up 20% in last 60 days",
          "Options implying ±9% post-earnings move",
        ],
        confidence: "medium",
      },
    ],
    catalysts: [
      {
        statement: "MI350X next-gen launch could reset competitive narrative",
        evidence: [
          "MI350X sampling to key customers in Q2 2026",
          "Early benchmark leaks show 40% performance improvement over MI300X",
          "3 design wins pending with tier-2 cloud providers",
        ],
        confidence: "medium",
      },
    ],
    overall_confidence: "medium",
    human_review_suggested: true,
    check_summary: "Review position sizing ahead of earnings — competitive dynamics are fluid.",
  },

  SMCI: {
    ticker: "SMCI",
    thesis:
      "Super Micro is in a high-risk phase dominated by unresolved governance and accounting concerns. While AI server demand provides strong revenue tailwinds, the delayed 10-K filing and auditor transition create material uncertainty that could result in delisting risk or forced restatement.",
    what_changed_summary:
      "Risk score elevated at 82 and rising. The company missed its extended 10-K filing deadline and announced a second auditor transition in 12 months. Short interest surged to 18% of float. Despite this, revenue growth remains >100% YoY driven by AI server demand.",
    risks: [
      {
        statement: "Accounting and governance crisis creates existential regulatory risk",
        evidence: [
          "10-K filing delayed beyond extended deadline",
          "Second auditor change in 12 months (Ernst & Young → BDO)",
          "DOJ preliminary inquiry reported by multiple outlets",
          "Nasdaq compliance notice issued — delisting timeline active",
        ],
        confidence: "high",
      },
      {
        statement: "Short seller pressure and institutional exodus compressing valuation",
        evidence: [
          "Short interest at 18% of float, up from 8% three months ago",
          "3 major institutional holders reduced positions by >50% in latest 13F filings",
          "Stock down 40% from 52-week high despite revenue growth",
        ],
        confidence: "high",
      },
    ],
    catalysts: [
      {
        statement: "AI server demand could stabilize revenue if governance resolves",
        evidence: [
          "Revenue grew 110% YoY in latest reported quarter",
          "Backlog reportedly exceeds $15B across hyperscaler customers",
        ],
        confidence: "low",
      },
    ],
    overall_confidence: "low",
    human_review_suggested: true,
    check_summary: "Governance resolution is binary — monitor filing status and Nasdaq compliance timeline closely.",
  },

  ARM: {
    ticker: "ARM",
    thesis:
      "ARM Holdings is in a medium-risk growth phase with strong IP licensing tailwinds from AI edge computing, but trades at a premium valuation that leaves limited margin for error. The transition from royalty to higher-value compute subsystem licensing is progressing but execution risk remains.",
    what_changed_summary:
      "Risk score at 45, stable over 7 days. Positive data point: Armv9 adoption rate reached 25% of new chip designs, accelerating royalty per unit growth. Offset by high valuation (80x forward P/E) creating sensitivity to any guidance miss.",
    risks: [
      {
        statement: "Premium valuation creates elevated downside risk on any execution miss",
        evidence: [
          "Trading at ~80x forward P/E — highest in semiconductor peer group",
          "Revenue must grow >25% annually to justify current multiple",
          "Comparable IP licensing companies trade at 30-40x forward P/E",
        ],
        confidence: "medium",
      },
      {
        statement: "China licensing restrictions could limit addressable market",
        evidence: [
          "Arm China (independent entity) contributes ~20% of royalty revenue",
          "US-China tech restrictions may further limit high-end IP licensing",
        ],
        confidence: "low",
      },
    ],
    catalysts: [
      {
        statement: "Armv9 adoption driving royalty-per-unit uplift across mobile and data center",
        evidence: [
          "Armv9 adoption reached 25% of new chip designs, up from 15% last quarter",
          "Armv9 royalty rate 2x higher than Armv8 per unit",
          "Data center CPU market share growing via Neoverse platform",
        ],
        confidence: "high",
      },
    ],
    overall_confidence: "medium",
    human_review_suggested: false,
  },

  VOO: {
    ticker: "VOO",
    thesis:
      "VOO (S&P 500 index ETF) is a low-risk core holding providing broad US large-cap equity exposure. The primary structural concern is increasing market concentration in top-10 holdings, but this is a well-understood feature of cap-weighted indexing rather than an emerging risk.",
    what_changed_summary:
      "Risk score stable at 15. S&P 500 up 2.1% over 30 days with low realized volatility. Top-10 concentration at 35% of index weight — elevated but within historical range for the current market cycle.",
    risks: [
      {
        statement: "Market concentration in mega-cap tech creates correlated drawdown risk",
        evidence: [
          "Top-10 holdings represent 35% of index weight",
          "Magnificent 7 stocks account for ~30% of S&P 500 market cap",
          "A coordinated tech selloff could drive outsized index decline",
        ],
        confidence: "low",
      },
    ],
    catalysts: [
      {
        statement: "Broad earnings growth supporting index-level appreciation",
        evidence: [
          "S&P 500 earnings growth 12% YoY in latest quarter",
          "Breadth improving — 65% of constituents above 200-day moving average",
          "Forward P/E at 21x — slightly above 10-year average but supported by growth",
        ],
        confidence: "high",
      },
    ],
    overall_confidence: "high",
    human_review_suggested: false,
  },

  QQQ: {
    ticker: "QQQ",
    thesis:
      "QQQ (Nasdaq-100 index ETF) is a low-to-medium risk holding with higher growth exposure than VOO but greater concentration in technology. Performance is closely tied to AI/cloud spending cycles and mega-cap tech earnings momentum.",
    what_changed_summary:
      "Risk score at 22, stable. Nasdaq-100 outperforming S&P 500 by 3% over 30 days, driven by AI-related holdings. Concentration risk is higher than VOO with top-10 at 52% of index weight.",
    risks: [
      {
        statement: "Heavy tech concentration amplifies sector-specific drawdown risk",
        evidence: [
          "Top-10 holdings represent 52% of Nasdaq-100 weight",
          "Technology sector weight exceeds 60% of index",
          "Correlation among top holdings elevated at 0.72 average pairwise",
        ],
        confidence: "medium",
      },
    ],
    catalysts: [
      {
        statement: "AI infrastructure spending cycle benefiting majority of top holdings",
        evidence: [
          "7 of top-10 holdings directly benefit from AI capex cycle",
          "Nasdaq-100 earnings growth 18% YoY — outpacing S&P 500",
          "Multiple expansion supported by accelerating revenue growth",
        ],
        confidence: "high",
      },
    ],
    overall_confidence: "high",
    human_review_suggested: false,
  },

  COST: {
    ticker: "COST",
    thesis:
      "Costco is a low-risk defensive holding with exceptional membership renewal rates and consistent same-store sales growth. The stock trades at a premium valuation reflecting its quality, but the business model provides reliable through-cycle performance.",
    what_changed_summary:
      "Risk score at 12, unchanged. Membership renewal rate at 93.4% — near all-time high. Same-store sales growth of 6.8% beat consensus by 80bps. No negative signals detected in monitoring period.",
    risks: [
      {
        statement: "Premium valuation limits upside and creates sensitivity to growth deceleration",
        evidence: [
          "Trading at ~52x forward P/E — historically high even for Costco",
          "Consensus expects 8-10% EPS growth, but multiple expansion unlikely from current levels",
        ],
        confidence: "low",
      },
    ],
    catalysts: [
      {
        statement: "Membership fee increase and e-commerce growth expanding margins",
        evidence: [
          "Membership fee increase took effect Q1 2026 — first in 7 years",
          "E-commerce sales growing 18% YoY with improving unit economics",
          "International expansion adding 25 new warehouses this fiscal year",
        ],
        confidence: "high",
      },
    ],
    overall_confidence: "high",
    human_review_suggested: false,
  },

  KO: {
    ticker: "KO",
    thesis:
      "Coca-Cola is a low-risk defensive holding providing stability and dividend income. The business benefits from global pricing power and brand durability. Currency headwinds are the primary near-term concern but are largely priced in at current levels.",
    what_changed_summary:
      "Risk score at 14, stable. Organic revenue growth of 11% exceeded expectations driven by pricing power across emerging markets. FX headwinds reduced reported growth to 3% but were in line with guidance.",
    risks: [
      {
        statement: "Strong dollar environment creates persistent FX translation headwinds",
        evidence: [
          "USD strength reducing reported revenue growth by ~8 percentage points",
          "60% of revenue generated outside the US",
          "FX hedging program covers only ~50% of exposure over next 12 months",
        ],
        confidence: "medium",
      },
    ],
    catalysts: [
      {
        statement: "Pricing power and emerging market volume growth sustaining organic momentum",
        evidence: [
          "Organic revenue growth 11% — 5th consecutive quarter above 10%",
          "Price/mix contributing 9%, volume contributing 2%",
          "India and Southeast Asia volumes growing double digits",
        ],
        confidence: "high",
      },
    ],
    overall_confidence: "high",
    human_review_suggested: false,
  },

  SOXL: {
    ticker: "SOXL",
    thesis:
      "SOXL (3x leveraged semiconductor ETF) is a high-risk tactical position subject to daily compounding decay and extreme volatility. Suitable only for short-term directional bets on the semiconductor cycle. The current AI capex supercycle provides tailwinds but leveraged decay makes long-term holding destructive to capital.",
    what_changed_summary:
      "Risk score at 85, elevated. 30-day return of +18% reflects leveraged upside from semiconductor rally, but daily volatility of 4.2% means compounding decay is actively eroding long-term value. Tracking error vs. 3x daily SOX index is within normal range.",
    risks: [
      {
        statement: "Leveraged daily reset causes structural decay in volatile or sideways markets",
        evidence: [
          "3x daily leverage means a -33% drawdown on any -11% single-day SOX decline",
          "Historical annualized decay of 8-15% in sideways markets",
          "Holding period beyond 1-2 weeks significantly increases tracking error",
        ],
        confidence: "high",
      },
      {
        statement: "Semiconductor cycle peak risk could trigger sharp leveraged drawdown",
        evidence: [
          "SOX index near all-time highs — cycle peak indicators mixed",
          "Memory pricing showing early signs of flattening after 18-month upcycle",
          "A 20% SOX correction would translate to ~50-60% SOXL drawdown",
        ],
        confidence: "medium",
      },
    ],
    catalysts: [
      {
        statement: "AI capex cycle continuation could drive further semiconductor gains",
        evidence: [
          "Hyperscaler capex growing 35% YoY with no deceleration signal",
          "TSMC fab utilization above 95% — demand exceeding supply",
        ],
        confidence: "medium",
      },
    ],
    overall_confidence: "low",
    human_review_suggested: true,
    check_summary: "Assess holding period and consider trimming — leveraged decay accelerates in volatile regimes.",
  },

  AMZN: {
    ticker: "AMZN",
    thesis:
      "Amazon is a low-risk holding with dual growth engines in AWS cloud and retail efficiency improvements. AWS re-acceleration and operating margin expansion are driving a favorable risk-reward profile. No material negative signals in the current monitoring period.",
    what_changed_summary:
      "Risk score at 20, stable. AWS revenue growth re-accelerated to 19% YoY (from 13% trough). North America retail operating margin reached 6.2% — highest in company history. Free cash flow generation improving significantly.",
    risks: [
      {
        statement: "FTC antitrust case creates long-tail regulatory uncertainty",
        evidence: [
          "FTC v. Amazon antitrust trial scheduled for Q4 2026",
          "Potential remedies include marketplace structural separation",
          "Legal costs estimated at $500M+ over trial period",
        ],
        confidence: "low",
      },
    ],
    catalysts: [
      {
        statement: "AWS re-acceleration and AI services driving cloud growth inflection",
        evidence: [
          "AWS revenue growth 19% YoY, up from 13% trough 3 quarters ago",
          "AWS AI services (Bedrock, SageMaker) growing triple digits",
          "AWS backlog exceeded $160B — highest ever",
        ],
        confidence: "high",
      },
      {
        statement: "Retail margin expansion creating significant operating leverage",
        evidence: [
          "North America retail operating margin 6.2% — up from 1.5% two years ago",
          "Regionalized fulfillment network reducing cost-to-serve by 15%",
          "Same-day/next-day delivery now covers 90% of US Prime members",
        ],
        confidence: "high",
      },
    ],
    overall_confidence: "high",
    human_review_suggested: false,
  },
};
