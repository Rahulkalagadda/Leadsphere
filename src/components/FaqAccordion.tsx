import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqs, type FaqItem } from "@/data/leadsphere";

interface FaqAccordionProps {
  items?: FaqItem[];
  compact?: boolean;
}

export function FaqAccordion({ items = faqs, compact = false }: FaqAccordionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className={compact ? "space-y-3" : "grid grid-cols-1 lg:grid-cols-2 gap-4 items-start"}>
      {items.map((faq, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={faq.q}
            className="rounded-2xl border border-border bg-card overflow-hidden transition-colors"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              className={`w-full text-left flex items-center justify-between gap-3 font-bold text-foreground hover:bg-accent/40 cursor-pointer ${
                compact ? "p-4 text-xs" : "p-5 text-sm"
              }`}
            >
              <span>{faq.q}</span>
              <ChevronDown
                size={16}
                className={`text-muted-foreground shrink-0 transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-primary" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div
                className={`text-muted-foreground leading-relaxed border-t border-border/50 ${
                  compact ? "p-4 pt-3 text-xs" : "px-5 pb-5 pt-3 text-xs md:text-sm"
                }`}
              >
                {faq.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
