// ── Union types ──────────────────────────────────────────────
export type Sentiment = "bullish" | "bearish" | "neutral";
export type Importance = "high" | "medium" | "low";
export type RiskLevel = "low" | "medium" | "high";
export type RiskTrend = "rising" | "stable" | "falling";
export type AgentStatus = "idle" | "running" | "success" | "error";
export type AlertScope = "stock" | "portfolio" | "sector";
export type AlertRuleType =
  | "risk_high"
  | "risk_rising"
  | "daily_drop"
  | "bearish_news_count"
  | "high_importance_bearish_news";

// ── Monitor (unified missions + alerts) ─────────────────────

export type MonitorSignalType = "risk_up" | "event_window" | "abnormal_volatility" | "any_change";
export type MonitorThresholdType = "daily_drop_pct" | "bearish_news_count" | "risk_score";
export type MonitorProfile = "watch_risk" | "earnings" | "big_moves" | "custom";
export type MonitorFrequency = "hourly" | "daily" | "manual";

export interface MonitorSignal {
  type: MonitorSignalType;
}

export interface MonitorThreshold {
  type: MonitorThresholdType;
  op: ">=" | ">" | "<=" | "<";
  value: number;
}

export interface Monitor {
  id: string;
  name: string;
  scope_tickers: string[];
  frequency: MonitorFrequency;
  profile: MonitorProfile;
  signals: MonitorSignal[];
  thresholds: MonitorThreshold[];
  enabled: boolean;
  created_at: string;
  updated_at: string;
}

// ── Core data models ─────────────────────────────────────────

export interface StockQuote {
  ticker: string;
  company_name: string;
  sector: string;
  theme?: string;
  current_price: number;
  perf_1d: number;
  perf_5d: number;
  perf_1m: number;
  perf_1y: number;
  updated_at: string;
  market_cap?: number;   // in billions
  pe_ratio?: number;     // trailing P/E
  eps?: number;          // trailing EPS
}

export interface NewsItem {
  id: string;
  ticker: string;
  title: string;
  source: string;
  url: string;
  published_at: string;
  sentiment: Sentiment;
  importance: Importance;
  rationale: string;
  dedup_group?: string;
}

export interface RiskProfile {
  ticker: string;
  volatility_1y: number;
  max_drawdown_1y: number;
  short_term_vol_shift: number;
  negative_news_count_7d: number;
  high_importance_bearish_news_count_7d: number;
  abnormal_move_flag: boolean;
  risk_level: RiskLevel;
  risk_score: number;
  risk_trend_7d: RiskTrend;
  risk_trend_30d: RiskTrend;
  risk_rationale: string;
  trend_explanation: string;
}

export type ConfidenceLevel = "high" | "medium" | "low";

export interface ResearchSummary {
  ticker: string;
  business_overview: string;
  performance_snapshot: string;
  news_events_summary: string;
  risk_signals_summary: string;
  confidence: ConfidenceLevel;
  confidence_rationale: string;
}

export interface WatchlistItem {
  ticker: string;
  company_name: string;
  sector: string;
  current_price: number;
  perf_1d: number;
  perf_5d: number;
  risk_level: RiskLevel;
  risk_trend: RiskTrend;
  top_news_title: string;
  top_news_sentiment: Sentiment;
  top_news_event_tier?: EventTier;
  last_updated: string;
  /** Upcoming event within ~7 trading days, if any */
  upcoming_event?: { type: EventType; date: string; label: string };
  /** Volume ratio vs 20-day average; >2.0 = abnormal */
  volume_ratio?: number;
  /** 7-day price points for sparkline (normalized close prices) */
  spark_7d?: number[];
  /** Pre-market price change % (shown when session is pre_market) */
  perf_premarket?: number;
  /** After-hours price change % (shown when session is after_hours) */
  perf_afterhours?: number;
}

export interface PortfolioHolding {
  ticker: string;
  weight: number;
}

export interface PortfolioSummary {
  total_stocks: number;
  high_risk_count: number;
  medium_risk_count: number;
  low_risk_count: number;
  average_risk_score: number;
  top_alerts_count: number;
}

export interface SectorAggregation {
  sector: string;
  stock_count: number;
  avg_risk_score: number;
  avg_risk_level: RiskLevel;
  bearish_news_density: number;
  watch_flag: boolean;
}

export interface AlertRule {
  id: string;
  scope: AlertScope;
  target: string;
  rule_type: AlertRuleType;
  threshold_value?: number;
  active: boolean;
  last_triggered_at?: string;
}

export interface TriggeredAlert {
  id: string;
  rule_id: string;
  target: string;
  rule_type: AlertRuleType;
  message: string;
  triggered_at: string;
}

// ── Upcoming Events ─────────────────────────────────────────

export type EventType = "earnings" | "regulatory" | "product" | "macro";

export interface UpcomingEvent {
  type: EventType;
  date: string;
  label: string;
}

// ── Canonical Data Object ───────────────────────────────────

export interface StockCanonical {
  ticker: string;
  company_name: string;
  sector: string;
  theme?: string;
  current_price: number;
  perf_1d: number;
  perf_5d: number;
  perf_1m: number;
  perf_1y: number;
  updated_at: string;
  risk_score: number;
  risk_level: RiskLevel;
  risk_trend_7d: RiskTrend;
  risk_trend_30d: RiskTrend;
  volatility_1y: number;
  max_drawdown_1y: number;
  short_term_vol_shift: number;
  negative_news_count_7d: number;
  high_importance_bearish_news_count_7d: number;
  abnormal_move_flag: boolean;
  news: NewsItem[];
  upcoming_events: UpcomingEvent[];
  investor_context: InvestorContext | null;
  portfolio_weight: number | null;
}

// ── Risk Protocols ──────────────────────────────────────────

export type ProtocolLevel =
  | "normal"
  | "elevated"
  | "weekend_gap"
  | "event_driven";

export interface RiskProtocol {
  ticker: string;
  protocol: ProtocolLevel;
  label: string;
  trigger_condition: string;
  why_triggered_now: string;
  suggested_action: string;
  next_review: string;
}

// ── What Changed (7-day) ────────────────────────────────────

export type ChangeImpact = "positive" | "negative" | "neutral";
export type ChangeType =
  | "risk_score"
  | "news_event"
  | "price_move"
  | "volatility"
  | "regulatory"
  | "analyst";

export interface StockChange {
  type: ChangeType;
  description: string;
  date: string;
  impact: ChangeImpact;
}

export interface WhatChanged7d {
  ticker: string;
  changes: StockChange[];
  summary: string;
}

// ── Time-Sensitive Signals ──────────────────────────────────

export type SignalType =
  | "before_earnings"
  | "before_close"
  | "before_weekend"
  | "overnight_gap";

export type SignalUrgency = "high" | "medium" | "low";

export interface TimeSensitiveSignal {
  ticker: string;
  signal_type: SignalType;
  label: string;
  description: string;
  urgency: SignalUrgency;
  deadline: string;
  why_now: string;
}

// ── Event Prioritization ────────────────────────────────────

export type EventTier = "top" | "secondary" | "background";

export interface PrioritizedNewsItem extends NewsItem {
  event_tier: EventTier;
  why_it_matters: string;
}

// ── Market Stress ───────────────────────────────────────────

export type StressReason =
  | "risk_rising"
  | "abnormal_move"
  | "high_bearish_event"
  | "weekend_exposure"
  | "event_exposure";

export interface MarketStressItem {
  ticker: string;
  company_name: string;
  urgency_score: number; // 0-100, higher = more urgent
  reasons: StressReason[];
  why_now: string;
  risk_level: RiskLevel;
  risk_trend: RiskTrend;
}

// ── Investor Context / Investment Plan ──────────────────────

export type RiskSensitivity = "conservative" | "moderate" | "aggressive";
export type ReviewPlaybook = "daily" | "weekly" | "event_driven";
export type InvestmentHorizon = "short" | "medium" | "long";
export type PlaybookStyle = "event_driven" | "long_term_compounder" | "conservative_monitor";

export interface InvestorContext {
  risk_sensitivity: RiskSensitivity;
  focus_sectors: string[];
  muted_tickers: string[];
  review_playbook: ReviewPlaybook;
  // Investment Plan extensions
  investment_horizon: InvestmentHorizon;
  target_allocations: Record<string, number>; // sector → target %
  max_single_stock_weight: number;
  max_sector_weight: number;
  cash_minimum: number;
  restricted_sectors: string[];
  excluded_tickers: string[];
  playbook_style: PlaybookStyle;
}

// ── Allocation Drift ───────────────────────────────────────

export interface SectorDrift {
  sector: string;
  theme?: string;
  target_pct: number;
  current_pct: number;
  delta: number; // current - target
  tickers: string[];
  breached: boolean;
}

export type RuleBreachType =
  | "single_stock_max"
  | "sector_max"
  | "cash_minimum"
  | "restricted_sector"
  | "excluded_ticker";

export interface RuleBreach {
  type: RuleBreachType;
  label: string;
  detail: string;
  severity: "warning" | "breach";
}

export interface RebalanceSuggestion {
  statement: string;
  evidence: string[];
  confidence: ConfidenceLevel;
  human_review_suggested: boolean;
}

export interface DriftResult {
  sector_drifts: SectorDrift[];
  rule_breaches: RuleBreach[];
  suggestions: RebalanceSuggestion[];
  overall_drift_severity: "none" | "minor" | "material";
  cash_current: number;
  cash_target: number;
}

// ── Research Brief ─────────────────────────────────────────

export interface EvidenceItem {
  statement: string;
  evidence: string[];
  confidence: ConfidenceLevel;
}

export interface ResearchBrief {
  ticker: string;
  thesis: string;
  what_changed_summary: string;
  risks: EvidenceItem[];
  catalysts: EvidenceItem[];
  overall_confidence: ConfidenceLevel;
  human_review_suggested: boolean;
  /** Short user-facing sentence for "What needs checking" in the summary strip. */
  check_summary?: string;
}

// ── Agent & orchestrator ─────────────────────────────────────

export type AgentName =
  | "orchestrator"
  | "financial"
  | "news"
  | "quant"
  | "risk_engine"
  | "alert_evaluator";

export interface AgentRun {
  agent: AgentName;
  status: AgentStatus;
  started_at?: string;
  finished_at?: string;
  error_message?: string;
  input?: string;
  output?: string;
  handoff_condition?: string;
  fallback_behavior?: string;
}

export interface StockPagePayload {
  quote: StockQuote;
  news: NewsItem[];
  risk: RiskProfile;
  research: ResearchSummary;
  agents: AgentRun[];
  risk_protocol: RiskProtocol;
  what_changed_7d: WhatChanged7d;
  time_sensitive_signals: TimeSensitiveSignal[];
  prioritized_news: PrioritizedNewsItem[];
  canonical: StockCanonical;
  research_brief: ResearchBrief | null;
  research_brief_source: "generated" | "cache" | "mock" | "unavailable";
  derived_facts: StockDerivedFacts;
  event_monitoring: EventMonitoringState;
}

// ── Derived Facts ───────────────────────────────────────────

export type MarketSession = "pre_market" | "market_open" | "after_hours" | "weekend";

export interface StockDerivedFacts {
  current_score: number;
  current_level: RiskLevel;
  previous_score_7d: number | null;
  score_delta_7d: number;
  trend_7d: RiskTrend;
  trend_30d: RiskTrend;
  abnormal_move_flag: boolean;
  high_importance_bearish_count_7d: number;
  evaluation_date: string;  // ISO string for serialization
  market_session: MarketSession;
  next_review_text: string;
  active_signal_deadlines: Array<{
    label: string;
    deadline: string;
    urgency: string;
  }>;
  trend_explanation_derived: string;
}

// ── Event Monitoring State ───────────────────────────────────

export interface EventMonitoringState {
  // Event presence
  has_upcoming_event: boolean;
  event_type: EventType | null;
  event_date: string | null;
  event_label: string | null;
  calendar_days_until_event: number | null;
  trading_days_until_event: number | null;

  // Semantic distinctions
  event_within_watch_window: boolean;
  event_is_imminent: boolean;
  event_is_binary: boolean;

  // Signal state (distinct from protocol)
  immediate_signal_active: boolean;
  signal_urgency: SignalUrgency | null;

  // Market session
  market_session: MarketSession;
  market_session_sensitive: boolean;
  is_near_weekend: boolean;

  // Protocol
  protocol_state: ProtocolLevel;

  // Pre-computed deadlines (ISO strings, single source for all modules)
  event_deadline: string | null;
  today_close_deadline: string | null;
  friday_close_deadline: string | null;
  next_open_deadline: string | null;

  // Countdown labels (pre-computed, single source)
  relative_countdown_label: string | null;

  // Review
  next_review_required: boolean;
  next_review_reason: string;
  next_review_date: string;
}

// ── UI state ─────────────────────────────────────────────────

export type PageState = "loading" | "success" | "empty" | "error";
