"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { LocaleProvider } from "@/i18n/context";
import { ThemeProvider } from "@/i18n/theme";
import { ToastProvider } from "@/components/shared/Toast";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import BottomTabBar from "./BottomTabBar";
import DisclaimerBanner from "./DisclaimerBanner";
import DemoBanner from "./DemoBanner";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <LocaleProvider>
      <ThemeProvider>
        <ToastProvider>
          <div className="flex flex-col h-screen overflow-hidden">
            <DemoBanner />
            <DisclaimerBanner />
            <Navbar
              onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
              hideSearch={isHome}
            />
            <div className="flex flex-1 min-h-0">
              <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
              <main className="flex-1 overflow-y-auto p-4 sm:p-6 pb-16 lg:pb-0">{children}</main>
            </div>
            <BottomTabBar />
          </div>
        </ToastProvider>
      </ThemeProvider>
    </LocaleProvider>
  );
}
