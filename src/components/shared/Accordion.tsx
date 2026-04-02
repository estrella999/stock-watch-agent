"use client";

import { useState, useEffect } from "react";

interface AccordionSection {
  id: string;
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

interface AccordionProps {
  sections: AccordionSection[];
  /** Additional section IDs to force open (e.g. from inbox navigation) */
  forceOpenIds?: string[];
  /** Section ID to highlight with a pulse animation */
  highlightId?: string;
}

export default function Accordion({ sections, forceOpenIds, highlightId }: AccordionProps) {
  const [openIds, setOpenIds] = useState<Set<string>>(
    new Set([
      ...sections.filter((s) => s.defaultOpen).map((s) => s.id),
      ...(forceOpenIds ?? []),
    ])
  );
  const [pulsing, setPulsing] = useState<string | null>(highlightId ?? null);

  // When forceOpenIds changes, merge them in
  useEffect(() => {
    if (!forceOpenIds?.length) return;
    setOpenIds((prev) => {
      const next = new Set(prev);
      forceOpenIds.forEach((id) => next.add(id));
      return next;
    });
  }, [forceOpenIds]);

  // Clear pulse after animation
  useEffect(() => {
    if (!pulsing) return;
    const timer = setTimeout(() => setPulsing(null), 2500);
    return () => clearTimeout(timer);
  }, [pulsing]);

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <div className="flex flex-col gap-2">
      {sections.map((section) => {
        const isOpen = openIds.has(section.id);
        const isPulsing = pulsing === section.id;
        return (
          <div
            key={section.id}
            id={`section-${section.id}`}
            className={`rounded-xl border overflow-hidden transition-all duration-500 ${
              isPulsing
                ? "border-[var(--color-primary)] ring-2 ring-[var(--color-primary)]/20"
                : "border-[var(--color-border)]"
            }`}
          >
            <button
              onClick={() => toggle(section.id)}
              className="w-full flex items-center justify-between px-5 py-3 bg-[var(--color-surface)] hover:bg-[var(--color-surface-overlay)] transition-colors text-left"
            >
              <span className="text-sm font-semibold text-[var(--color-text)]">
                {section.title}
              </span>
              <span className="text-[10px] text-[var(--color-text-muted)] transition-transform duration-200" style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}>
                ▼
              </span>
            </button>
            {isOpen && (
              <div className="px-5 pb-5 pt-2 bg-[var(--color-surface)] animate-fade-in">
                <div className="flex flex-col gap-4">
                  {section.children}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
