import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PhotoFrame } from "@/components/ui/PhotoFrame";

export function FinalCtaSection() {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="container-flowridge">
        <div className="rounded-3xl overflow-hidden bg-[#142238] grid grid-cols-1 lg:grid-cols-12 min-h-[380px] md:min-h-[420px]">
          {/* Left: Clean Navy Text Area */}
          <div className="lg:col-span-6 p-8 md:p-12 lg:p-14 flex flex-col justify-center">
            <h2 className="text-[clamp(2rem,3.4vw,3rem)] font-extrabold text-white leading-[1.1] tracking-tight mb-4">
              Professional care.
              <br />
              One less thing to worry about.
            </h2>
            <p className="text-base md:text-lg text-[#EAF2F9] leading-relaxed mb-8 max-w-md">
              Explore your options and take the next step.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/request-service"
                className="inline-flex items-center gap-2 bg-[#F47750] hover:bg-[#e5633a] text-[#142238] font-bold text-sm md:text-base px-7 py-3.5 rounded-full transition-colors"
              >
                <span>Request a Service</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/cost-estimator"
                className="inline-flex items-center gap-2 bg-white hover:bg-[#EAF2F9] text-[#142238] font-semibold text-sm md:text-base px-7 py-3.5 rounded-full transition-colors"
              >
                Get a Cost Estimate
              </Link>
            </div>
          </div>

          {/* Right: Bright Technician Photography with subtle left-edge transition */}
          <div className="lg:col-span-6 relative min-h-[280px] lg:min-h-[420px] overflow-hidden">
            <img
              src="/images/campaigns/final-cta.jpg"
              alt="Plumbing technician in navy workwear carrying a professional toolbox inside a bright contemporary home"
              loading="lazy"
              className="block w-full h-full object-cover object-center"
            />
            <div
              className="hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#142238] to-transparent pointer-events-none"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
