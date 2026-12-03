import React from "react";
import { ClipboardList, Calculator, Calendar, CheckCircle2 } from "lucide-react";

const STEPS = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Tell Us What You Need",
    description: "Choose from residential, commercial, or preventive plumbing services.",
  },
  {
    number: "02",
    icon: Calculator,
    title: "Explore an Estimate",
    description: "Adjust property type, complexity, and options to see an illustrative range.",
  },
  {
    number: "03",
    icon: Calendar,
    title: "Choose Your Preferences",
    description: "Select your preferred date window, service area, and fixture count.",
  },
  {
    number: "04",
    icon: CheckCircle2,
    title: "Review Your Service Request",
    description: "Generate a clear, printable summary of your selections.",
  },
];

export function HowItWorksSection() {
  return (
    <section className="py-16 md:py-20 bg-[#F5F6F8]">
      <div className="container-flowridge">
        <div className="max-w-2xl mb-12 md:mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.14em] text-[#C2411A] mb-2.5">
            HOW IT WORKS
          </span>
          <h2 className="text-[clamp(2rem,3.5vw,3rem)] font-extrabold text-[#142238] leading-[1.12] tracking-tight">
            From problem
            <br />
            to practical solution.
          </h2>
        </div>

        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {/* Subtle connecting line on desktop */}
          <div
            className="hidden lg:block absolute top-7 left-12 right-12 h-px bg-slate-300/90 pointer-events-none"
            aria-hidden="true"
          />

          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.number} className="relative flex flex-col">
                <div className="flex items-center gap-4 mb-5">
                  <span className="relative z-10 inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#142238] text-white font-extrabold text-lg tracking-tight shadow-sm">
                    {step.number}
                  </span>
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white text-[#104D91] border border-slate-200/80">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#142238] mb-2">{step.title}</h3>
                <p className="text-sm md:text-[15px] text-[#5C6672] leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
