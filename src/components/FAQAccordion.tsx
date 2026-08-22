"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FaqItem } from "@/data/faq";
import { cn } from "@/lib/utils";

export function FAQAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="card divide-y divide-canvas-line">
      {items.map((item, i) => {
        const open = openIndex === i;
        return (
          <div key={item.question}>
            <h3>
              <button
                type="button"
                onClick={() => setOpenIndex(open ? null : i)}
                aria-expanded={open}
                aria-controls={`faq-panel-${i}`}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-ink sm:px-6"
              >
                {item.question}
                <ChevronDown
                  size={18}
                  className={cn("shrink-0 text-ink-soft transition-transform", open && "rotate-180")}
                  aria-hidden
                />
              </button>
            </h3>
            {open && (
              <div id={`faq-panel-${i}`} className="px-5 pb-4 text-sm leading-relaxed text-ink-muted sm:px-6">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
