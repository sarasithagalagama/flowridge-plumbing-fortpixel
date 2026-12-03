"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Download, Info, Printer, RotateCcw, Check } from "lucide-react";
import { SERVICES } from "@/data/services";
import {
  COMPLEXITY_OPTIONS,
  PROPERTY_TYPE_OPTIONS,
  TIMING_OPTIONS,
  calculateEstimate,
  formatUSD,
  formatUSDRange,
} from "@/data/estimator";
import { useFlowridgeStore } from "@/store/useFlowridgeStore";

export function FullCostEstimator() {
  const {
    selectedServiceSlugs,
    propertyType,
    complexity,
    timing,
    selectedOptionIds,
    toggleServiceSlug,
    setPropertyType,
    setComplexity,
    setTiming,
    toggleOptionId,
    resetEstimator,
  } = useFlowridgeStore();

  const selectedServices = SERVICES.filter((s) =>
    selectedServiceSlugs.includes(s.slug)
  );

  const availableOptions = selectedServices.flatMap((s) =>
    s.additionalOptions.map((opt) => ({
      ...opt,
      serviceName: s.shortName,
    }))
  );

  const breakdown = calculateEstimate({
    services: selectedServices,
    propertyType,
    complexity,
    timing,
    selectedOptionIds,
  });

  const handleExport = () => {
    const payload = {
      brand: "FLOWRIDGE — Plumbing & Home Services",
      notice:
        "Illustrative portfolio estimate only. Not a binding professional quotation.",
      selectedServices: selectedServices.map((s) => s.name),
      propertyType,
      complexity,
      timing,
      additionalOptions: availableOptions
        .filter((o) => selectedOptionIds.includes(o.id))
        .map((o) => o.label),
      estimatedRangeUSD: formatUSDRange(
        breakdown.totalMinCents,
        breakdown.totalMaxCents
      ),
      generatedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "flowridge-estimate.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left: 5-Step Configuration */}
      <div className="lg:col-span-7 space-y-8">
        {/* Step 1: Services */}
        <section className="bg-white rounded-3xl p-6 md:p-7 border border-slate-200/90">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-[#142238]">
              1. Choose one or more services
            </h2>
            <span className="text-xs font-semibold text-[#104D91]">
              {selectedServices.length} selected
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {SERVICES.map((srv) => {
              const active = selectedServiceSlugs.includes(srv.slug);
              return (
                <button
                  key={srv.id}
                  type="button"
                  onClick={() => toggleServiceSlug(srv.slug)}
                  className={`flex items-center justify-between gap-3 p-3.5 rounded-xl border text-left transition-colors ${
                    active
                      ? "bg-[#EAF2F9] border-[#104D91] text-[#142238]"
                      : "bg-[#F5F6F8] border-transparent text-[#172332] hover:border-slate-300"
                  }`}
                >
                  <div>
                    <div className="text-sm font-bold">{srv.name}</div>
                    <div className="text-xs text-[#5C6672]">
                      Base {formatUSDRange(srv.baseMinCents, srv.baseMaxCents)}
                    </div>
                  </div>
                  <span
                    className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 ${
                      active
                        ? "bg-[#104D91] text-white"
                        : "bg-white border border-slate-300"
                    }`}
                  >
                    {active && <Check className="w-3.5 h-3.5" />}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Step 2: Property Type */}
        <section className="bg-white rounded-3xl p-6 md:p-7 border border-slate-200/90">
          <h2 className="text-lg font-bold text-[#142238] mb-4">2. Property type</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {PROPERTY_TYPE_OPTIONS.map((prop) => {
              const active = propertyType === prop.value;
              return (
                <button
                  key={prop.value}
                  type="button"
                  onClick={() => setPropertyType(prop.value)}
                  className={`p-4 rounded-xl border text-left transition-colors ${
                    active
                      ? "bg-[#142238] text-white border-[#142238]"
                      : "bg-[#F5F6F8] text-[#172332] border-transparent hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold">{prop.label}</span>
                    <span
                      className={`text-xs font-semibold ${
                        active ? "text-[#FF9A7A]" : "text-[#5C6672]"
                      }`}
                    >
                      ×{prop.multiplier.toFixed(1)}
                    </span>
                  </div>
                  <div
                    className={`text-xs mt-1 ${
                      active ? "text-[#EAF2F9]/80" : "text-[#5C6672]"
                    }`}
                  >
                    {prop.note}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Step 3: Job Complexity */}
        <section className="bg-white rounded-3xl p-6 md:p-7 border border-slate-200/90">
          <h2 className="text-lg font-bold text-[#142238] mb-4">3. Job complexity</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {COMPLEXITY_OPTIONS.map((comp) => {
              const active = complexity === comp.value;
              return (
                <button
                  key={comp.value}
                  type="button"
                  onClick={() => setComplexity(comp.value)}
                  className={`p-4 rounded-xl border text-left transition-colors ${
                    active
                      ? "bg-[#142238] text-white border-[#142238]"
                      : "bg-[#F5F6F8] text-[#172332] border-transparent hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-bold">{comp.label}</span>
                  </div>
                  <p
                    className={`text-xs leading-relaxed ${
                      active ? "text-[#EAF2F9]/85" : "text-[#5C6672]"
                    }`}
                  >
                    {comp.description}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Step 4: Timing */}
        <section className="bg-white rounded-3xl p-6 md:p-7 border border-slate-200/90">
          <h2 className="text-lg font-bold text-[#142238] mb-4">
            4. Preferred service timing
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {TIMING_OPTIONS.map((t) => {
              const active = timing === t.value;
              return (
                <button
                  key={t.value}
                  type="button"
                  onClick={() => setTiming(t.value)}
                  className={`p-4 rounded-xl border text-left transition-colors ${
                    active
                      ? "bg-[#104D91] text-white border-[#104D91]"
                      : "bg-[#F5F6F8] text-[#172332] border-transparent hover:border-slate-300"
                  }`}
                >
                  <div className="text-sm font-bold mb-1">{t.label}</div>
                  <p
                    className={`text-xs leading-relaxed ${
                      active ? "text-[#EAF2F9]/90" : "text-[#5C6672]"
                    }`}
                  >
                    {t.description}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Step 5: Additional Options */}
        {availableOptions.length > 0 && (
          <section className="bg-white rounded-3xl p-6 md:p-7 border border-slate-200/90">
            <h2 className="text-lg font-bold text-[#142238] mb-4">
              5. Optional service additions
            </h2>
            <div className="space-y-2.5">
              {availableOptions.map((opt) => {
                const active = selectedOptionIds.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => toggleOptionId(opt.id)}
                    className={`w-full flex items-center justify-between gap-4 p-4 rounded-xl border text-left transition-colors ${
                      active
                        ? "bg-[#F47750]/15 border-[#F47750] text-[#142238]"
                        : "bg-[#F5F6F8] border-transparent text-[#172332] hover:border-slate-300"
                    }`}
                  >
                    <div>
                      <div className="text-sm font-bold">
                        {opt.label}{" "}
                        <span className="text-xs font-normal text-[#5C6672]">
                          ({opt.serviceName})
                        </span>
                      </div>
                      <div className="text-xs text-[#5C6672] mt-0.5">{opt.description}</div>
                    </div>
                    <span className="text-sm font-bold text-[#142238] shrink-0">
                      +{formatUSD(opt.priceCents)}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        )}
      </div>

      {/* Right: Sticky Breakdown Summary */}
      <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
        <div className="bg-[#142238] text-white rounded-3xl p-6 md:p-8 space-y-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF9A7A]">
              ESTIMATE SUMMARY
            </span>
            <div className="text-4xl font-extrabold tracking-tight mt-2">
              {formatUSDRange(breakdown.totalMinCents, breakdown.totalMaxCents)}
            </div>
            <p className="text-xs text-[#EAF2F9]/80 mt-1">
              Illustrative USD range based on your current selections
            </p>
          </div>

          <div className="space-y-3 pt-4 border-t border-white/15 text-sm">
            <div className="flex justify-between">
              <span className="text-[#EAF2F9]/80">Base service range</span>
              <span className="font-semibold">
                {formatUSDRange(breakdown.baseMinCents, breakdown.baseMaxCents)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#EAF2F9]/80">Property multiplier</span>
              <span className="font-semibold">×{breakdown.propertyMultiplier.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#EAF2F9]/80">Complexity multiplier</span>
              <span className="font-semibold">×{breakdown.complexityMultiplier.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#EAF2F9]/80">Timing multiplier</span>
              <span className="font-semibold">×{breakdown.timingMultiplier.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#EAF2F9]/80">Additional options</span>
              <span className="font-semibold">
                +{formatUSD(breakdown.additionalOptionsCents)}
              </span>
            </div>
          </div>

          <div className="pt-2 space-y-3 no-print">
            <Link
              href="/request-service"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#F47750] hover:bg-[#e5633a] text-[#142238] font-bold text-sm px-6 py-3.5 rounded-full transition-colors"
            >
              <span>Continue to Service Request</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center justify-center gap-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold py-2.5 rounded-full transition-colors"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print</span>
              </button>
              <button
                type="button"
                onClick={handleExport}
                className="inline-flex items-center justify-center gap-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold py-2.5 rounded-full transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export</span>
              </button>
              <button
                type="button"
                onClick={resetEstimator}
                className="inline-flex items-center justify-center gap-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold py-2.5 rounded-full transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>
        </div>

        <div className="bg-[#EAF2F9] rounded-2xl p-4 flex items-start gap-3">
          <Info className="w-5 h-5 text-[#104D91] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs text-[#172332] leading-relaxed">
            This estimate uses illustrative pricing for demonstration purposes. A professional
            assessment would be required for an actual quotation.
          </p>
        </div>
      </aside>
    </div>
  );
}
