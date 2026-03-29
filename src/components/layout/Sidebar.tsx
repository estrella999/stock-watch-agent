"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale } from "@/i18n/context";

interface SidebarProps {
  open?: boolean;
  onClose?: () => void;
}

export default function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();
  const { t } = useLocale();

  const navItems = [
    { href: "/", label: t.nav.home, icon: "H" },
    { href: "/missions", label: t.nav.missions, icon: "M" },
    { href: "/inbox", label: t.nav.inbox, icon: "I" },
    { href: "/watchlist", label: t.nav.watchlist, icon: "W" },
    { href: "/compare", label: t.nav.compare, icon: "C" },
    { href: "/portfolio", label: t.nav.portfolio, icon: "P" },
    { href: "/settings", label: t.nav.settings, icon: "S" },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed z-50 top-0 left-0 h-full w-52 bg-[var(--color-surface)] border-r border-[var(--color-border)] py-4 transition-transform duration-200 lg:static lg:translate-x-0 lg:z-auto ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Mobile close button */}
        <div className="flex items-center justify-between px-4 mb-4 lg:hidden">
          <span className="text-sm font-semibold text-[var(--color-text)]">{t.nav.menu}</span>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-md text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-surface-overlay)] transition-colors"
          >
            ✕
          </button>
        </div>

        <nav className="flex flex-col gap-1 px-3">
          {navItems.map(({ href, label, icon }) => {
            const isActive =
              href === "/"
                ? pathname === "/"
                : pathname.startsWith(href);

            return (
              <Link
                key={href}
                href={href}
                onClick={onClose}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                  isActive
                    ? "bg-[var(--color-primary)]/15 text-[var(--color-primary)] font-medium"
                    : "text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-surface-overlay)]"
                }`}
              >
                <span
                  className={`flex items-center justify-center w-7 h-7 rounded-md text-xs font-bold ${
                    isActive
                      ? "bg-[var(--color-primary)] text-white"
                      : "bg-[var(--color-surface-overlay)] text-[var(--color-text-muted)]"
                  }`}
                >
                  {icon}
                </span>
                {label}
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
