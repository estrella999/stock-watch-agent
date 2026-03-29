"use client";

import { useState, useMemo } from "react";
import { useLocale } from "@/i18n/context";
import { mockWatchlistItems } from "@/data/mock";
import { tSector } from "@/i18n/helpers";

type RiskStyle = "conservative" | "balanced" | "aggressive";

interface OnboardingDialogProps {
  onComplete: (tickers: string[], riskStyle: RiskStyle) => void;
  onSkip: () => void;
}

const ONBOARDING_KEY = "swa-onboarding-done";

export function hasCompletedOnboarding(): boolean {
  if (typeof window === "undefined") return true;
  try {
    return localStorage.getItem(ONBOARDING_KEY) === "true";
  } catch {
    return false;
  }
}

export function markOnboardingDone(): void {
  try {
    localStorage.setItem(ONBOARDING_KEY, "true");
  } catch {
    // ignore
  }
}

export default function OnboardingDialog({ onComplete, onSkip }: OnboardingDialogProps) {
  const { t } = useLocale();
  const [step, setStep] = useState(1);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [riskStyle, setRiskStyle] = useState<RiskStyle>("balanced");
  const [search, setSearch] = useState("");
  const [running, setRunning] = useState(false);

  // Available stocks from mock data
  const allStocks = useMemo(
    () => mockWatchlistItems.map((w) => ({ ticker: w.ticker, name: w.company_name, sector: w.sector })),
    []
  );

  const filtered = useMemo(() => {
    if (!search.trim()) return allStocks;
    const q = search.toLowerCase();
    return allStocks.filter(
      (s) => s.ticker.toLowerCase().includes(q) || s.name.toLowerCase().includes(q)
    );
  }, [search, allStocks]);

  const toggleTicker = (ticker: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(ticker)) next.delete(ticker);
      else next.add(ticker);
      return next;
    });
  };

  const riskStyleLabel = (style: RiskStyle): string => {
    const map: Record<RiskStyle, string> = {
      conservative: t.onboarding.conservative,
      balanced: t.onboarding.balanced,
      aggressive: t.onboarding.aggressive,
    };
    return map[style];
  };

  const handleFinish = async () => {
    setRunning(true);

    const tickers = Array.from(selected);

    // 1. Persist watchlist
    try {
      localStorage.setItem("swa-watchlist", JSON.stringify(tickers));
    } catch {}

    // 2. Persist risk style into investor context
    try {
      const sensitivityMap: Record<RiskStyle, string> = {
        conservative: "conservative",
        balanced: "moderate",
        aggressive: "aggressive",
      };
      const stored = localStorage.getItem("swa-investor-context");
      const ctx = stored ? JSON.parse(stored) : {};
      ctx.risk_sensitivity = sensitivityMap[riskStyle];
      localStorage.setItem("swa-investor-context", JSON.stringify(ctx));
    } catch {}

    // 3. Create a mission and run it
    try {
      // Create mission
      const createRes = await fetch("/api/missions/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "我的自选股监控",
          scope_type: "custom",
          scope_tickers: tickers,
          trigger_types: ["any_change"],
          frequency: "manual",
        }),
      });

      if (createRes.ok) {
        const mission = await createRes.json();
        // Run it
        if (mission.mission?.id) {
          await fetch(`/api/missions/${mission.mission.id}/run/`, { method: "POST" });
        }
      }
    } catch {
      // non-blocking — inbox will just be empty on first load
    }

    markOnboardingDone();
    onComplete(tickers, riskStyle);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-lg mx-4 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl shadow-2xl overflow-hidden">
        {/* Progress bar */}
        <div className="h-1 bg-[var(--color-border)]">
          <div
            className="h-full bg-[var(--color-primary)] transition-all duration-300"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>

        <div className="p-6">
          {/* ── Step 1: Choose stocks ── */}
          {step === 1 && (
            <div>
              <h2 className="text-lg font-bold text-[var(--color-text)] mb-1">
                {t.onboarding.step1Title}
              </h2>
              <p className="text-sm text-[var(--color-text-muted)] mb-4">
                {t.onboarding.step1Subtitle}
              </p>

              {/* Search */}
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t.onboarding.step1Search}
                className="w-full px-3 py-2 mb-3 rounded-lg bg-[var(--color-bg)] border border-[var(--color-border)] text-sm text-[var(--color-text)] placeholder-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-primary)]"
              />

              {/* Stock grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-60 overflow-y-auto pr-1">
                {filtered.map((stock) => {
                  const isSelected = selected.has(stock.ticker);
                  return (
                    <button
                      key={stock.ticker}
                      onClick={() => toggleTicker(stock.ticker)}
                      className={`flex flex-col items-start px-3 py-2 rounded-lg border text-left transition-colors ${
                        isSelected
                          ? "bg-[var(--color-primary)]/10 border-[var(--color-primary)]/40 text-[var(--color-primary)]"
                          : "border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-text-muted)]"
                      }`}
                    >
                      <span className="text-sm font-semibold">{stock.ticker}</span>
                      <span className="text-[10px] truncate w-full">{tSector(t, stock.sector)}</span>
                    </button>
                  );
                })}
              </div>

              <p className="text-[10px] text-[var(--color-text-muted)] mt-2">
                {t.onboarding.step1MinHint} · {selected.size} / {allStocks.length}
              </p>
            </div>
          )}

          {/* ── Step 2: Risk style ── */}
          {step === 2 && (
            <div>
              <h2 className="text-lg font-bold text-[var(--color-text)] mb-1">
                {t.onboarding.step2Title}
              </h2>
              <p className="text-sm text-[var(--color-text-muted)] mb-4">
                {t.onboarding.step2Subtitle}
              </p>

              <div className="flex flex-col gap-2">
                {(["conservative", "balanced", "aggressive"] as RiskStyle[]).map((style) => {
                  const isActive = riskStyle === style;
                  const label = style === "conservative" ? t.onboarding.conservative
                    : style === "balanced" ? t.onboarding.balanced : t.onboarding.aggressive;
                  const desc = style === "conservative" ? t.onboarding.conservativeDesc
                    : style === "balanced" ? t.onboarding.balancedDesc : t.onboarding.aggressiveDesc;
                  return (
                    <button
                      key={style}
                      onClick={() => setRiskStyle(style)}
                      className={`w-full text-left px-4 py-3 rounded-xl border transition-colors ${
                        isActive
                          ? "bg-[var(--color-primary)]/10 border-[var(--color-primary)]/40"
                          : "border-[var(--color-border)] hover:border-[var(--color-text-muted)]"
                      }`}
                    >
                      <span className={`text-sm font-semibold ${isActive ? "text-[var(--color-primary)]" : "text-[var(--color-text)]"}`}>
                        {label}
                      </span>
                      <span className="block text-xs text-[var(--color-text-muted)] mt-0.5">
                        {desc}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* ── Step 3: Confirm & run ── */}
          {step === 3 && (
            <div className="text-center">
              <h2 className="text-lg font-bold text-[var(--color-text)] mb-2">
                {t.onboarding.step3Title}
              </h2>
              <p className="text-sm text-[var(--color-text-muted)] mb-1">
                {t.onboarding.step3Summary
                  .replace("{count}", String(selected.size))
                  .replace("{style}", riskStyleLabel(riskStyle))}
              </p>

              {/* Selected tickers preview */}
              <div className="flex flex-wrap justify-center gap-1 my-4">
                {Array.from(selected).map((tk) => (
                  <span
                    key={tk}
                    className="px-2 py-0.5 rounded bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-medium"
                  >
                    {tk}
                  </span>
                ))}
              </div>

              {running && (
                <div className="flex items-center justify-center gap-2 mb-3">
                  <div className="w-4 h-4 border-2 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin" />
                  <span className="text-xs text-[var(--color-text-muted)]">{t.onboarding.step3Running}</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* ── Footer buttons ── */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-[var(--color-border)]">
          <div>
            {step > 1 && !running && (
              <button
                onClick={() => setStep(step - 1)}
                className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
              >
                {t.onboarding.back}
              </button>
            )}
            {step === 1 && (
              <button
                onClick={() => { markOnboardingDone(); onSkip(); }}
                className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
              >
                {t.onboarding.skip}
              </button>
            )}
          </div>

          <div>
            {step < 3 && (
              <button
                onClick={() => setStep(step + 1)}
                disabled={step === 1 && selected.size < 3}
                className="px-5 py-2 rounded-lg bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white text-sm font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {t.onboarding.next}
              </button>
            )}
            {step === 3 && (
              <button
                onClick={handleFinish}
                disabled={running}
                className="px-5 py-2 rounded-lg bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white text-sm font-medium transition-colors disabled:opacity-40"
              >
                {t.onboarding.step3Button}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
