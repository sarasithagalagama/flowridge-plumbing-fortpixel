import React from "react";
import type { Metadata } from "next";
import { ServiceRequestWizard } from "@/components/booking/ServiceRequestWizard";

export const metadata: Metadata = {
  title: "Request Service",
  description:
    "Configure your plumbing service request preferences, preferred date, and review your illustrative summary.",
};

export default function RequestServicePage() {
  return (
    <div className="py-12 md:py-16 bg-[#F5F6F8]">
      <div className="container-flowridge">
        <div className="max-w-2xl mb-10">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#C2411A] mb-2.5">
            SERVICE REQUEST
          </span>
          <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] font-extrabold text-[#142238] leading-[1.1] tracking-tight mb-4">
            Plan your service request.
          </h1>
          <p className="text-base md:text-lg text-[#5C6672] leading-relaxed">
            Follow the steps below to organize your service preferences and generate a
            printable summary.
          </p>
        </div>

        <ServiceRequestWizard />
      </div>
    </div>
  );
}
