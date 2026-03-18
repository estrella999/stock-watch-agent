/**
 * Centralized market-time utility.
 * Single source of truth for market session logic, trading day arithmetic,
 * and UTC date formatting.
 */

import type { MarketSession } from "@/types";

// ── Reference evaluation date ────────────────────────────────
// Aligned with mock data context (Tuesday, March 17, 2026).
// All generators and validators use this instead of new Date().
export const EVALUATION_DATE = new Date("2026-03-17T12:00:00Z");

// ── Market session ───────────────────────────────────────────

export function getMarketSession(evalDate: Date): MarketSession {
  const day = evalDate.getUTCDay();
  if (day === 0 || day === 6) return "weekend";
  const hour = evalDate.getUTCHours();
  if (hour < 13 || (hour === 13 && evalDate.getUTCMinutes() < 30)) return "pre_market";
  if (hour >= 20) return "after_hours";
  return "market_open";
}

export function isNearWeekend(evalDate: Date): boolean {
  const day = evalDate.getUTCDay();
  return day === 4 || day === 5;
}

// ── Trading day arithmetic (all UTC) ─────────────────────────

export function countTradingDays(from: Date, to: Date): number {
  let count = 0;
  const d = new Date(from);
  d.setUTCDate(d.getUTCDate() + 1);
  while (d <= to) {
    const day = d.getUTCDay();
    if (day !== 0 && day !== 6) count++;
    d.setUTCDate(d.getUTCDate() + 1);
  }
  return count;
}

export function getNextMonday(from: Date): Date {
  const d = new Date(from);
  const day = d.getUTCDay();
  const daysUntilMonday = day === 0 ? 1 : 8 - day;
  d.setUTCDate(d.getUTCDate() + daysUntilMonday);
  return d;
}

export function getFridayClose(from: Date): Date {
  const d = new Date(from);
  const day = d.getUTCDay();
  if (day <= 5) d.setUTCDate(d.getUTCDate() + (5 - day));
  d.setUTCHours(20, 0, 0, 0);
  return d;
}

export function getTodayClose(from: Date): Date {
  const d = new Date(from);
  d.setUTCHours(20, 0, 0, 0);
  return d;
}

// ── Date formatting (all UTC) ────────────────────────────────

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function formatDateUTC(dateOrStr: string | Date): string {
  const d = typeof dateOrStr === "string" ? new Date(dateOrStr + "T12:00:00Z") : dateOrStr;
  return `${DAYS[d.getUTCDay()]}, ${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}`;
}

export function formatDateShortUTC(date: Date): string {
  return `${MONTHS[date.getUTCMonth()]} ${date.getUTCDate()}, ${date.getUTCFullYear()}`;
}

// ── Deadline validation ──────────────────────────────────────

export function isDeadlinePassed(deadline: string, evalDate: Date): boolean {
  return new Date(deadline).getTime() < evalDate.getTime();
}

export function parseEventDate(dateStr: string): Date {
  return new Date(dateStr + "T12:00:00Z");
}
