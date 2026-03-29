"use client";

import { useLocale } from "@/i18n/context";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { t } = useLocale();

  return (
    <div className="flex flex-col items-center justify-center gap-4 py-20">
      <h2 className="text-lg font-semibold text-[var(--color-text)]">{t.common.somethingWentWrong}</h2>
      <p className="text-sm text-[var(--color-text-muted)] max-w-md text-center">
        {error.message || t.common.unexpectedError}
      </p>
      <button
        onClick={reset}
        className="px-4 py-2 text-sm rounded-lg bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white transition-colors"
      >
        {t.common.tryAgain}
      </button>
    </div>
  );
}
