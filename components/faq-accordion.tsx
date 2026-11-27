"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export type FaqItem = { id?: string; question: string; answer: string };

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-line overflow-hidden rounded-[1.5rem] border border-line bg-white">
      {items.map((item, index) => {
        const expanded = open === index;
        return (
          <div key={item.id ?? item.question}>
            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => setOpen(expanded ? null : index)}
              className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition hover:bg-canvas sm:px-6"
            >
              <span className="text-sm font-bold text-navy-950 sm:text-base">{item.question}</span>
              <span
                className={`grid size-8 shrink-0 place-items-center rounded-full border transition ${
                  expanded
                    ? "rotate-180 border-green-500 bg-green-50 text-green-700"
                    : "border-line text-muted"
                }`}
              >
                <ChevronDown className="size-4" aria-hidden />
              </span>
            </button>
            <div
              className={`grid transition-all duration-300 ${
                expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 text-sm leading-7 text-muted sm:px-6">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
