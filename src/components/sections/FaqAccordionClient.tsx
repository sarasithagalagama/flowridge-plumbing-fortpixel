"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { GENERAL_FAQS } from "@/data/faq";

export function FaqAccordionClient() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {GENERAL_FAQS.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={faq.question}
            className="bg-white rounded-2xl border border-slate-200 overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 p-5 text-left font-bold text-[#142238] hover:bg-[#F5F6F8]/60 transition-colors"
            >
              <span>{faq.question}</span>
              <ChevronDown
                className={`w-5 h-5 text-[#104D91] shrink-0 transition-transform ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-5 text-sm text-[#5C6672] leading-relaxed">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
