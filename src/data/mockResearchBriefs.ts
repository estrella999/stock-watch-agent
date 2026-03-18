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
};
