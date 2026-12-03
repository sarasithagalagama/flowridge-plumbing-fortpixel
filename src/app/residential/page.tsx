import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { formatUSDRange } from "@/data/estimator";
import { PhotoFrame } from "@/components/ui/PhotoFrame";

export const metadata: Metadata = {
  title: "Residential Plumbing Services",
  description:
    "Bathroom plumbing, kitchen plumbing, leak repairs, fixture installation, drain maintenance, and preventive inspections for homes.",
};

export default function ResidentialPage() {
  const residentialServices = SERVICES.filter(
    (s) => s.supportedProperties.includes("house") || s.supportedProperties.includes("apartment")
  );

  return (
    <div className="bg-white">
      <section className="py-14 md:py-20 bg-[#EAF2F9]">
        <div className="container-flowridge grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#C2411A]">
              RESIDENTIAL SERVICES
            </span>
            <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] font-extrabold text-[#142238] leading-[1.1] tracking-tight">
              Professional care
              <br />
              for your home.
            </h1>
            <p className="text-base md:text-lg text-[#5C6672] leading-relaxed">
              From bathroom and kitchen fixtures to leak diagnostics and preventive
              check-ups, explore plumbing services tailored for apartments and houses.
            </p>
            <Link
              href="/request-service"
              className="inline-flex items-center gap-2 bg-[#F47750] hover:bg-[#e5633a] text-[#142238] font-bold text-sm px-6 py-3.5 rounded-full transition-colors"
            >
              <span>Request Residential Service</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden">
              <PhotoFrame
                src="/images/residential/residential-hero.jpg"
                alt="Modern bright residential bathroom with chrome fixtures and clean tilework"
                className="w-full h-full"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-16">
        <div className="container-flowridge">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {residentialServices.map((srv) => (
              <Link
                key={srv.id}
                href={`/services/${srv.slug}`}
                className="group rounded-2xl border border-slate-200 overflow-hidden hover:shadow-md transition-shadow flex flex-col"
              >
                <div className="aspect-[4/3] w-full">
                  <PhotoFrame src={srv.image} alt={srv.imageAlt} className="w-full h-full" />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-semibold text-[#104D91] mb-1">
                      {formatUSDRange(srv.baseMinCents, srv.baseMaxCents)}
                    </div>
                    <h2 className="text-xl font-bold text-[#142238] group-hover:text-[#104D91] mb-2">
                      {srv.name}
                    </h2>
                    <p className="text-sm text-[#5C6672]">{srv.description}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-sm font-semibold text-[#142238]">
                    <span>Explore Service</span>
                    <ArrowRight className="w-4 h-4 text-[#C2411A]" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
