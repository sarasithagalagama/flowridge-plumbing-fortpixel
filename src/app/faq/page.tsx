import React from "react";
import type { Metadata } from "next";
import { FaqAccordionClient } from "@/components/sections/FaqAccordionClient";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about FLOWRIDGE, illustrative cost estimates, and the service request demonstration.",
};

export default function FaqPage() {
  return (
    <div className="py-12 md:py-16 bg-[#F5F6F8]">
      <div className="container-flowridge max-w-3xl space-y-8">
        <div>
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#C2411A] mb-2.5">
            FAQ
          </span>
          <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] font-extrabold text-[#142238] leading-[1.1] tracking-tight mb-4">
            Frequently asked questions.
          </h1>
          <p className="text-base md:text-lg text-[#5C6672] leading-relaxed">
            Clear answers about how the FLOWRIDGE website concept, estimator, and service
            request preview work.
          </p>
        </div>

        <FaqAccordionClient />
      </div>
    </div>
  );
}
