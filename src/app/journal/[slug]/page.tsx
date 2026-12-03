import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { JOURNAL_ARTICLES, getArticleBySlug } from "@/data/journal";
import { SERVICES } from "@/data/services";
import { PhotoFrame } from "@/components/ui/PhotoFrame";

export function generateStaticParams() {
  return JOURNAL_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const relatedServices = SERVICES.filter((s) =>
    article.relatedServiceSlugs.includes(s.slug)
  );

  return (
    <article className="py-12 md:py-16 bg-white">
      <div className="container-flowridge max-w-4xl space-y-8">
        <Link
          href="/journal"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#104D91] hover:text-[#142238]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Journal</span>
        </Link>

        <header className="space-y-4">
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-[#C2411A]">
            <span>{article.category}</span>
            <span>•</span>
            <span className="text-[#5C6672]">{article.readingTime}</span>
          </div>
          <h1 className="text-[clamp(2rem,4vw,3.25rem)] font-extrabold text-[#142238] leading-[1.12] tracking-tight">
            {article.title}
          </h1>
          <p className="text-lg text-[#5C6672] leading-relaxed">{article.excerpt}</p>
        </header>

        <div className="aspect-[3/2] rounded-3xl overflow-hidden">
          <PhotoFrame
            src={article.coverImage}
            alt={article.coverAlt}
            className="w-full h-full"
            priority
          />
        </div>

        <div className="space-y-8 pt-2">
          {article.sections.map((sec) => (
            <section key={sec.heading} className="space-y-3">
              <h2 className="text-2xl font-bold text-[#142238]">{sec.heading}</h2>
              {sec.paragraphs.map((p) => (
                <p key={p} className="text-base text-[#172332] leading-relaxed">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>

        {/* Related Services & Estimator CTA */}
        <div className="pt-8 border-t border-slate-200 space-y-6">
          <h3 className="text-lg font-bold text-[#142238]">Related Services</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedServices.map((srv) => (
              <Link
                key={srv.id}
                href={`/services/${srv.slug}`}
                className="flex items-center justify-between p-4 rounded-2xl bg-[#F5F6F8] hover:bg-[#EAF2F9] transition-colors"
              >
                <span className="font-semibold text-sm text-[#142238]">{srv.name}</span>
                <ArrowRight className="w-4 h-4 text-[#104D91]" />
              </Link>
            ))}
          </div>

          <div className="p-6 rounded-3xl bg-[#142238] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="font-bold text-lg">Explore an illustrative estimate</div>
              <p className="text-sm text-[#EAF2F9]/80">
                Use the interactive Cost Estimator to see sample USD ranges.
              </p>
            </div>
            <Link
              href="/cost-estimator"
              className="inline-flex items-center gap-2 bg-[#F47750] text-[#142238] font-bold text-sm px-6 py-3 rounded-full shrink-0"
            >
              <span>Open Estimator</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
