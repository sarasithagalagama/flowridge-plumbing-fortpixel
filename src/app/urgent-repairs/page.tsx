import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { AlertTriangle, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Urgent Repair Information",
  description:
    "Important information regarding urgent plumbing situations and FLOWRIDGE portfolio concept disclosures.",
};

export default function UrgentRepairsPage() {
  return (
    <div className="py-14 md:py-20 bg-[#F5F6F8]">
      <div className="container-flowridge max-w-3xl">
        <div className="bg-white rounded-3xl p-8 md:p-12 border border-slate-200 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F47750]/15 text-[#C2411A] text-xs font-bold uppercase tracking-wider">
            <AlertTriangle className="w-4 h-4" />
            <span>Important Notice</span>
          </div>

          <h1 className="text-3xl md:text-4xl font-extrabold text-[#142238] leading-tight">
            Urgent plumbing repair information.
          </h1>

          <p className="text-base text-[#172332] leading-relaxed">
            <strong>FLOWRIDGE</strong> is a self-initiated portfolio concept website
            designed and developed by FortPixel. It does not operate a live plumbing
            dispatch service and cannot provide 24/7 emergency assistance.
          </p>

          <div className="p-5 rounded-2xl bg-[#EAF2F9] space-y-2">
            <h2 className="font-bold text-[#142238]">
              If you have a real urgent plumbing situation:
            </h2>
            <ul className="list-disc pl-5 text-sm text-[#172332] space-y-1.5">
              <li>
                Locate and close your property&apos;s main water shut-off valve if it is safe
                to do so.
              </li>
              <li>
                If you smell gas or suspect an electrical hazard near water, leave the area
                and contact your local emergency or utility provider immediately.
              </li>
              <li>
                Contact an appropriately licensed local plumbing service provider in your
                area.
              </li>
            </ul>
          </div>

          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 bg-[#142238] text-white text-sm font-semibold px-6 py-3 rounded-full"
            >
              <span>Browse Service Catalogue</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/"
              className="inline-flex items-center px-6 py-3 rounded-full border border-slate-300 text-sm font-semibold text-[#142238]"
            >
              Return Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
