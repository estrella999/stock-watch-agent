"use client";

import { useState } from "react";
import { IS_DEMO_MODE } from "@/config/appConfig";
import { useLocale } from "@/i18n/context";

export default function DemoBanner() {
  const [dismissed, setDismissed] = useState(false);
  const { t } = useLocale();

  if (!IS_DEMO_MODE || dismissed) return null;

  return (
    <div className="flex items-center justify-between bg-amber-50 dark:bg-amber-900/20 border-b border-amber-200 dark:border-amber-800/30 px-4 py-1.5 text-xs text-amber-900 dark:text-amber-300">
      <span>{t.demo.banner}</span>
      <button
        onClick={() => setDismissed(true)}
        className="ml-3 text-amber-700 dark:text-amber-400 hover:text-amber-900 dark:hover:text-amber-200 transition-colors shrink-0"
      >
        &times;
      </button>
    </div>
  );
}
