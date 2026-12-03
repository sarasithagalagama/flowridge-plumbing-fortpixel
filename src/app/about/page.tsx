import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PhotoFrame } from "@/components/ui/PhotoFrame";

export const metadata: Metadata = {
  title: "About FLOWRIDGE",
  description:
    "Learn about the FLOWRIDGE approach to residential and commercial plumbing care, clear communication, and transparent cost estimation.",
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      <section className="py-14 md:py-20 bg-[#F5F6F8]">
        <div className="container-flowridge grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#C2411A]">
              ABOUT FLOWRIDGE
            </span>
            <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] font-extrabold text-[#142238] leading-[1.1] tracking-tight">
              Professional care for the place you call home.
            </h1>
            <p className="text-base md:text-lg text-[#5C6672] leading-relaxed">
              FLOWRIDGE — Plumbing &amp; Home Services is a self-initiated portfolio concept
              created by FortPixel to demonstrate how modern local service businesses can
              present clear information, honest photography, and interactive cost estimation.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 bg-[#142238] text-white text-sm font-semibold px-6 py-3.5 rounded-full"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/cost-estimator"
                className="inline-flex items-center bg-white border border-slate-300 text-[#142238] text-sm font-semibold px-6 py-3.5 rounded-full"
              >
                Try Cost Estimator
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden">
              <PhotoFrame
                src="/images/campaigns/about-approach.jpg"
                alt="FLOWRIDGE plumbing technician working neatly inside a modern home"
                className="w-full h-full"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="container-flowridge max-w-4xl space-y-6">
          <h2 className="text-3xl font-extrabold text-[#142238]">
            Built around clarity and practical usability
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            {[
              {
                title: "Clear Communication",
                text: "Every service page outlines common reasons, assessment steps, and illustrative USD ranges.",
              },
              {
                title: "Transparent Estimation",
                text: "Our interactive estimator lets visitors explore how property type, complexity, and timing affect costs.",
              },
              {
                title: "Concept Integrity",
                text: "No fabricated reviews, fake licences, or misleading emergency claims—just clean design and functional UX.",
              },
            ].map((item) => (
              <div key={item.title} className="p-6 rounded-2xl bg-[#F5F6F8] space-y-2">
                <CheckCircle2 className="w-5 h-5 text-[#104D91]" />
                <h3 className="font-bold text-[#142238]">{item.title}</h3>
                <p className="text-sm text-[#5C6672] leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
