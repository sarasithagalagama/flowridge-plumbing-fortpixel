"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Info, MapPin } from "lucide-react";
import { useFlowridgeStore } from "@/store/useFlowridgeStore";

const AREAS = [
  {
    name: "Metro Central",
    focus: "Apartments, townhomes, and office suites",
    note: "Illustrative urban coverage zone",
  },
  {
    name: "Northside Residential",
    focus: "Single-family homes and residential renovations",
    note: "Illustrative suburban coverage zone",
  },
  {
    name: "Westwood & Suburbs",
    focus: "Residential plumbing & preventive maintenance",
    note: "Illustrative residential zone",
  },
  {
    name: "Eastgate Business District",
    focus: "Office kitchenettes and commercial restrooms",
    note: "Illustrative commercial zone",
  },
  {
    name: "Southbank Commercial",
    focus: "Multi-fixture commercial properties",
    note: "Illustrative commercial zone",
  },
];

export default function ServiceAreasPage() {
  const { serviceArea, setServiceArea } = useFlowridgeStore();
  const [selected, setSelected] = useState(serviceArea);

  return (
    <div className="py-12 md:py-16 bg-[#F5F6F8]">
      <div className="container-flowridge space-y-10">
        <div className="max-w-2xl">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#C2411A] mb-2.5">
            SERVICE AREAS
          </span>
          <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] font-extrabold text-[#142238] leading-[1.1] tracking-tight mb-4">
            Illustrative coverage zones.
          </h1>
          <p className="text-base md:text-lg text-[#5C6672] leading-relaxed">
            Select a general area below to pre-fill your service request preferences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {AREAS.map((area) => {
            const active = selected === area.name;
            return (
              <button
                key={area.name}
                type="button"
                onClick={() => {
                  setSelected(area.name);
                  setServiceArea(area.name);
                }}
                className={`text-left p-6 rounded-2xl border transition-all ${
                  active
                    ? "bg-[#142238] text-white border-[#142238]"
                    : "bg-white text-[#142238] border-slate-200 hover:border-[#104D91]"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <MapPin
                    className={`w-5 h-5 ${active ? "text-[#FF9A7A]" : "text-[#104D91]"}`}
                  />
                  <span
                    className={`text-[11px] font-semibold uppercase tracking-wider ${
                      active ? "text-[#FF9A7A]" : "text-[#5C6672]"
                    }`}
                  >
                    {active ? "Selected" : "Select Zone"}
                  </span>
                </div>
                <h2 className="text-lg font-bold mb-1">{area.name}</h2>
                <p
                  className={`text-sm ${
                    active ? "text-[#EAF2F9]/85" : "text-[#5C6672]"
                  }`}
                >
                  {area.focus}
                </p>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-[#104D91] shrink-0 mt-0.5" />
            <p className="text-xs text-[#5C6672] leading-relaxed max-w-xl">
              Demonstration coverage system: FLOWRIDGE does not operate physical branches
              or guarantee geographic dispatch.
            </p>
          </div>
          <Link
            href="/request-service"
            className="inline-flex items-center justify-center gap-2 bg-[#F47750] hover:bg-[#e5633a] text-[#142238] font-bold text-sm px-6 py-3 rounded-full shrink-0"
          >
            <span>Continue with {selected}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
