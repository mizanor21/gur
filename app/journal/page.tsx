"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { INITIAL_JOURNAL } from "@/lib/seed-data";
import { useStore } from "@/lib/store";

export default function JournalPage() {
  const { locale } = useStore();
  const [cat, setCat] = useState<string>("All");
  const categories = ["All", "Recipes", "Storage", "Culture"];

  const articles =
    cat === "All"
      ? INITIAL_JOURNAL
      : INITIAL_JOURNAL.filter((a) => a.category === cat);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-hairline pb-8">
        <div>
          <h1 className="font-serif text-4xl sm:text-5xl text-forest">
            {locale === "bn" ? "গুড়ের জার্নাল" : "Journal"}
          </h1>
          <p className="mt-2.5 text-base text-muted max-w-2xl">
            {locale === "bn"
              ? "শীতের পিঠা-পায়েসের রেসিপি, গুড় সংরক্ষণের কৌশল এবং বাংলার গাছি ঐতিহ্যের গল্প।"
              : "Useful kitchen guides on winter recipes, humidity-safe storage, and the craft of Bengal’s palm tappers."}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`rounded-sm px-3.5 py-2 text-xs sm:text-sm font-medium border transition-colors ${
                cat === c
                  ? "bg-forest border-forest text-cream"
                  : "bg-soft-white border-hairline text-forest hover:border-forest"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
        {articles.map((article) => (
          <article
            key={article.slug}
            className="group flex flex-col rounded-sm border border-hairline bg-soft-white overflow-hidden hover:border-hairline-strong transition-colors"
          >
            <Link
              href={`/journal/${article.slug}`}
              className="relative aspect-[16/10] w-full overflow-hidden bg-linen block"
            >
              <Image
                src={article.image}
                alt={article.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </Link>
            <div className="p-6 flex flex-1 flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 text-xs text-muted mb-3">
                  <span className="font-semibold text-jaggery">
                    {locale === "bn" ? article.categoryBn : article.category}
                  </span>
                  <span>•</span>
                  <span>{article.readTime}</span>
                  <span>•</span>
                  <span className="tabular-nums">{article.publishedAt}</span>
                </div>
                <Link href={`/journal/${article.slug}`}>
                  <h2 className="font-serif text-2xl text-forest group-hover:text-jaggery transition-colors leading-snug">
                    {locale === "bn" ? article.titleBn : article.title}
                  </h2>
                </Link>
                <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
                  {locale === "bn" ? article.excerptBn : article.excerpt}
                </p>
              </div>
              <Link
                href={`/journal/${article.slug}`}
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-jaggery"
              >
                <BookOpen className="h-4 w-4" />
                <span>Read article</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
