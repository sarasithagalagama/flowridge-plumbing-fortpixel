"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Info, Printer } from "lucide-react";
import { useFlowridgeStore } from "@/store/useFlowridgeStore";
import { SERVICES } from "@/data/services";

export function RequestSummaryClient() {
  const lastSummary = useFlowridgeStore((s) => s.lastSummary);

  if (!lastSummary) {
    return (
      <div className="bg-white rounded-3xl p-8 md:p-12 text-center border border-slate-200 max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-[#142238] mb-3">
          No service request summary yet
        </h1>
        <p className="text-sm text-[#5C6672] mb-6">
          Use the Service Request builder to select your plumbing services and preferences.
        </p>
        <Link
          href="/request-service"
          className="inline-flex items-center px-6 py-3 rounded-full bg-[#F47750] text-[#142238] font-bold text-sm"
        >
          Start Service Request
        </Link>
      </div>
    );
  }

  const selectedServices = SERVICES.filter((s) =>
    lastSummary.serviceSlugs.includes(s.slug)
  );

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="bg-white rounded-3xl p-6 md:p-10 border border-slate-200 space-y-6">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#104D91] mb-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>Local Preview Generated</span>
            </div>
            <h1 className="text-3xl font-extrabold text-[#142238]">
              Your service request summary.
            </h1>
          </div>
          <div className="bg-[#EAF2F9] px-4 py-2 rounded-xl text-right">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#5C6672]">
              Reference
            </div>
            <div className="text-base font-extrabold text-[#142238]">
              {lastSummary.referenceId}
            </div>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#EAF2F9] border border-[#104D91]/20 flex items-start gap-3">
          <Info className="w-5 h-5 text-[#104D91] shrink-0 mt-0.5" />
          <p className="text-sm text-[#172332] font-medium">
            No actual service request has been submitted, and no technician has been
            dispatched. This summary is generated locally for portfolio demonstration.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 text-sm">
          <div className="space-y-2">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#5C6672]">
              Selected Services
            </div>
            <ul className="space-y-1 font-bold text-[#142238]">
              {selectedServices.map((s) => (
                <li key={s.id}>• {s.name}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#5C6672]">
              Illustrative Estimate
            </div>
            <div className="text-2xl font-extrabold text-[#142238]">
              {lastSummary.estimatedRangeLabel}
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#5C6672]">
              Property &amp; Area
            </div>
            <div className="font-semibold text-[#142238] capitalize">
              {lastSummary.propertyType} • {lastSummary.serviceArea}
            </div>
            <div className="text-[#5C6672]">
              Affected fixtures: {lastSummary.affectedFixtures}
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#5C6672]">
              Preferred Schedule
            </div>
            <div className="font-semibold text-[#142238]">
              {lastSummary.preferredDate}
            </div>
            <div className="text-[#5C6672]">{lastSummary.preferredTimeSlot}</div>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center gap-3 no-print">
          <Link
            href="/request-service"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-slate-300 text-sm font-semibold text-[#142238] hover:bg-[#F5F6F8]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Edit Request</span>
          </Link>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#142238] text-white text-sm font-semibold hover:bg-[#104D91]"
          >
            <Printer className="w-4 h-4" />
            <span>Print Summary</span>
          </button>
          <Link
            href="/"
            className="inline-flex items-center px-5 py-2.5 rounded-full bg-[#F47750] text-[#142238] text-sm font-bold hover:bg-[#e5633a] ml-auto"
          >
            Return to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
