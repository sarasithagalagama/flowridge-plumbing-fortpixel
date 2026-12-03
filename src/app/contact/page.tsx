import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Info } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact information and portfolio disclosures for FLOWRIDGE — Plumbing & Home Services by FortPixel.",
};

export default function ContactPage() {
  return (
    <div className="py-12 md:py-16 bg-[#F5F6F8]">
      <div className="container-flowridge max-w-3xl space-y-8">
        <div>
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#C2411A] mb-2.5">
            CONTACT
          </span>
          <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] font-extrabold text-[#142238] leading-[1.1] tracking-tight mb-4">
            Get in touch.
          </h1>
          <p className="text-base md:text-lg text-[#5C6672] leading-relaxed">
            FLOWRIDGE — Plumbing &amp; Home Services is a self-initiated portfolio concept
            designed &amp; developed by FortPixel.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 space-y-6">
          <div className="p-4 rounded-2xl bg-[#EAF2F9] flex items-start gap-3">
            <Info className="w-5 h-5 text-[#104D91] shrink-0 mt-0.5" />
            <p className="text-sm text-[#172332] leading-relaxed">
              Because this is a portfolio concept website, no physical branch address or
              live telephone dispatch is operated. To explore the interactive booking flow,
              use the Service Request builder.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/request-service"
              className="inline-flex items-center gap-2 bg-[#F47750] hover:bg-[#e5633a] text-[#142238] font-bold text-sm px-6 py-3.5 rounded-full transition-colors"
            >
              <span>Start Service Request</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="https://fortpixel.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3.5 rounded-full border border-slate-300 text-sm font-semibold text-[#142238] hover:bg-[#F5F6F8]"
            >
              Visit FortPixel
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
