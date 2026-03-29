"use client";

import { useLocale } from "@/i18n/context";

interface TaskFiltersProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
  counts: {
    all: number;
    pending: number;
    snoozed: number;
    dismissed: number;
  };
}

export default function TaskFilters({ activeFilter, onFilterChange, counts }: TaskFiltersProps) {
  const { t } = useLocale();

  const FILTERS = [
    { value: "all", label: t.common.all },
    { value: "pending", label: t.common.pending },
    { value: "snoozed", label: t.common.snoozed },
    { value: "dismissed", label: t.common.dismissed },
  ];
  return (
    <div className="flex gap-1">
      {FILTERS.map((f) => {
        const count = counts[f.value as keyof typeof counts] ?? 0;
        const isActive = activeFilter === f.value;

        return (
          <button
            key={f.value}
            onClick={() => onFilterChange(f.value)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              isActive
                ? "bg-[var(--color-primary)]/15 text-[var(--color-primary)] border border-[var(--color-primary)]/30"
                : "text-[var(--color-text-muted)] border border-[var(--color-border)] hover:text-[var(--color-text)] hover:border-[var(--color-text-muted)]"
            }`}
          >
            {f.label}
            {count > 0 && (
              <span className={`ml-1.5 ${isActive ? "text-[var(--color-primary)]" : "text-[var(--color-text-muted)]/60"}`}>
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
