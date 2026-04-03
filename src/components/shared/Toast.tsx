"use client";

import { createContext, useContext, useState, useCallback, useRef } from "react";

interface ToastMessage {
  id: number;
  text: string;
  type: "success" | "error" | "info";
  action?: { label: string; onClick: () => void };
}

interface ToastOptions {
  type?: "success" | "error" | "info";
  action?: { label: string; onClick: () => void };
  duration?: number;
}

interface ToastContextValue {
  toast: (text: string, typeOrOpts?: "success" | "error" | "info" | ToastOptions) => void;
}

const ToastContext = createContext<ToastContextValue>({ toast: () => {} });

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [messages, setMessages] = useState<ToastMessage[]>([]);
  const timersRef = useRef<Map<number, ReturnType<typeof setTimeout>>>(new Map());

  const dismiss = useCallback((id: number) => {
    const timer = timersRef.current.get(id);
    if (timer) clearTimeout(timer);
    timersRef.current.delete(id);
    setMessages((prev) => prev.filter((m) => m.id !== id));
  }, []);

  const toast = useCallback((text: string, typeOrOpts?: "success" | "error" | "info" | ToastOptions) => {
    const id = Date.now();
    let type: "success" | "error" | "info" = "info";
    let action: ToastMessage["action"] | undefined;
    let duration = 3000;

    if (typeof typeOrOpts === "string") {
      type = typeOrOpts;
    } else if (typeOrOpts) {
      type = typeOrOpts.type ?? "info";
      duration = typeOrOpts.duration ?? (typeOrOpts.action ? 5000 : 3000);
      if (typeOrOpts.action) {
        const originalOnClick = typeOrOpts.action.onClick;
        action = {
          label: typeOrOpts.action.label,
          onClick: () => { originalOnClick(); dismiss(id); },
        };
      }
    }

    setMessages((prev) => [...prev, { id, text, type, action }]);
    const timer = setTimeout(() => {
      timersRef.current.delete(id);
      setMessages((prev) => prev.filter((m) => m.id !== id));
    }, duration);
    timersRef.current.set(id, timer);
  }, [dismiss]);

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      {/* Toast container */}
      <div className="fixed bottom-20 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 flex flex-col gap-2 items-center pointer-events-none">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`pointer-events-auto px-4 py-2.5 rounded-xl text-sm font-medium shadow-lg animate-slide-up flex items-center gap-3 ${
              msg.type === "success"
                ? "bg-risk-low text-white"
                : msg.type === "error"
                  ? "bg-risk-high text-white"
                  : "bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text)]"
            }`}
          >
            <span>{msg.text}</span>
            {msg.action && (
              <button
                onClick={msg.action.onClick}
                className={`text-xs font-semibold underline underline-offset-2 transition-opacity hover:opacity-80 ${
                  msg.type === "success" || msg.type === "error"
                    ? "text-white/90"
                    : "text-[var(--color-primary)]"
                }`}
              >
                {msg.action.label}
              </button>
            )}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
