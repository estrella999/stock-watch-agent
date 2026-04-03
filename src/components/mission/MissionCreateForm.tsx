"use client";

import { useState, useCallback } from "react";
import { useWatchlist } from "@/hooks/useWatchlist";
import { useLocale } from "@/i18n/context";
import type { MonitorProfile } from "@/types";
import TickerAutocomplete from "@/components/shared/TickerAutocomplete";

interface MissionCreateFormProps {
  onCreated: () => void;
  /** Pre-fill a ticker (from stock page "加入监控") */
  defaultTicker?: string;
}

interface ProfileTemplate {
  id: MonitorProfile;
  icon: string;
  signals: string[];
  thresholds: Array<{ type: string; op: string; value: number }>;
}

export default function MissionCreateForm({ onCreated, defaultTicker }: MissionCreateFormProps) {
  const watchlist = useWatchlist();
  const { t, locale } = useLocale();
  const isZh = locale === "zh";

  const TEMPLATES: ProfileTemplate[] = [
    {
      id: "watch_risk",
      icon: "🛡",
      signals: [{ type: "risk_up" }, { type: "abnormal_volatility" }] as any,
      thresholds: [{ type: "risk_score", op: ">=", value: 70 }],
    },
    {
      id: "earnings",
      icon: "📅",
      signals: [{ type: "event_window" }] as any,
      thresholds: [],
    },
    {
      id: "big_moves",
      icon: "📉",
      signals: [{ type: "abnormal_volatility" }] as any,
      thresholds: [
        { type: "daily_drop_pct", op: ">=", value: 3 },
        { type: "bearish_news_count", op: ">=", value: 2 },
      ],
    },
  ];

  const templateLabels: Record<MonitorProfile, { name: string; desc: string }> = {
    watch_risk: {
      name: isZh ? "风险变化监控" : "Risk Change Monitor",
      desc: isZh ? "风险明显上升或异常波动时提醒我" : "Alert when risk rises or abnormal moves detected",
    },
    earnings: {
      name: isZh ? "关键事件监控" : "Key Event Monitor",
      desc: isZh ? "财报前后、重大事件窗口提醒我" : "Alert around earnings and major events",
    },
    big_moves: {
      name: isZh ? "大幅波动监控" : "Big Moves Monitor",
      desc: isZh ? "大跌、大波动、负面消息增多时提醒我" : "Alert on large drops, volatility spikes, or bearish news",
    },
    custom: {
      name: isZh ? "自定义监控" : "Custom Monitor",
      desc: isZh ? "自己设定条件" : "Set your own conditions",
    },
  };

  const [step, setStep] = useState<"template" | "config">(defaultTicker ? "config" : "template");
  const [selectedProfile, setSelectedProfile] = useState<MonitorProfile | null>(null);
  const [name, setName] = useState("");
  const [scopeType, setScopeType] = useState<"custom" | "watchlist">(defaultTicker ? "custom" : "custom");
  const [customTickers, setCustomTickers] = useState<string[]>(defaultTicker ? [defaultTicker] : []);
  const [frequency, setFrequency] = useState("hourly");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Advanced: custom thresholds
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [thresholdDailyDrop, setThresholdDailyDrop] = useState<number | null>(null);
  const [thresholdBearishNews, setThresholdBearishNews] = useState<number | null>(null);
  const [thresholdRiskScore, setThresholdRiskScore] = useState<number | null>(null);

  const selectTemplate = (profile: MonitorProfile) => {
    setSelectedProfile(profile);
    if (profile === "custom") {
      setShowAdvanced(true);
    } else {
      const tpl = TEMPLATES.find((t) => t.id === profile);
      if (tpl) {
        // Pre-fill thresholds from template
        for (const th of tpl.thresholds) {
          if (th.type === "daily_drop_pct") setThresholdDailyDrop(th.value);
          if (th.type === "bearish_news_count") setThresholdBearishNews(th.value);
          if (th.type === "risk_score") setThresholdRiskScore(th.value);
        }
      }
    }
    setStep("config");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Resolve tickers
    let tickers: string[];
    if (scopeType === "watchlist") {
      tickers = watchlist.tickers;
      if (tickers.length === 0) {
        setError(isZh ? "关注列表为空，请先添加关注的股票。" : "Watchlist is empty.");
        return;
      }
    } else {
      tickers = customTickers;
      if (tickers.length === 0) {
        setError(isZh ? "请输入至少一个股票代码。" : "Enter at least one ticker.");
        return;
      }
    }

    // Build signals and thresholds
    const profile = selectedProfile ?? "custom";
    const tpl = TEMPLATES.find((t) => t.id === profile);
    const signals = tpl?.signals ?? [{ type: "any_change" }];
    const thresholds: Array<{ type: string; op: string; value: number }> = [];

    if (thresholdDailyDrop != null && thresholdDailyDrop > 0) {
      thresholds.push({ type: "daily_drop_pct", op: ">=", value: thresholdDailyDrop });
    }
    if (thresholdBearishNews != null && thresholdBearishNews > 0) {
      thresholds.push({ type: "bearish_news_count", op: ">=", value: thresholdBearishNews });
    }
    if (thresholdRiskScore != null && thresholdRiskScore > 0) {
      thresholds.push({ type: "risk_score", op: ">=", value: thresholdRiskScore });
    }

    if (signals.length === 0 && thresholds.length === 0) {
      setError(isZh ? "请至少选择一个提醒条件。" : "Select at least one condition.");
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch("/api/missions/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim() || templateLabels[profile].name + " " + new Date().toLocaleDateString(),
          scope_type: scopeType,
          scope_tickers: tickers,
          signals,
          thresholds,
          frequency,
          profile,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? (isZh ? "创建失败" : "Failed to create"));
        return;
      }

      onCreated();
    } catch (err) {
      setError(err instanceof Error ? err.message : (isZh ? "网络错误" : "Network error"));
    } finally {
      setSubmitting(false);
    }
  };

  // ── Step 1: Template selection ──────────────────────────────
  if (step === "template") {
    return (
      <div className="space-y-2">
        {TEMPLATES.map((tpl) => (
          <button
            key={tpl.id}
            onClick={() => selectTemplate(tpl.id)}
            className="w-full flex items-start gap-3 px-4 py-3 rounded-lg border border-[var(--color-border)] hover:border-[var(--color-primary)]/30 transition-colors text-left"
          >
            <span className="text-lg mt-0.5">{tpl.icon}</span>
            <div>
              <span className="text-sm font-medium text-[var(--color-text)] block">{templateLabels[tpl.id].name}</span>
              <span className="text-xs text-[var(--color-text-muted)]">{templateLabels[tpl.id].desc}</span>
            </div>
          </button>
        ))}
        <button
          onClick={() => selectTemplate("custom")}
          className="w-full flex items-start gap-3 px-4 py-3 rounded-lg border border-dashed border-[var(--color-border)] hover:border-[var(--color-primary)]/30 transition-colors text-left"
        >
          <span className="text-lg mt-0.5">⚙</span>
          <div>
            <span className="text-sm font-medium text-[var(--color-text)] block">{templateLabels.custom.name}</span>
            <span className="text-xs text-[var(--color-text-muted)]">{templateLabels.custom.desc}</span>
          </div>
        </button>
      </div>
    );
  }

  // ── Step 2: Configuration ───────────────────────────────────
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Back to templates */}
      {!defaultTicker && (
        <button type="button" onClick={() => setStep("template")} className="text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors flex items-center gap-1">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
          {isZh ? "换个模板" : "Change template"}
        </button>
      )}

      {/* Selected template badge */}
      {selectedProfile && (
        <div className="px-3 py-1.5 rounded-lg bg-[var(--color-primary)]/5 border border-[var(--color-primary)]/15 text-xs text-[var(--color-primary)]">
          {templateLabels[selectedProfile].name} — {templateLabels[selectedProfile].desc}
        </div>
      )}

      {/* Name */}
      <div>
        <label className="block text-xs text-[var(--color-text-muted)] mb-1">
          {isZh ? "监控名称（可选）" : "Name (optional)"}
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={isZh ? "例如：我的成长股监控" : "e.g. My Growth Stocks"}
          maxLength={100}
          className="w-full px-3 py-2 rounded-lg bg-[var(--color-surface-overlay)] border border-[var(--color-border)] text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]/60 focus:outline-none focus:border-[var(--color-primary)]/50"
        />
      </div>

      {/* Scope */}
      <div>
        <label className="block text-xs text-[var(--color-text-muted)] mb-2">
          {isZh ? "盯哪些股票" : "Which stocks"}
        </label>
        <div className="flex gap-2 mb-2">
          <button type="button" onClick={() => setScopeType("custom")}
            className={`px-3 py-1.5 text-xs rounded-lg border transition-colors ${scopeType === "custom" ? "bg-[var(--color-primary)]/15 text-[var(--color-primary)] border-[var(--color-primary)]/30" : "text-[var(--color-text-muted)] border-[var(--color-border)]"}`}>
            {isZh ? "自定义" : "Custom"}
          </button>
          <button type="button" onClick={() => setScopeType("watchlist")}
            className={`px-3 py-1.5 text-xs rounded-lg border transition-colors ${scopeType === "watchlist" ? "bg-[var(--color-primary)]/15 text-[var(--color-primary)] border-[var(--color-primary)]/30" : "text-[var(--color-text-muted)] border-[var(--color-border)]"}`}>
            {isZh ? "我的关注列表" : "My Watchlist"} ({watchlist.tickers.length})
          </button>
        </div>
        {scopeType === "custom" && (
          <TickerAutocomplete
            mode="multi"
            value={customTickers}
            onChange={setCustomTickers}
            placeholder={isZh ? "搜索股票代码或公司名称..." : "Search ticker or company name..."}
          />
        )}
        {scopeType === "watchlist" && watchlist.tickers.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {watchlist.tickers.map((tk) => (
              <span key={tk} className="px-2 py-0.5 rounded bg-[var(--color-surface-overlay)] border border-[var(--color-border)] text-[10px] text-[var(--color-text)]">{tk}</span>
            ))}
          </div>
        )}
      </div>

      {/* Frequency */}
      <div>
        <label className="block text-xs text-[var(--color-text-muted)] mb-2">
          {isZh ? "多久检查一次" : "Check frequency"}
        </label>
        <div className="flex gap-2">
          {[
            { value: "hourly", label: isZh ? "每小时" : "Hourly" },
            { value: "daily", label: isZh ? "每天" : "Daily" },
            { value: "manual", label: isZh ? "手动" : "Manual" },
          ].map((opt) => (
            <button key={opt.value} type="button" onClick={() => setFrequency(opt.value)}
              className={`flex-1 px-3 py-2 rounded-lg border text-xs font-medium transition-colors ${frequency === opt.value ? "bg-[var(--color-primary)]/15 text-[var(--color-primary)] border-[var(--color-primary)]/30" : "text-[var(--color-text-muted)] border-[var(--color-border)]"}`}>
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Advanced conditions */}
      <div>
        <button type="button" onClick={() => setShowAdvanced(!showAdvanced)}
          className="text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors">
          {showAdvanced ? "▼" : "▶"} {isZh ? "高级条件" : "Advanced conditions"}
        </button>
        {showAdvanced && (
          <div className="mt-2 space-y-2 pl-3 border-l-2 border-[var(--color-border)]">
            <ThresholdInput
              label={isZh ? "单日跌幅达到" : "Daily drop ≥"}
              suffix="%"
              value={thresholdDailyDrop}
              onChange={setThresholdDailyDrop}
              placeholder="3"
            />
            <ThresholdInput
              label={isZh ? "负面新闻达到" : "Bearish news ≥"}
              suffix={isZh ? "条" : ""}
              value={thresholdBearishNews}
              onChange={setThresholdBearishNews}
              placeholder="2"
            />
            <ThresholdInput
              label={isZh ? "风险评分高于" : "Risk score ≥"}
              suffix=""
              value={thresholdRiskScore}
              onChange={setThresholdRiskScore}
              placeholder="70"
            />
          </div>
        )}
      </div>

      {/* Error */}
      {error && (
        <p className="text-xs text-risk-high bg-risk-high/10 border border-risk-high/20 px-3 py-2 rounded-lg">{error}</p>
      )}

      {/* Submit */}
      <button type="submit" disabled={submitting}
        className="w-full py-2.5 rounded-lg bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white text-sm font-medium transition-colors disabled:opacity-50">
        {submitting ? (isZh ? "创建中..." : "Creating...") : (isZh ? "创建监控" : "Create Monitor")}
      </button>
    </form>
  );
}

function ThresholdInput({ label, suffix, value, onChange, placeholder }: {
  label: string; suffix: string; value: number | null;
  onChange: (v: number | null) => void; placeholder: string;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-[var(--color-text-muted)] w-28 shrink-0">{label}</span>
      <input
        type="number"
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value ? Number(e.target.value) : null)}
        placeholder={placeholder}
        className="w-20 px-2 py-1.5 rounded-lg bg-[var(--color-surface-overlay)] border border-[var(--color-border)] text-sm text-[var(--color-text)] text-center focus:outline-none focus:border-[var(--color-primary)]/50"
      />
      {suffix && <span className="text-xs text-[var(--color-text-muted)]">{suffix}</span>}
    </div>
  );
}
