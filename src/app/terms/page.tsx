import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use and portfolio disclosures for FLOWRIDGE.",
};

export default function TermsPage() {
  return (
    <div className="py-12 md:py-16 bg-white">
      <div className="container-flowridge max-w-3xl space-y-6">
        <h1 className="text-3xl md:text-4xl font-extrabold text-[#142238]">
          Terms of Use
        </h1>
        <div className="space-y-4 text-sm text-[#172332] leading-relaxed">
          <p>
            <strong>Portfolio Concept:</strong> FLOWRIDGE — Plumbing &amp; Home Services
            is a self-initiated portfolio demonstration by FortPixel and does not represent
            an operating plumbing contractor.
          </p>
          <p>
            <strong>Illustrative Pricing:</strong> All USD figures in the Cost Estimator
            and service catalogue are fictional demonstration values and do not constitute a
            binding quotation.
          </p>
          <p>
            <strong>Safety:</strong> Do not rely on general website content for hazardous
            plumbing, gas, or electrical situations. Always consult a qualified local
            professional.
          </p>
        </div>
      </div>
    </div>
  );
}
