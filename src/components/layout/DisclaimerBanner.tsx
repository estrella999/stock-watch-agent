"use client";

import { useState } from "react";
import { useLocale } from "@/i18n/context";

export default function DisclaimerBanner() {
  const [dismissed, setDismissed] = useState(false);
  const { t } = useLocale();

  if (dismissed) return null;

  return (
    <div className="flex items-center justify-between bg-amber-500/10 border-b border-amber-500/20 px-4 py-2 text-xs text-amber-400">
      <span>{t.disclaimer.text}</span>
      <button
        onClick={() => setDismissed(true)}
        className="ml-4 text-amber-500 hover:text-amber-300 transition-colors shrink-0"
        aria-label={t.disclaimer.dismiss}
      >
        &times;
      </button>
    </div>
  );
}
