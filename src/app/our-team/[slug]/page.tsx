import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, Info } from "lucide-react";
import { TECHNICIANS, getTechnicianBySlug } from "@/data/technicians";
import { SERVICES } from "@/data/services";
import { PhotoFrame } from "@/components/ui/PhotoFrame";

export function generateStaticParams() {
  return TECHNICIANS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tech = getTechnicianBySlug(slug);
  if (!tech) return { title: "Technician Not Found" };
  return {
    title: `${tech.name} — ${tech.focus}`,
    description: tech.bio,
  };
}

export default async function TechnicianDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tech = getTechnicianBySlug(slug);
  if (!tech) notFound();

  const associatedServices = SERVICES.filter((s) =>
    tech.serviceSlugs.includes(s.slug)
  );

  return (
    <div className="py-12 md:py-16 bg-white">
      <div className="container-flowridge grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5">
          <div className="aspect-[3/4] rounded-3xl overflow-hidden">
            <PhotoFrame
              src={tech.portraitImage}
              alt={tech.portraitAlt}
              className="w-full h-full"
              priority
            />
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C2411A]">
              {tech.focus}
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-[#142238] mt-1">
              {tech.name}
            </h1>
          </div>

          <p className="text-base md:text-lg text-[#5C6672] leading-relaxed">{tech.bio}</p>

          <div className="p-5 rounded-2xl bg-[#F5F6F8]">
            <h2 className="font-bold text-[#142238] mb-1">Working Approach</h2>
            <p className="text-sm text-[#5C6672] leading-relaxed">{tech.approach}</p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#142238] mb-3">
              Associated Services
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {associatedServices.map((srv) => (
                <Link
                  key={srv.id}
                  href={`/services/${srv.slug}`}
                  className="flex items-center justify-between p-4 rounded-2xl border border-slate-200 hover:border-[#104D91] transition-colors"
                >
                  <span className="text-sm font-semibold text-[#142238]">{srv.name}</span>
                  <ArrowRight className="w-4 h-4 text-[#104D91]" />
                </Link>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <Link
              href="/request-service"
              className="inline-flex items-center gap-2 bg-[#F47750] hover:bg-[#e5633a] text-[#142238] font-bold text-sm px-6 py-3.5 rounded-full transition-colors"
            >
              <span>Request a Service</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="p-4 rounded-2xl bg-[#EAF2F9] flex items-start gap-3">
            <Info className="w-5 h-5 text-[#104D91] shrink-0 mt-0.5" />
            <p className="text-xs text-[#172332] leading-relaxed">
              Illustrative profile for portfolio demonstration only. No real licences or
              employment credentials are claimed.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
