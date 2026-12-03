import React from "react";
import type { Metadata } from "next";
import { ServicesCatalogClient } from "@/components/services/ServicesCatalogClient";

export const metadata: Metadata = {
  title: "Plumbing Services",
  description:
    "Explore FLOWRIDGE residential, diagnostic, installation, and commercial plumbing services with illustrative USD pricing.",
};

export default function ServicesPage() {
  return (
    <div className="py-12 md:py-16 bg-white">
      <div className="container-flowridge">
        <div className="max-w-2xl mb-10">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#C2411A] mb-2.5">
            SERVICE CATALOGUE
          </span>
          <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] font-extrabold text-[#142238] leading-[1.1] tracking-tight mb-4">
            Plumbing services for every part of your property.
          </h1>
          <p className="text-base md:text-lg text-[#5C6672] leading-relaxed">
            Browse our full catalogue of residential and commercial plumbing services. All
            displayed ranges are illustrative USD catalogue values.
          </p>
        </div>

        <ServicesCatalogClient />
      </div>
    </div>
  );
}
