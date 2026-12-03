import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { JOURNAL_ARTICLES } from "@/data/journal";
import { PhotoFrame } from "@/components/ui/PhotoFrame";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Educational home care guides on plumbing diagnostics, fixture selection, and preventive maintenance.",
};

export default function JournalPage() {
  return (
    <div className="py-12 md:py-16 bg-white">
      <div className="container-flowridge space-y-10">
        <div className="max-w-2xl">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#C2411A] mb-2.5">
            FLOWRIDGE JOURNAL
          </span>
          <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] font-extrabold text-[#142238] leading-[1.1] tracking-tight mb-4">
            Practical guides for home care.
          </h1>
          <p className="text-base md:text-lg text-[#5C6672] leading-relaxed">
            Clear, non-hazardous guidance on recognizing plumbing issues, preparing for a
            service visit, and maintaining fixtures.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {JOURNAL_ARTICLES.map((article) => (
            <Link
              key={article.id}
              href={`/journal/${article.slug}`}
              className="group rounded-3xl border border-slate-200 overflow-hidden hover:shadow-md transition-shadow flex flex-col"
            >
              <div className="aspect-[3/2] w-full overflow-hidden">
                <PhotoFrame
                  src={article.coverImage}
                  alt={article.coverAlt}
                  className="w-full h-full"
                  imgClassName="group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
              <div className="p-6 md:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 text-xs font-semibold text-[#104D91] mb-2">
                    <span>{article.category}</span>
                    <span>•</span>
                    <span className="text-[#5C6672]">{article.readingTime}</span>
                  </div>
                  <h2 className="text-xl md:text-2xl font-bold text-[#142238] group-hover:text-[#104D91] transition-colors mb-2">
                    {article.title}
                  </h2>
                  <p className="text-sm text-[#5C6672] leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-sm font-semibold text-[#142238]">
                  <span>Read Article</span>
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
