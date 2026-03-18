"use client";

import { useState } from "react";

export default function DisclaimerBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="flex items-center justify-between bg-amber-500/10 border-b border-amber-500/20 px-4 py-2 text-xs text-amber-400">
      <span>
        AI-powered risk monitoring only — no trade execution, no buy/sell advice. Human decision required for all actions.
      </span>
      <button
        onClick={() => setDismissed(true)}
        className="ml-4 text-amber-500 hover:text-amber-300 transition-colors shrink-0"
        aria-label="Dismiss disclaimer"
      >
        &times;
      </button>
    </div>
  );
}
