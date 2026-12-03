import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { MaintenanceChecklistClient } from "@/components/sections/MaintenanceChecklistClient";

export const metadata: Metadata = {
  title: "Preventive Maintenance",
  description:
    "Routine fixture inspection, drain maintenance, water system checks, and an interactive printable checklist.",
};

export default function MaintenancePage() {
  return (
    <div className="py-12 md:py-16 bg-[#F5F6F8]">
      <div className="container-flowridge space-y-10">
        <div className="max-w-2xl">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#C2411A] mb-2.5">
            PREVENTIVE MAINTENANCE
          </span>
          <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] font-extrabold text-[#142238] leading-[1.1] tracking-tight mb-4">
            Proactive care for everyday peace of mind.
          </h1>
          <p className="text-base md:text-lg text-[#5C6672] leading-relaxed mb-6">
            Routine fixture inspections, drain care, and seasonal checks help identify minor
            wear early.
          </p>
          <Link
            href="/services/preventive-maintenance"
            className="inline-flex items-center gap-2 bg-[#F47750] hover:bg-[#e5633a] text-[#142238] font-bold text-sm px-6 py-3 rounded-full transition-colors"
          >
            <span>Explore Preventive Maintenance Service</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <MaintenanceChecklistClient />
      </div>
    </div>
  );
}
