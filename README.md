# Stock Watch Agent

AI-powered stock monitoring and risk dashboard for retail investors. Dashboard-first, not chat-first.

> **For research assistance only. Not investment advice.**

## Local Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) after running `npm run dev`.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS (dark fintech theme)
- **State**: React hooks + localStorage persistence
- **Charts**: SVG sparklines (no charting library)

## Routes

| Route | Page | Description |
|---|---|---|
| `/` | Home | Ticker search, example chips, recent viewed, market preview |
| `/stock/[ticker]` | Stock Detail | Header, research summary, news, risk analysis, risk trend, agent status |
| `/watchlist` | Watchlist | Table with filter (risk/trend/sentiment) and sort controls |
| `/compare` | Compare | Side-by-side comparison of 2–5 stocks |
| `/portfolio` | Portfolio | Summary cards, risk distribution, sector aggregation, top alerts, holdings |
| `/settings/alerts` | Alerts | Rule builder, saved rules with toggle/delete, triggered alerts history |

## Product Features

- **Single-stock analysis** — header card, performance metrics, AI research summary
- **News module** — deduplicated, importance-ranked, sentiment-tagged with source and rationale
- **Risk scoring** — rule-based weighted scoring (volatility, drawdown, vol shift, news, abnormal moves)
- **Risk trend** — 7-day and 30-day trend tracking with SVG sparkline
- **Watchlist** — filter by risk level / trend / sentiment, sort by risk / performance / update time
- **Multi-stock comparison** — 11 metrics across 2–5 stocks in a comparison table
- **Portfolio** — summary panel, risk distribution bar, sector aggregation with watch flags, top alerts
- **Alert rules** — 5 rule types, scope (stock/portfolio/sector), threshold config, triggered history
- **Agent status panel** — visual orchestration of News / Financial / Quant / Orchestrator agents

## Mock Data Coverage

All data in `src/data/mock.ts`. Covers 5 tickers:

| Ticker | Company | Sector | Risk Level |
|---|---|---|---|
| AAPL | Apple Inc. | Technology | Low (25) |
| NVDA | NVIDIA Corporation | Technology | Medium (48) |
| TSLA | Tesla, Inc. | Consumer Discretionary | High (78) |
| MSFT | Microsoft Corporation | Technology | Low (18) |
| META | Meta Platforms, Inc. | Communication Services | Medium (52) |

Mock data includes:
- 5 `StockQuote` records with realistic prices and performance
- 25 `NewsItem` records (5 per ticker) with sentiment, importance, rationale
- 5 `RiskProfile` records with full risk metrics and trend data
- 5 `ResearchSummary` records with 4-section AI summaries
- 5 `WatchlistItem` records
- 5 `PortfolioHolding` records (equal-weight default)
- 5 `AlertRule` records across different rule types
- 3 `TriggeredAlert` history records
- 5 sparkline datasets (7 data points each)

## Future API Integration Points

Each service file in `src/services/` has async signatures ready for real API replacement:

| Service | File | Replace With |
|---|---|---|
| Stock quotes & company info | `services/stockService.ts` | Market data API (Alpha Vantage, Polygon, Yahoo Finance) |
| News fetch + classification | `services/newsService.ts` | News API + LLM for sentiment/importance/rationale |
| Risk computation | `services/riskService.ts` | Compute from real price history via Quant Agent |
| Research summary generation | `services/stockService.ts` | LLM-generated structured summary |
| Portfolio aggregation | `services/portfolioService.ts` | Already computes from holdings — wire to real risk data |
| Alert rules CRUD | `services/alertService.ts` | Backend database + notification delivery |
| Agent orchestration | `services/orchestrator.ts` | Real multi-agent dispatch with actual API calls |
| Risk scoring logic | `lib/riskScoring.ts` | Already implemented as pure functions — feed real inputs |

## Architecture

```
Multi-Agent Workflow (per stock detail request):

  User Request
       │
  Orchestrator Agent ─── validates ticker
       │
       ├── Financial Agent ─── quote + company info + research summary
       │
       ├── News Agent ─── fetch → deduplicate → rank → classify sentiment
       │
       └── Quant Agent ─── volatility + drawdown + vol shift → risk score + trend
       │
  Orchestrator Agent ─── aggregate → validate → deliver StockPagePayload
```

## Deployment

The project is configured for **static export** (`output: "export"` in `next.config.js`). After `npm run build`, the `out/` directory contains a fully static site deployable to any static host.

### Vercel (recommended)

```bash
# Option 1: CLI deploy
npm i -g vercel
vercel

# Option 2: Connect GitHub repo
# 1. Push to GitHub
# 2. Import at https://vercel.com/new
# 3. Framework preset: Next.js (auto-detected)
# 4. Deploy
```

### Netlify

```bash
# Option 1: CLI deploy
npm i -g netlify-cli
npm run build
netlify deploy --prod --dir=out

# Option 2: Connect GitHub repo
# 1. Push to GitHub
# 2. Import at https://app.netlify.com/start
# 3. Build command: npm run build
# 4. Publish directory: out
# 5. Deploy
```

### GitHub Pages

```bash
npm run build
# Push out/ contents to gh-pages branch, or use GitHub Actions
```

### Any static host (S3, Cloudflare Pages, etc.)

```bash
npm run build
# Upload the out/ directory
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
├── components/
│   ├── alerts/             # AlertRuleBuilder
│   ├── agents/             # AgentStatusPanel
│   ├── badges/             # RiskBadge, TrendBadge, SentimentBadge, ImportanceBadge
│   ├── cards/              # MetricCard, SectionCard, ResearchSummaryCard
│   ├── compare/            # CompareTable
│   ├── layout/             # Navbar, Sidebar, DisclaimerBanner
│   ├── portfolio/          # PortfolioRiskPanel, SectorAggregationTable, PortfolioTable
│   ├── shared/             # StateWrapper, SearchInput, TickerChip
│   ├── stock/              # StockHeaderCard, NewsList, RiskModule, RiskTrendModule
│   └── watchlist/          # WatchlistTable
├── data/mock.ts            # All mock data
├── hooks/                  # useStockData, useWatchlist, usePortfolio, useAlerts
├── lib/riskScoring.ts      # Rule-based risk scoring pure functions
├── services/               # Service layer (async, API-ready signatures)
├── stores/                 # Reserved for global state (Zustand etc.)
└── types/index.ts          # All TypeScript interfaces and union types
```
