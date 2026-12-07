import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { INITIAL_JOURNAL } from "@/lib/seed-data";

export function generateStaticParams() {
  return INITIAL_JOURNAL.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = INITIAL_JOURNAL.find((a) => a.slug === slug);
  if (!article) return { title: "Journal" };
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
  const article = INITIAL_JOURNAL.find((a) => a.slug === slug);
  if (!article) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 sm:px-6 py-10 sm:py-16">
      <Link
        href="/journal"
        className="inline-flex items-center gap-2 text-xs font-semibold text-muted hover:text-forest mb-8"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Journal</span>
      </Link>

      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-2.5 text-xs text-muted">
          <span className="font-semibold text-jaggery">{article.category}</span>
          <span>•</span>
          <span>{article.readTime}</span>
          <span>•</span>
          <span>By {article.author}</span>
          <span>•</span>
          <time className="tabular-nums">{article.publishedAt}</time>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] text-forest leading-[1.18] heading-balance">
          {article.title}
        </h1>
        <p lang="bn" className="font-bengali text-lg text-jaggery">
          {article.titleBn}
        </p>
        <p className="text-base sm:text-lg text-muted leading-relaxed">
          {article.excerpt}
        </p>
      </header>

      <div className="relative mt-8 aspect-[16/10] w-full overflow-hidden rounded-sm border border-hairline bg-linen">
        <Image
          src={article.image}
          alt={article.title}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 768px"
          className="object-cover"
        />
      </div>

      <div className="mt-10 space-y-8 max-w-[68ch]">
        {article.sections.map((section) => (
          <section key={section.heading} className="space-y-3">
            <h2 className="font-serif text-2xl text-forest">
              {section.heading}
            </h2>
            {section.paragraphs.map((p, idx) => (
              <p
                key={idx}
                className="text-base text-charcoal/90 leading-[1.78]"
              >
                {p}
              </p>
            ))}
          </section>
        ))}
      </div>

      <div className="mt-14 rounded-sm border border-hairline bg-soft-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="font-serif text-xl text-forest">
            Ready to taste this winter’s batch?
          </p>
          <p className="mt-1 text-sm text-muted">
            Order Patali, Jhola, or Gur Powder in 500g and 1kg packs.
          </p>
        </div>
        <Link
          href="/shop"
          className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-forest px-5 py-3 text-sm font-semibold text-cream hover:bg-forest-hover transition-colors"
        >
          <span>Shop the Gur</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
