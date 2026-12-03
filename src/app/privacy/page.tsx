import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy information for the FLOWRIDGE portfolio concept website.",
};

export default function PrivacyPage() {
  return (
    <div className="py-12 md:py-16 bg-white">
      <div className="container-flowridge max-w-3xl space-y-6">
        <h1 className="text-3xl md:text-4xl font-extrabold text-[#142238]">
          Privacy Policy
        </h1>
        <p className="text-base text-[#5C6672] leading-relaxed">
          FLOWRIDGE — Plumbing &amp; Home Services is a static portfolio concept website
          designed and developed by FortPixel.
        </p>
        <div className="space-y-4 text-sm text-[#172332] leading-relaxed">
          <p>
            <strong>No Server Transmission:</strong> Selections made in the Cost Estimator
            and Service Request builder are processed locally in your browser. No personal
            contact details are transmitted to external servers.
          </p>
          <p>
            <strong>Local Storage:</strong> Non-sensitive service preferences (such as
            selected service categories and property type) may be saved in your
            browser&apos;s local storage to preserve your estimator state across pages.
          </p>
        </div>
      </div>
    </div>
  );
}
