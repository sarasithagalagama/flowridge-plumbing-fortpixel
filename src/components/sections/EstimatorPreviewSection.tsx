"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { SERVICES } from "@/data/services";
import {
  COMPLEXITY_OPTIONS,
  PROPERTY_TYPE_OPTIONS,
  TIMING_OPTIONS,
  calculateEstimate,
  formatUSDRange,
} from "@/data/estimator";
import { useFlowridgeStore } from "@/store/useFlowridgeStore";

export function EstimatorPreviewSection() {
  const {
    selectedServiceSlugs,
    propertyType,
    complexity,
    timing,
    selectedOptionIds,
    setSingleServiceSlug,
    setPropertyType,
    setComplexity,
    setTiming,
    toggleOptionId,
  } = useFlowridgeStore();

  const activeService =
    SERVICES.find((s) => s.slug === selectedServiceSlugs[0]) ?? SERVICES[0];

  const breakdown = calculateEstimate({
    services: [activeService],
    propertyType,
    complexity,
    timing,
    selectedOptionIds,
  });

  return (
    <section className="py-16 md:py-20 bg-[#EAF2F9]">
      <div className="container-flowridge">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#C2411A]">
              INTERACTIVE COST ESTIMATOR
            </span>
            <h2 className="text-[clamp(2rem,3.5vw,3rem)] font-extrabold text-[#142238] leading-[1.12] tracking-tight">
              Know what to expect.
            </h2>
            <p className="text-base md:text-lg text-[#5C6672] leading-relaxed">
              Explore service options and build an estimated cost based on your requirements.
            </p>

            <div className="bg-white/80 rounded-2xl p-4 border border-[#104D91]/15 flex items-start gap-3">
              <Info className="w-5 h-5 text-[#104D91] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-xs text-[#5C6672] leading-relaxed">
                Displayed amounts are illustrative portfolio estimates in USD, not a binding
                professional quotation. An on-site assessment is required for actual pricing.
              </p>
            </div>

            <div className="pt-2">
              <Link
                href="/cost-estimator"
                className="inline-flex items-center gap-2 bg-[#F47750] hover:bg-[#e5633a] text-[#142238] font-bold text-sm md:text-base px-6 py-3.5 rounded-full transition-colors"
              >
                <span>Build Your Estimate</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right White Estimator Panel */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-200/80 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Service Type */}
                <div>
                  <label
                    htmlFor="preview-service"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#5C6672] mb-2"
                  >
                    Service Type
                  </label>
                  <select
                    id="preview-service"
                    value={activeService.slug}
                    onChange={(e) => setSingleServiceSlug(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-[#142238] focus:outline-none focus:ring-2 focus:ring-[#104D91]"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.slug}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Property Type */}
                <div>
                  <label
                    htmlFor="preview-property"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#5C6672] mb-2"
                  >
                    Property Type
                  </label>
                  <select
                    id="preview-property"
                    value={propertyType}
                    onChange={(e) =>
                      setPropertyType(e.target.value as typeof propertyType)
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-[#142238] focus:outline-none focus:ring-2 focus:ring-[#104D91]"
                  >
                    {PROPERTY_TYPE_OPTIONS.map((p) => (
                      <option key={p.value} value={p.value}>
                        {p.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Job Complexity */}
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#5C6672] mb-2">
                  Job Complexity
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {COMPLEXITY_OPTIONS.map((opt) => {
                    const selected = complexity === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setComplexity(opt.value)}
                        className={`text-left px-3.5 py-2.5 rounded-xl border text-sm font-semibold transition-colors ${
                          selected
                            ? "bg-[#142238] text-white border-[#142238]"
                            : "bg-[#F5F6F8] text-[#172332] border-transparent hover:border-slate-300"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Preferred Timing */}
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#5C6672] mb-2">
                  Preferred Service Timing
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {TIMING_OPTIONS.map((opt) => {
                    const selected = timing === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setTiming(opt.value)}
                        className={`text-left px-3.5 py-2.5 rounded-xl border text-sm font-semibold transition-colors ${
                          selected
                            ? "bg-[#104D91] text-white border-[#104D91]"
                            : "bg-[#F5F6F8] text-[#172332] border-transparent hover:border-slate-300"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Optional Add-ons */}
              {activeService.additionalOptions.length > 0 && (
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#5C6672] mb-2">
                    Optional Requirements
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeService.additionalOptions.map((opt) => {
                      const active = selectedOptionIds.includes(opt.id);
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => toggleOptionId(opt.id)}
                          className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-colors ${
                            active
                              ? "bg-[#F47750]/20 border-[#F47750] text-[#142238]"
                              : "bg-white border-slate-300 text-[#5C6672] hover:border-[#104D91]"
                          }`}
                        >
                          + {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Dynamic Total */}
              <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#5C6672]">
                    Illustrative Estimate
                  </span>
                  <div className="text-3xl md:text-4xl font-extrabold text-[#142238] tracking-tight mt-0.5">
                    {formatUSDRange(breakdown.totalMinCents, breakdown.totalMaxCents)}
                  </div>
                </div>
                <Link
                  href="/request-service"
                  className="inline-flex items-center justify-center gap-2 bg-[#142238] hover:bg-[#104D91] text-white text-sm font-semibold px-5 py-3 rounded-full transition-colors"
                >
                  <span>Continue to Request</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
