import React from "react";
import type { Metadata } from "next";
import { FullCostEstimator } from "@/components/estimator/FullCostEstimator";

export const metadata: Metadata = {
  title: "Interactive Cost Estimator",
  description:
    "Build an illustrative plumbing cost estimate by selecting services, property type, complexity, and timing.",
};

export default function CostEstimatorPage() {
  return (
    <div className="py-12 md:py-16 bg-[#F5F6F8]">
      <div className="container-flowridge">
        <div className="max-w-2xl mb-10">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#C2411A] mb-2.5">
            COST ESTIMATOR
          </span>
          <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] font-extrabold text-[#142238] leading-[1.1] tracking-tight mb-4">
            Build your illustrative plumbing estimate.
          </h1>
          <p className="text-base md:text-lg text-[#5C6672] leading-relaxed">
            Select your service requirements below to see a transparent, itemized USD range.
            Your non-sensitive selections are saved locally so you can continue directly to a
            service request.
          </p>
        </div>

        <FullCostEstimator />
      </div>
    </div>
  );
}
