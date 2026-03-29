"use client";

import { useLocale } from "@/i18n/context";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { t } = useLocale();

  return (
    <html lang="en" className="dark">
      <body className="bg-[#0f1117] text-[var(--color-text)] flex items-center justify-center min-h-screen">
        <div className="flex flex-col items-center gap-4">
          <h2 className="text-lg font-semibold">{t.common.somethingWentWrong}</h2>
          <p className="text-sm text-[var(--color-text-muted)]">
            {error.message || t.common.unexpectedError}
          </p>
          <button
            onClick={reset}
            className="px-4 py-2 text-sm rounded-lg bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white"
          >
            {t.common.tryAgain}
          </button>
        </div>
      </body>
    </html>
  );
}
