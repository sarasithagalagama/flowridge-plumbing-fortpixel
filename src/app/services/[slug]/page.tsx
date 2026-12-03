import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, Clock, ShieldAlert } from "lucide-react";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { TECHNICIANS } from "@/data/technicians";
import { formatUSDRange } from "@/data/estimator";
import { PhotoFrame } from "@/components/ui/PhotoFrame";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.name,
    description: service.description,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const relatedServices = SERVICES.filter((s) =>
    service.relatedSlugs.includes(s.slug)
  );
  const assignedTechs = TECHNICIANS.filter((t) =>
    service.technicianSlugs.includes(t.slug)
  );

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-[#142238] text-white py-12 md:py-16">
        <div className="container-flowridge">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FF9A7A]">
                <span>{service.category}</span>
                <span>•</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {service.estimatedDuration}
                </span>
              </div>
              <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] font-extrabold leading-[1.1] tracking-tight">
                {service.name}
              </h1>
              <p className="text-base md:text-lg text-[#EAF2F9]/90 leading-relaxed">
                {service.overview}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href="/request-service"
                  className="inline-flex items-center gap-2 bg-[#F47750] hover:bg-[#e5633a] text-[#142238] font-bold text-sm px-6 py-3.5 rounded-full transition-colors"
                >
                  <span>Request This Service</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/cost-estimator"
                  className="inline-flex items-center bg-white hover:bg-[#EAF2F9] text-[#142238] font-semibold text-sm px-6 py-3.5 rounded-full transition-colors"
                >
                  Estimate Cost ({formatUSDRange(service.baseMinCents, service.baseMaxCents)})
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden">
                <PhotoFrame
                  src={service.image}
                  alt={service.imageAlt}
                  className="w-full h-full"
                  priority
                  darkFallback
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Details Grid */}
      <section className="py-14 md:py-16">
        <div className="container-flowridge grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-10">
            {/* Common Reasons */}
            <div>
              <h2 className="text-2xl font-bold text-[#142238] mb-4">
                Common reasons for requesting this service
              </h2>
              <ul className="space-y-3">
                {service.commonReasons.map((reason) => (
                  <li key={reason} className="flex items-start gap-3 text-[#172332]">
                    <CheckCircle2
                      className="w-5 h-5 text-[#104D91] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-base leading-relaxed">{reason}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Assessment Process */}
            <div>
              <h2 className="text-2xl font-bold text-[#142238] mb-4">
                Typical assessment process
              </h2>
              <div className="space-y-3">
                {service.assessmentProcess.map((step, idx) => (
                  <div
                    key={step}
                    className="flex items-start gap-4 p-4 rounded-2xl bg-[#F5F6F8]"
                  >
                    <span className="w-7 h-7 rounded-lg bg-[#142238] text-white text-xs font-bold flex items-center justify-center shrink-0">
                      0{idx + 1}
                    </span>
                    <p className="text-sm md:text-base text-[#172332] leading-relaxed">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Safety Notice */}
            <div className="p-5 rounded-2xl bg-[#EAF2F9] border border-[#104D91]/20 flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-[#104D91] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-sm text-[#172332] leading-relaxed">
                For potentially hazardous situations—such as active burst pipes, gas odours, or
                electrical water-heating faults—please contact an appropriate qualified local
                professional rather than attempting DIY repairs.
              </p>
            </div>

            {/* FAQs */}
            {service.faqs.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-[#142238] mb-4">
                  Frequently asked questions
                </h2>
                <div className="space-y-3">
                  {service.faqs.map((faq) => (
                    <div
                      key={faq.question}
                      className="p-5 rounded-2xl border border-slate-200 bg-white"
                    >
                      <h3 className="font-bold text-[#142238] mb-1.5">{faq.question}</h3>
                      <p className="text-sm text-[#5C6672] leading-relaxed">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-5 space-y-8">
            {/* Illustrative Pricing Card */}
            <div className="p-6 rounded-3xl bg-[#F5F6F8] border border-slate-200/80 space-y-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#5C6672]">
                Illustrative Base Range
              </span>
              <div className="text-3xl font-extrabold text-[#142238]">
                {formatUSDRange(service.baseMinCents, service.baseMaxCents)}
              </div>
              <p className="text-xs text-[#5C6672] leading-relaxed">
                Fictional portfolio catalogue range in USD. Final pricing depends on property
                type, complexity, and on-site assessment.
              </p>
              <div className="pt-2 flex flex-col gap-2.5">
                <Link
                  href="/cost-estimator"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#142238] hover:bg-[#104D91] text-white text-sm font-semibold px-5 py-3 rounded-full transition-colors"
                >
                  Open Cost Estimator
                </Link>
                <Link
                  href="/request-service"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#F47750] hover:bg-[#e5633a] text-[#142238] text-sm font-bold px-5 py-3 rounded-full transition-colors"
                >
                  Request Service
                </Link>
              </div>
            </div>

            {/* Technicians */}
            <div>
              <h3 className="text-lg font-bold text-[#142238] mb-3">
                Illustrative Team Focus
              </h3>
              <div className="space-y-3">
                {assignedTechs.map((tech) => (
                  <Link
                    key={tech.id}
                    href={`/our-team/${tech.slug}`}
                    className="flex items-center gap-4 p-3.5 rounded-2xl border border-slate-200 hover:border-[#104D91] transition-colors"
                  >
                    <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0">
                      <PhotoFrame
                        src={tech.portraitImage}
                        alt={tech.portraitAlt}
                        className="w-full h-full"
                      />
                    </div>
                    <div>
                      <div className="font-bold text-sm text-[#142238]">{tech.name}</div>
                      <div className="text-xs text-[#5C6672]">{tech.focus}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Related Services */}
            {relatedServices.length > 0 && (
              <div>
                <h3 className="text-lg font-bold text-[#142238] mb-3">Related Services</h3>
                <div className="space-y-2.5">
                  {relatedServices.map((rel) => (
                    <Link
                      key={rel.id}
                      href={`/services/${rel.slug}`}
                      className="flex items-center justify-between p-3.5 rounded-2xl bg-[#F5F6F8] hover:bg-[#EAF2F9] transition-colors"
                    >
                      <span className="text-sm font-semibold text-[#142238]">{rel.name}</span>
                      <ArrowRight className="w-4 h-4 text-[#104D91]" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </section>
    </div>
  );
}
