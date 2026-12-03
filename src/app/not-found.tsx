import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="py-20 md:py-28 bg-[#F5F6F8]">
      <div className="container-flowridge max-w-xl text-center space-y-5">
        <span className="inline-block text-xs font-bold uppercase tracking-[0.16em] text-[#C2411A]">
          404 — PAGE NOT FOUND
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#142238] tracking-tight">
          We couldn&apos;t find that page.
        </h1>
        <p className="text-base text-[#5C6672] leading-relaxed">
          The page you requested may have moved or is unavailable. Explore our plumbing
          services or return to the homepage.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-[#142238] text-white text-sm font-semibold px-6 py-3 rounded-full"
          >
            <span>Return Home</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center bg-white border border-slate-300 text-[#142238] text-sm font-semibold px-6 py-3 rounded-full"
          >
            View Services
          </Link>
        </div>
      </div>
    </div>
  );
}
