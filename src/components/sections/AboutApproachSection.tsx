import React from "react";
import Link from "next/link";
import { ArrowRight, MessageSquare, ShieldCheck, Wrench } from "lucide-react";
import { PhotoFrame } from "@/components/ui/PhotoFrame";

const PRINCIPLES = [
  {
    icon: MessageSquare,
    title: "Clear Communication",
    description:
      "Straightforward explanations of what needs attention, without confusing technical jargon.",
  },
  {
    icon: ShieldCheck,
    title: "Thoughtful Workmanship",
    description:
      "Clean, careful work inside your home with respect for floors, cabinetry, and fixtures.",
  },
  {
    icon: Wrench,
    title: "Practical Solutions",
    description:
      "Durable repairs and installations matched to your property's actual plumbing layout.",
  },
];

export function AboutApproachSection() {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="container-flowridge">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Large residential technician photograph */}
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-sm">
              <PhotoFrame
                src="/images/campaigns/about-approach.jpg"
                alt="FLOWRIDGE plumbing technician working neatly inside a bright modern residential property"
                className="w-full h-full"
              />
            </div>
          </div>

          {/* Right: Editorial content */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#C2411A] mb-2.5">
                THE FLOWRIDGE APPROACH
              </span>
              <h2 className="text-[clamp(2rem,3.5vw,3rem)] font-extrabold text-[#142238] leading-[1.12] tracking-tight mb-4">
                Good work.
                <br />
                Greater peace of mind.
              </h2>
              <p className="text-base md:text-lg text-[#5C6672] leading-relaxed">
                A considered approach to home maintenance, with clear information, practical
                solutions and attention to detail.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              {PRINCIPLES.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[#EAF2F9] text-[#104D91] flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#142238]">{item.title}</h3>
                      <p className="text-sm text-[#5C6672] leading-relaxed mt-0.5">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 bg-[#142238] hover:bg-[#104D91] text-white text-sm font-semibold px-6 py-3.5 rounded-full transition-colors"
              >
                <span>Discover Our Approach</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
