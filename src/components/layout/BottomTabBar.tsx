"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale } from "@/i18n/context";

export default function BottomTabBar() {
  const pathname = usePathname();
  const { t } = useLocale();

  const tabs = [
    { href: "/", label: t.nav.home, icon: "⌂" },
    { href: "/inbox", label: t.nav.inbox, icon: "✉" },
    { href: "/portfolio", label: t.nav.portfolio, icon: "◎" },
    { href: "/settings", label: t.nav.settings, icon: "⚙" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[var(--color-surface)] border-t border-[var(--color-border)] lg:hidden">
      <div className="flex items-center justify-around h-14">
        {tabs.map(({ href, label, icon }) => {
          const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-col items-center gap-0.5 px-3 py-1.5 text-[10px] transition-colors ${
                isActive
                  ? "text-[var(--color-primary)] font-medium"
                  : "text-[var(--color-text-muted)]"
              }`}
            >
              <span className="text-lg leading-none">{icon}</span>
              <span>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
