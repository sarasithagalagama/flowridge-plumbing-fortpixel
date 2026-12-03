import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Info } from "lucide-react";
import { TECHNICIANS } from "@/data/technicians";
import { PhotoFrame } from "@/components/ui/PhotoFrame";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the illustrative FLOWRIDGE technician profiles for residential plumbing, installations, and diagnostics.",
};

export default function OurTeamPage() {
  return (
    <div className="py-12 md:py-16 bg-white">
      <div className="container-flowridge space-y-10">
        <div className="max-w-2xl">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#C2411A] mb-2.5">
            OUR TEAM
          </span>
          <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] font-extrabold text-[#142238] leading-[1.1] tracking-tight mb-4">
            Dedicated plumbing specialists.
          </h1>
          <p className="text-base md:text-lg text-[#5C6672] leading-relaxed">
            Each technician focus area is structured around clear communication, tidy
            workmanship, and practical home solutions.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-[#EAF2F9] flex items-start gap-3 max-w-2xl">
          <Info className="w-5 h-5 text-[#104D91] shrink-0 mt-0.5" />
          <p className="text-xs text-[#172332] leading-relaxed">
            Illustrative disclosure: The technician profiles below are fictional portfolio
            identities created for this website concept.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TECHNICIANS.map((tech) => (
            <Link
              key={tech.id}
              href={`/our-team/${tech.slug}`}
              className="group rounded-3xl bg-[#F5F6F8] overflow-hidden border border-slate-200/70 flex flex-col hover:shadow-md transition-shadow"
            >
              <div className="aspect-[3/4] w-full overflow-hidden">
                <PhotoFrame
                  src={tech.portraitImage}
                  alt={tech.portraitAlt}
                  className="w-full h-full"
                  imgClassName="group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#104D91]">
                    {tech.focus}
                  </span>
                  <h2 className="text-xl font-bold text-[#142238] mt-1 mb-2">
                    {tech.name}
                  </h2>
                  <p className="text-sm text-[#5C6672] leading-relaxed">{tech.bio}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-200/80 flex items-center justify-between text-sm font-semibold text-[#142238]">
                  <span>View Profile</span>
                  <ArrowRight className="w-4 h-4 text-[#C2411A]" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
