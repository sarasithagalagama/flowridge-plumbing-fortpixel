"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Wrench, Droplets, Waves, CalendarCheck } from "lucide-react";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { useFlowridgeStore } from "@/store/useFlowridgeStore";

const SHORTCUTS = [
  {
    label: "General Plumbing",
    sub: "Valves, taps & everyday repairs",
    slug: "general-plumbing",
    href: "/services/general-plumbing",
    icon: Wrench,
    isPrimary: false,
  },
  {
    label: "Leak Repairs",
    sub: "Moisture diagnostics & sealing",
    slug: "leak-detection-repair",
    href: "/services/leak-detection-repair",
    icon: Droplets,
    isPrimary: false,
  },
  {
    label: "Drain & Pipe Care",
    sub: "Mechanical clearing & flow checks",
    slug: "drain-cleaning",
    href: "/services/drain-cleaning",
    icon: Waves,
    isPrimary: false,
  },
  {
    label: "Request a Service",
    sub: "Schedule your visit",
    slug: "",
    href: "/request-service",
    icon: CalendarCheck,
    isPrimary: true,
  },
];

export function HeroSection() {
  const router = useRouter();
  const setSingleServiceSlug = useFlowridgeStore((s) => s.setSingleServiceSlug);

  const handleShortcut = (item: (typeof SHORTCUTS)[number]) => {
    if (item.slug) {
      setSingleServiceSlug(item.slug);
    }
    router.push(item.href);
  };

  return (
    <section className="relative bg-white">
      {/* Desktop Hero (md and up) */}
      <div className="hidden md:flex flowridge-hero">
        {/* Layer 1: Full-width background photograph */}
        <div className="flowridge-hero-media">
          <img
            src="/images/hero/desktop-hero.jpg"
            alt="Plumbing technician in navy workwear inspecting a copper pipe connection in a bright residential utility room"
            loading="eager"
            decoding="sync"
          />
        </div>
        {/* Layer 2: Localized left-to-right navy gradient */}
        <div className="flowridge-hero-overlay" aria-hidden="true" />

        {/* Layer 3: Left-aligned hero content */}
        <div className="flowridge-hero-content">
          <div className="flowridge-hero-copy">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.16em] text-[#FFB29A] mb-4">
              PROFESSIONAL PLUMBING &amp; HOME CARE
            </span>
            <h1 className="text-[clamp(48px,5vw,76px)] font-extrabold text-white leading-[1.05] tracking-tight mb-5">
              Plumbing problems.
              <br />
              Professional solutions.
            </h1>
            <p className="text-base lg:text-lg text-[#EAF2F9] leading-relaxed mb-8 max-w-lg">
              From everyday repairs to complete installations, discover practical plumbing
              solutions for your home and business.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/request-service"
                className="inline-flex items-center gap-2 bg-[#F47750] hover:bg-[#e5633a] text-[#142238] font-bold text-sm lg:text-base px-7 py-3.5 rounded-full transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Request a Service</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/cost-estimator"
                className="inline-flex items-center gap-2 bg-white hover:bg-[#EAF2F9] text-[#142238] font-semibold text-sm lg:text-base px-7 py-3.5 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F47750]"
              >
                Get a Cost Estimate
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Hero (below md) — Independent 3:4 portrait layout */}
      <div className="md:hidden bg-[#142238] text-white">
        <div className="relative w-full aspect-[3/4] max-h-[420px] overflow-hidden">
          <PhotoFrame
            src="/images/hero/desktop-hero.jpg"
            alt="Plumbing technician in navy workwear working on residential copper pipework"
            className="w-full h-full"
            imgClassName="object-cover object-right"
            priority
            darkFallback
          />
          <div
            className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#142238] to-transparent pointer-events-none"
            aria-hidden="true"
          />
        </div>

        <div className="container-flowridge pt-5 pb-7 px-5">
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.14em] text-[#FF9A7A] mb-2">
            PROFESSIONAL PLUMBING &amp; HOME CARE
          </span>
          <h1 className="text-[clamp(30px,9vw,44px)] font-extrabold text-white leading-[1.08] tracking-tight mb-3">
            Plumbing problems.
            <br />
            Professional solutions.
          </h1>
          <p className="text-sm sm:text-base text-[#EAF2F9] leading-relaxed mb-5">
            From everyday repairs to complete installations, discover practical plumbing
            solutions for your home and business.
          </p>
          <div className="flex flex-col gap-3">
            <Link
              href="/request-service"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#F47750] hover:bg-[#e5633a] text-[#142238] font-bold text-sm px-5 py-3.5 rounded-full transition-colors"
            >
              <span>Request a Service</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/cost-estimator"
              className="w-full inline-flex items-center justify-center bg-white text-[#142238] font-semibold text-sm px-5 py-3.5 rounded-full transition-colors"
            >
              Get a Cost Estimate
            </Link>
          </div>
        </div>
      </div>

      {/* Floating Service Shortcuts (Overlaps bottom hero on desktop, 2-col grid on mobile) */}
      <div className="container-flowridge relative z-20 pt-6 md:pt-0 md:-mt-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 md:gap-4">
          {SHORTCUTS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleShortcut(item)}
                className={`group text-left rounded-2xl p-5 md:p-6 transition-all shadow-md hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#104D91] ${
                  item.isPrimary
                    ? "bg-[#F47750] hover:bg-[#e5633a] text-[#142238]"
                    : "bg-white hover:bg-[#EAF2F9]/70 text-[#142238] border border-slate-200/90"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`inline-flex items-center justify-center w-11 h-11 rounded-xl ${
                      item.isPrimary
                        ? "bg-[#142238]/15 text-[#142238]"
                        : "bg-[#EAF2F9] text-[#104D91]"
                    }`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <ArrowRight
                    className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${
                      item.isPrimary ? "text-[#142238]" : "text-[#104D91]"
                    }`}
                    aria-hidden="true"
                  />
                </div>
                <div className="font-bold text-base leading-snug text-[#142238]">
                  {item.label}
                </div>
                <div
                  className={`text-xs md:text-sm mt-1 leading-snug ${
                    item.isPrimary ? "text-[#142238]/85 font-medium" : "text-[#5C6672]"
                  }`}
                >
                  {item.sub}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
