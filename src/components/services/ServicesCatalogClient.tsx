"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { SERVICES } from "@/data/services";
import { ServiceCategory } from "@/types";
import { formatUSDRange } from "@/data/estimator";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { useFlowridgeStore } from "@/store/useFlowridgeStore";

const CATEGORIES: ("All" | ServiceCategory)[] = [
  "All",
  "Repairs",
  "Diagnostics",
  "Installations",
  "Maintenance",
  "Commercial",
];

export function ServicesCatalogClient() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"All" | ServiceCategory>("All");
  const setSingleServiceSlug = useFlowridgeStore((s) => s.setSingleServiceSlug);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SERVICES.filter((s) => {
      const matchesCat = category === "All" || s.category === category;
      const matchesQuery =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [query, category]);

  return (
    <div className="space-y-8">
      {/* Search & Category Filter Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-[#F5F6F8] p-4 md:p-5 rounded-2xl">
        <div className="relative w-full lg:w-80">
          <Search
            className="w-4 h-4 text-[#5C6672] absolute left-3.5 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search plumbing services..."
            aria-label="Search plumbing services"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-[#142238] placeholder:text-[#5C6672] focus:outline-none focus:ring-2 focus:ring-[#104D91]"
          />
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Service categories">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                  active
                    ? "bg-[#142238] text-white"
                    : "bg-white text-[#172332] hover:bg-[#EAF2F9] border border-slate-200"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-[#F5F6F8] rounded-2xl">
          <p className="text-base font-semibold text-[#142238]">
            No services matched &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
            className="mt-4 inline-flex items-center px-5 py-2.5 rounded-full bg-[#142238] text-white text-sm font-semibold"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((service) => (
            <div
              key={service.id}
              className="flex flex-col rounded-2xl bg-white border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <Link href={`/services/${service.slug}`} className="aspect-[4/3] w-full overflow-hidden block">
                <PhotoFrame
                  src={service.image}
                  alt={service.imageAlt}
                  className="w-full h-full"
                  imgClassName="hover:scale-[1.03] transition-transform duration-300"
                />
              </Link>
              <div className="flex-1 p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#104D91]">
                      {service.category}
                    </span>
                    <span className="text-xs font-semibold text-[#5C6672]">
                      {formatUSDRange(service.baseMinCents, service.baseMaxCents)}
                    </span>
                  </div>
                  <Link href={`/services/${service.slug}`}>
                    <h2 className="text-xl font-bold text-[#142238] hover:text-[#104D91] transition-colors mb-2">
                      {service.name}
                    </h2>
                  </Link>
                  <p className="text-sm text-[#5C6672] leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#104D91] hover:text-[#142238]"
                  >
                    <span>Details</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/request-service"
                    onClick={() => setSingleServiceSlug(service.slug)}
                    className="inline-flex items-center px-4 py-2 rounded-full bg-[#F47750] hover:bg-[#e5633a] text-[#142238] text-xs font-bold transition-colors"
                  >
                    Request Service
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
