"use client";

import { useState } from "react";
import { useLocale } from "@/i18n/context";

interface SearchInputProps {
  onSubmit: (value: string) => void;
  placeholder?: string;
  large?: boolean;
}

export default function SearchInput({
  onSubmit,
  placeholder,
  large,
}: SearchInputProps) {
  const [value, setValue] = useState("");
  const { t } = useLocale();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = value.trim().toUpperCase();
    if (trimmed) {
      onSubmit(trimmed);
      setValue("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2 w-full">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder ?? t.nav.searchTicker}
        className={`flex-1 rounded-lg bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text)] placeholder-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 transition-all duration-200 ${
          large ? "px-5 py-3 text-base" : "px-3 py-2 text-sm"
        }`}
      />
      <button
        type="submit"
        className={`rounded-lg bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] active:scale-[0.97] text-white font-medium transition-all duration-150 ${
          large ? "px-6 py-3 text-base" : "px-4 py-2 text-sm"
        }`}
      >
        {t.common.search}
      </button>
    </form>
  );
}
