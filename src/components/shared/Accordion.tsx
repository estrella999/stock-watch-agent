"use client";

import { useState } from "react";

interface AccordionSection {
  id: string;
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

interface AccordionProps {
  sections: AccordionSection[];
}

export default function Accordion({ sections }: AccordionProps) {
  const [openIds, setOpenIds] = useState<Set<string>>(
    new Set(sections.filter((s) => s.defaultOpen).map((s) => s.id))
  );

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
        return (
          <div
            key={section.id}
            className="rounded-xl border border-[var(--color-border)] overflow-hidden"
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
