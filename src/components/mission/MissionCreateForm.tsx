"use client";

import { useState, useCallback } from "react";
import { useWatchlist } from "@/hooks/useWatchlist";
import { useLocale } from "@/i18n/context";

interface MissionCreateFormProps {
  onCreated: () => void;
}

export default function MissionCreateForm({ onCreated }: MissionCreateFormProps) {
  const watchlist = useWatchlist();
  const { t } = useLocale();

  const TRIGGER_OPTIONS = [
    { value: "risk_up", label: t.missionForm.riskIncrease, description: t.missionForm.riskIncreaseDesc },
    { value: "event_window", label: t.missionForm.eventWindow, description: t.missionForm.eventWindowDesc },
    { value: "any_change", label: t.missionForm.anyChange, description: t.missionForm.anyChangeDesc },
  ];

  const FREQUENCY_OPTIONS = [
    { value: "manual", label: t.missionForm.manualOnly, description: t.missionForm.manualOnlyDesc },
    { value: "hourly", label: t.missionForm.hourly, description: t.missionForm.hourlyDesc },
  ];

  const [name, setName] = useState("");
  const [scopeType, setScopeType] = useState<"custom" | "watchlist">("custom");
  const [customTickers, setCustomTickers] = useState("");
  const [triggerTypes, setTriggerTypes] = useState<string[]>(["any_change"]);
  const [frequency, setFrequency] = useState("manual");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const toggleTrigger = useCallback((value: string) => {
    setTriggerTypes((prev) =>
      prev.includes(value)
        ? prev.filter((t) => t !== value)
        : [...prev, value]
    );
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Resolve tickers
    let tickers: string[];
    if (scopeType === "watchlist") {
      tickers = watchlist.tickers;
      if (tickers.length === 0) {
        setError(t.missionForm.watchlistEmptyError);
        return;
      }
    } else {
      tickers = customTickers
        .split(/[,\s]+/)
        .map((t) => t.trim().toUpperCase())
        .filter((t) => t.length > 0);
      if (tickers.length === 0) {
        setError(t.missionForm.enterTicker);
        return;
      }
    }

    if (triggerTypes.length === 0) {
      setError(t.missionForm.selectTrigger);
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch("/api/missions/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          // Name is optional in UX but required by API — auto-generate if empty
          name: name.trim() || `Mission ${new Date().toLocaleDateString()}`,
          scope_type: scopeType,
          scope_tickers: tickers,
          trigger_types: triggerTypes,
          frequency,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? t.common.failedToCreate);
        return;
      }

      // Reset form
      setName("");
      setCustomTickers("");
      setTriggerTypes(["any_change"]);
      setFrequency("manual");
      onCreated();
    } catch (err) {
      setError(err instanceof Error ? err.message : t.common.networkError);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Name */}
      <div>
        <label className="block text-xs text-[var(--color-text-muted)] uppercase tracking-wider mb-1">
          {t.missionForm.missionName}
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={t.missionForm.namePlaceholder}
          maxLength={100}
          className="w-full px-3 py-2 rounded-lg bg-[var(--color-surface-overlay)] border border-[var(--color-border)] text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]/60 focus:outline-none focus:border-[var(--color-primary)]/50"
        />
      </div>

      {/* Scope */}
      <div>
        <label className="block text-xs text-[var(--color-text-muted)] uppercase tracking-wider mb-2">
          {t.missionForm.scope}
        </label>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setScopeType("custom")}
            className={`px-3 py-2 text-xs rounded-lg border transition-colors ${
              scopeType === "custom"
                ? "bg-[var(--color-primary)]/15 text-[var(--color-primary)] border-[var(--color-primary)]/30"
                : "text-[var(--color-text-muted)] border-[var(--color-border)] hover:border-[var(--color-text-muted)]"
            }`}
          >
            {t.missionForm.customTickers}
          </button>
          <button
            type="button"
            onClick={() => setScopeType("watchlist")}
            className={`px-3 py-2 text-xs rounded-lg border transition-colors ${
              scopeType === "watchlist"
                ? "bg-[var(--color-primary)]/15 text-[var(--color-primary)] border-[var(--color-primary)]/30"
                : "text-[var(--color-text-muted)] border-[var(--color-border)] hover:border-[var(--color-text-muted)]"
            }`}
          >
            {t.missionForm.myWatchlist} ({watchlist.tickers.length})
          </button>
        </div>

        {scopeType === "custom" && (
          <input
            type="text"
            value={customTickers}
            onChange={(e) => setCustomTickers(e.target.value)}
            placeholder={t.missionForm.tickerPlaceholder}
            className="mt-2 w-full px-3 py-2 rounded-lg bg-[var(--color-surface-overlay)] border border-[var(--color-border)] text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]/60 focus:outline-none focus:border-[var(--color-primary)]/50"
          />
        )}

        {scopeType === "watchlist" && watchlist.tickers.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1">
            {watchlist.tickers.map((t) => (
              <span
                key={t}
                className="px-2 py-0.5 rounded bg-[var(--color-surface-overlay)] border border-[var(--color-border)] text-xs text-[var(--color-text)]"
              >
                {t}
              </span>
            ))}
          </div>
        )}

        {scopeType === "watchlist" && watchlist.tickers.length === 0 && (
          <p className="mt-2 text-xs text-[var(--color-text-muted)]">
            {t.missionForm.watchlistEmpty}
          </p>
        )}
      </div>

      {/* Trigger types */}
      <div>
        <label className="block text-xs text-[var(--color-text-muted)] uppercase tracking-wider mb-2">
          {t.missionForm.triggerWhen}
        </label>
        <div className="space-y-1.5">
          {TRIGGER_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => toggleTrigger(opt.value)}
              className={`w-full flex items-start gap-3 px-3 py-2 rounded-lg border text-left transition-colors ${
                triggerTypes.includes(opt.value)
                  ? "bg-[var(--color-primary)]/10 border-[var(--color-primary)]/30 text-[var(--color-text)]"
                  : "border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-text-muted)]"
              }`}
            >
              <span className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center text-[10px] ${
                triggerTypes.includes(opt.value)
                  ? "bg-[var(--color-primary)] border-[var(--color-primary)] text-white"
                  : "border-[var(--color-neutral)]"
              }`}>
                {triggerTypes.includes(opt.value) ? "+" : ""}
              </span>
              <div>
                <span className="text-xs font-medium">{opt.label}</span>
                <span className="block text-[10px] text-[var(--color-text-muted)]">{opt.description}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Frequency */}
      <div>
        <label className="block text-xs text-[var(--color-text-muted)] uppercase tracking-wider mb-2">
          {t.missionForm.runFrequency}
        </label>
        <div className="flex gap-2">
          {FREQUENCY_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setFrequency(opt.value)}
              className={`flex-1 px-3 py-2 rounded-lg border text-left transition-colors ${
                frequency === opt.value
                  ? "bg-[var(--color-primary)]/15 text-[var(--color-primary)] border-[var(--color-primary)]/30"
                  : "text-[var(--color-text-muted)] border-[var(--color-border)] hover:border-[var(--color-text-muted)]"
              }`}
            >
              <span className="text-xs font-medium block">{opt.label}</span>
              <span className="text-[10px] text-[var(--color-text-muted)]">{opt.description}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Error */}
      {error && (
        <p className="text-xs text-risk-high bg-risk-high/10 border border-risk-high/20 px-3 py-2 rounded-lg">
          {error}
        </p>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={submitting}
        className="w-full py-2.5 rounded-lg bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {submitting ? t.missionForm.creating : t.missionForm.create}
      </button>
    </form>
  );
}
