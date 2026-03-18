"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Home", icon: "H" },
  { href: "/watchlist", label: "Watchlist", icon: "W" },
  { href: "/compare", label: "Compare", icon: "C" },
  { href: "/portfolio", label: "Portfolio", icon: "P" },
  { href: "/settings", label: "Settings", icon: "S" },
];

interface SidebarProps {
  open?: boolean;
  onClose?: () => void;
}

export default function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();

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
        className={`fixed z-50 top-0 left-0 h-full w-52 bg-surface-raised border-r border-surface-border py-4 transition-transform duration-200 lg:static lg:translate-x-0 lg:z-auto ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Mobile close button */}
        <div className="flex items-center justify-between px-4 mb-4 lg:hidden">
          <span className="text-sm font-semibold text-white">Menu</span>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-md text-slate-400 hover:text-white hover:bg-surface-overlay transition-colors"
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
                    ? "bg-accent/15 text-accent-hover font-medium"
                    : "text-slate-400 hover:text-slate-200 hover:bg-surface-overlay"
                }`}
              >
                <span
                  className={`flex items-center justify-center w-7 h-7 rounded-md text-xs font-bold ${
                    isActive
                      ? "bg-accent text-white"
                      : "bg-surface-overlay text-slate-400"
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
