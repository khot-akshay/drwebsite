"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

type FAQItem = {
  question: string;
  answer: string;
};

export default function FAQAccordion({ faqs }: { faqs: FAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <div className="border-y border-[#D8D0C0]/70">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        const buttonId = `faq-button-${index}`;
        const panelId = `faq-panel-${index}`;

        return (
          <div key={faq.question} className="border-b border-[#D8D0C0]/60 last:border-b-0">
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggleFAQ(index)}
              className="group flex w-full items-center justify-between gap-6 py-6 text-left"
            >
              <span className="flex items-start gap-4">
                <span
                  className="mt-1 hidden h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#B69B68]/40 text-[11px] font-semibold tracking-[0.18em] text-[#B69B68] sm:flex"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-lg leading-snug text-[#252F1D] transition-colors duration-300 group-hover:text-[#4D5A35] sm:text-xl">
                  {faq.question}
                </span>
              </span>

              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                  isOpen
                    ? "border-[#4D5A35]/30 bg-[#FFFDF8] text-[#4D5A35]"
                    : "border-[#B69B68]/50 text-[#4D5A35] group-hover:border-[#4D5A35]/40 group-hover:text-[#252F1D]"
                }`}
                aria-hidden="true"
              >
                {isOpen ? (
                  <Minus className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Plus className="h-4 w-4" aria-hidden="true" />
                )}
              </span>
            </button>

            <div
              id={panelId}
              className="grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                gridTemplateRows: isOpen ? "1fr" : "0fr",
                opacity: isOpen ? 1 : 0,
              }}
            >
              <div className="min-h-0 overflow-hidden">
                <p className="max-w-2xl pb-7 pr-12 text-[15px] leading-relaxed text-[#727263] sm:pl-12">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
