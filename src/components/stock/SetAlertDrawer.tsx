"use client";

import { useState, useEffect, useRef } from "react";
import { useLocale } from "@/i18n/context";
import MissionCreateForm from "@/components/mission/MissionCreateForm";

interface SetAlertDrawerProps {
  ticker: string;
  open: boolean;
  onClose: () => void;
}

interface ExistingMonitor {
  id: string;
  name: string;
  scope_tickers: string[];
}

export default function SetAlertDrawer({ ticker, open, onClose }: SetAlertDrawerProps) {
  const { locale } = useLocale();
  const isZh = locale === "zh";
  const backdropRef = useRef<HTMLDivElement>(null);
  const [monitors, setMonitors] = useState<ExistingMonitor[]>([]);
  const [mode, setMode] = useState<"choose" | "new">("choose");
  const [adding, setAdding] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  // Fetch existing monitors
  useEffect(() => {
    if (!open) return;
    setMode("choose");
    setDone(false);
    setAdding(null);
    fetch("/api/missions/")
      .then((r) => r.json())
      .then((data) => setMonitors(data.missions ?? []))
      .catch(() => setMonitors([]));
  }, [open]);

  const addToExisting = async (monitorId: string) => {
    setAdding(monitorId);
    try {
      const res = await fetch(`/api/missions/${monitorId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ add_ticker: ticker.toUpperCase() }),
      });
      if (res.ok) {
        setDone(true);
        setTimeout(() => onClose(), 800);
      }
    } catch {
      // silent
    } finally {
      setAdding(null);
    }
  };

  if (!open) return null;

  const alreadyIn = monitors.filter((m) =>
    m.scope_tickers.includes(ticker.toUpperCase())
  );
  const canAdd = monitors.filter(
    (m) => !m.scope_tickers.includes(ticker.toUpperCase())
  );

  return (
    <div
      ref={backdropRef}
      onClick={(e) => { if (e.target === backdropRef.current) onClose(); }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm animate-fade-in"
    >
      <div className="w-full sm:max-w-md bg-[var(--color-surface)] border border-[var(--color-border)] rounded-t-2xl sm:rounded-2xl p-5 shadow-2xl animate-slide-up max-h-[80vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-1">
          <h3 className="text-sm font-semibold text-[var(--color-text)]">
            {isZh ? "加入监控" : "Add to Monitor"}
          </h3>
          <button onClick={onClose} className="text-[var(--color-text-muted)] hover:text-[var(--color-text)] text-lg leading-none">&times;</button>
        </div>
        <p className="text-xs text-[var(--color-text-muted)] mb-4">
          {isZh
            ? `把 ${ticker} 加入一个监控，系统后续会按条件持续帮你盯着。`
            : `Add ${ticker} to a monitor so the system keeps watching it for you.`}
        </p>

        {/* Done state */}
        {done && (
          <div className="flex flex-col items-center gap-2 py-6">
            <span className="text-risk-low text-2xl">&#10003;</span>
            <p className="text-sm text-[var(--color-text)]">{isZh ? "已加入监控" : "Added to monitor"}</p>
          </div>
        )}

        {/* Choose mode: existing or new */}
        {!done && mode === "choose" && (
          <div className="space-y-3">
            {/* Already monitoring */}
            {alreadyIn.length > 0 && (
              <div className="text-xs text-[var(--color-text-muted)] mb-2">
                {isZh ? `${ticker} 已在以下监控中：` : `${ticker} is already in:`}
                {alreadyIn.map((m) => (
                  <span key={m.id} className="ml-1 px-1.5 py-0.5 rounded bg-[var(--color-primary)]/10 text-[var(--color-primary)]">{m.name}</span>
                ))}
              </div>
            )}

            {/* Existing monitors to join */}
            {canAdd.length > 0 && (
              <>
                <p className="text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider">
                  {isZh ? "加入已有监控" : "Add to existing"}
                </p>
                {canAdd.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => addToExisting(m.id)}
                    disabled={adding !== null}
                    className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg border border-[var(--color-border)] hover:border-[var(--color-primary)]/30 transition-colors text-left disabled:opacity-50"
                  >
                    <div>
                      <span className="text-sm text-[var(--color-text)] font-medium">{m.name}</span>
                      <span className="block text-[10px] text-[var(--color-text-muted)]">
                        {m.scope_tickers.length} {isZh ? "只股票" : "stocks"}
                      </span>
                    </div>
                    <span className="text-xs text-[var(--color-primary)]">
                      {adding === m.id ? "..." : (isZh ? "加入" : "Add")}
                    </span>
                  </button>
                ))}
              </>
            )}

            {/* Divider */}
            <div className="flex items-center gap-2 pt-1">
              <div className="flex-1 h-px bg-[var(--color-border)]" />
              <span className="text-[10px] text-[var(--color-text-muted)]">{isZh ? "或" : "or"}</span>
              <div className="flex-1 h-px bg-[var(--color-border)]" />
            </div>

            {/* New monitor */}
            <button
              onClick={() => setMode("new")}
              className="w-full px-3 py-2.5 rounded-lg border border-dashed border-[var(--color-border)] hover:border-[var(--color-primary)]/30 transition-colors text-left"
            >
              <span className="text-sm text-[var(--color-text)] font-medium">
                {isZh ? "新建监控" : "Create new monitor"}
              </span>
              <span className="block text-[10px] text-[var(--color-text-muted)]">
                {isZh ? "为这只股票创建一个新的监控" : "Create a new monitor for this stock"}
              </span>
            </button>

            {/* Guardrail */}
            <p className="text-[10px] text-[var(--color-text-muted)]/50 text-center pt-2">
              {isZh ? "监控只负责发现变化并提醒你，不会替你交易。" : "Monitors detect changes and alert you — they never trade."}
            </p>
          </div>
        )}

        {/* New monitor creation form */}
        {!done && mode === "new" && (
          <div>
            <button
              onClick={() => setMode("choose")}
              className="text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors flex items-center gap-1 mb-3"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
              {isZh ? "返回" : "Back"}
            </button>
            <MissionCreateForm
              onCreated={() => {
                setDone(true);
                setTimeout(() => onClose(), 800);
              }}
              defaultTicker={ticker}
            />
          </div>
        )}
      </div>
    </div>
  );
}
