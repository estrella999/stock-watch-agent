"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useLocale } from "@/i18n/context";
import LanguageToggle from "./LanguageToggle";
import ThemeToggle from "./ThemeToggle";

interface NavbarProps {
  onMenuToggle?: () => void;
  hideSearch?: boolean;
}

export default function Navbar({ onMenuToggle, hideSearch }: NavbarProps) {
  const router = useRouter();
  const { t } = useLocale();
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const ticker = query.trim().toUpperCase();
    if (ticker) {
      try {
        const RECENT_KEY = "swa-recent-viewed";
        const stored = localStorage.getItem(RECENT_KEY);
        const recent: string[] = stored ? JSON.parse(stored) : [];
        const updated = [ticker, ...recent.filter((t) => t !== ticker)].slice(0, 5);
        localStorage.setItem(RECENT_KEY, JSON.stringify(updated));
      } catch {
        // ignore
      }
      router.push(`/stock/${ticker}`);
      setQuery("");
      setSearchOpen(false);
    }
  };

  return (
    <header className="flex items-center justify-between h-14 px-4 sm:px-6 bg-[var(--color-surface)] border-b border-[var(--color-border)]">
      <div className="flex items-center gap-3">
        {/* Hamburger — mobile only */}
        <button
          onClick={onMenuToggle}
          className="flex items-center justify-center w-9 h-9 rounded-md text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-surface-overlay)] transition-colors lg:hidden"
          aria-label={t.nav.toggleMenu}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <line x1="3" y1="5" x2="17" y2="5" />
            <line x1="3" y1="10" x2="17" y2="10" />
            <line x1="3" y1="15" x2="17" y2="15" />
          </svg>
        </button>

        <button
          onClick={() => router.push("/")}
          className="text-lg font-semibold text-[var(--color-text)] tracking-tight"
        >
          {t.nav.appName}
        </button>
      </div>

      <div className="flex items-center gap-2">
        {/* Theme toggle */}
        <ThemeToggle />
        {/* Language toggle */}
        <LanguageToggle />

        {/* Search — hidden on home page (hero search is primary there) */}
        {!hideSearch && (
          <>
            {/* Desktop search */}
            <form onSubmit={handleSearch} className="hidden sm:flex items-center gap-2">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.nav.jumpToTicker}
                className="w-56 px-3 py-1.5 text-sm rounded-md bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-text)] placeholder-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-primary)] transition-colors"
              />
              <button
                type="submit"
                className="px-3 py-1.5 text-sm rounded-md bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white transition-colors"
              >
                {t.common.go}
              </button>
            </form>

            {/* Mobile search toggle */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="flex items-center justify-center w-9 h-9 rounded-md text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-surface-overlay)] transition-colors sm:hidden"
              aria-label={t.common.search}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <circle cx="7.5" cy="7.5" r="5" />
                <line x1="11" y1="11" x2="16" y2="16" />
              </svg>
            </button>
          </>
        )}
      </div>

      {/* Mobile search expanded — slides under navbar */}
      {!hideSearch && searchOpen && (
        <div className="absolute top-14 left-0 right-0 z-30 bg-[var(--color-surface)] border-b border-[var(--color-border)] px-4 py-3 sm:hidden">
          <form onSubmit={handleSearch} className="flex items-center gap-2">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.nav.jumpToTicker}
              autoFocus
              className="flex-1 px-3 py-2.5 text-sm rounded-md bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-text)] placeholder-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-primary)] transition-colors"
            />
            <button
              type="submit"
              className="px-4 py-2.5 text-sm rounded-md bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white transition-colors"
            >
              {t.common.go}
            </button>
          </form>
        </div>
      )}
    </header>
  );
}
