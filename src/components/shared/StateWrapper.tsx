"use client";

import type { PageState } from "@/types";
import { useLocale } from "@/i18n/context";

interface StateWrapperProps {
  state: PageState;
  errorMessage?: string;
  emptyMessage?: string;
  loadingMessage?: string;
  children: React.ReactNode;
}

export default function StateWrapper({
  state,
  errorMessage,
  emptyMessage,
  loadingMessage,
  children,
}: StateWrapperProps) {
  const { t } = useLocale();

  if (state === "loading") {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-20">
        <div className="w-8 h-8 border-2 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin" />
        <p className="text-sm text-[var(--color-text-muted)]">{loadingMessage ?? t.common.loading}</p>
      </div>
    );
  }

  if (state === "error") {
    return (
      <div className="flex flex-col items-center justify-center gap-2 py-20">
        <div className="w-10 h-10 rounded-full bg-risk-high/15 flex items-center justify-center">
          <span className="text-risk-high text-lg font-bold">!</span>
        </div>
        <p className="text-sm text-[var(--color-text-muted)]">{errorMessage ?? `${t.common.somethingWentWrong}。${t.common.tryAgain}。`}</p>
      </div>
    );
  }

  if (state === "empty") {
    return (
      <div className="flex flex-col items-center justify-center gap-2 py-20">
        <div className="w-10 h-10 rounded-full bg-[var(--color-surface-overlay)] flex items-center justify-center">
          <span className="text-[var(--color-text-muted)] text-lg">&mdash;</span>
        </div>
        <p className="text-sm text-[var(--color-text-muted)]">{emptyMessage ?? t.common.noData}</p>
      </div>
    );
  }

  return <>{children}</>;
}
