import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeaturedServices } from "@/data/services";
import { formatUSD } from "@/data/estimator";
import { PhotoFrame } from "@/components/ui/PhotoFrame";

export function FeaturedServicesSection() {
  const featured = getFeaturedServices();

  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="container-flowridge">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
          <div>
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#C2411A] mb-2.5">
              WHAT WE DO
            </span>
            <h2 className="text-[clamp(2rem,3.5vw,3rem)] font-extrabold text-[#142238] leading-[1.12] tracking-tight">
              Practical solutions.
              <br />
              Professional care.
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#104D91] hover:text-[#142238] transition-colors"
          >
            <span>Explore all 10 services</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((service) => (
            <Link
              key={service.id}
              href={`/services/${service.slug}`}
              className="group flex flex-col rounded-2xl bg-[#F5F6F8] hover:bg-[#EAF2F9]/60 overflow-hidden transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#104D91]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <PhotoFrame
                  src={service.image}
                  alt={service.imageAlt}
                  className="w-full h-full"
                  imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex-1 p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#104D91]">
                      {service.category}
                    </span>
                    <span className="text-xs font-semibold text-[#5C6672]">
                      From {formatUSD(service.baseMinCents)}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-[#142238] mb-2 group-hover:text-[#104D91] transition-colors">
                    {service.name}
                  </h3>
                  <p className="text-sm text-[#5C6672] leading-relaxed">
                    {service.description}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-200/80 flex items-center justify-between text-sm font-semibold text-[#142238]">
                  <span>Explore Service</span>
                  <ArrowRight className="w-4 h-4 text-[#C2411A] transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
