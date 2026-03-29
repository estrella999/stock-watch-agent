"use client";

import { useLocale } from "@/i18n/context";

interface WhyNowExplainerProps {
  text: string;
  label?: string;
}

export default function WhyNowExplainer({
  text,
  label,
}: WhyNowExplainerProps) {
  const { t } = useLocale();
  return (
    <div className="flex gap-2 mt-2">
      <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wider text-[var(--color-primary)] bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20 rounded px-1.5 py-0.5 leading-tight self-start mt-px">
        {label ?? t.whyNow.whyThisSurfaced}
      </span>
      <p className="text-xs text-[var(--color-text-muted)] leading-relaxed">{text}</p>
    </div>
  );
}
