"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Flame,
  Leaf,
  PackageCheck,
  Plus,
  Star,
  Truck,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { INITIAL_JOURNAL } from "@/lib/seed-data";
import { ProductCard } from "./ProductCard";
import { formatBDT } from "@/lib/format";

export function HomeClient() {
  const { products, reviews, collections, addToCart, locale } = useStore();
  const [selectedType, setSelectedType] = useState<string>("All");

  const visibleProducts = products.filter((p) => p.visible);
  const flagshipThree = visibleProducts.slice(0, 3);

  const typeTabs = ["All", "Patali Gur", "Jhola Gur", "Powder Gur", "Gift Box"];
  const filteredProducts =
    selectedType === "All"
      ? visibleProducts.slice(0, 3)
      : visibleProducts.filter((p) => p.category === selectedType);

  const leadArticle = INITIAL_JOURNAL[0];
  const sideArticles = INITIAL_JOURNAL.slice(1, 3);

  const upcomingCollection = collections.find((c) => c.status === "upcoming");

  return (
    <div className="bg-cream">
      {/* HERO: Asymmetric editorial first viewport */}
      <section className="relative border-b border-hairline paper-grain">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Editorial Copy + Action */}
            <div className="lg:col-span-6 xl:col-span-6 space-y-6">
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-normal leading-[1.12] tracking-[-0.02em] text-forest heading-balance">
                {locale === "bn" ? (
                  <span lang="bn" className="font-bengali font-semibold leading-[1.24] block">
                    একটুখানি মিষ্টতা, শিকড়ের এক গল্প।
                  </span>
                ) : (
                  <>
                    A little sweetness,
                    <br />
                    <span className="italic text-jaggery">a story</span> from the roots.
                  </>
                )}
              </h1>

              <p
                lang="bn"
                className="font-bengali text-lg sm:text-xl text-forest/90 leading-relaxed"
              >
                খাঁটি খেজুরের গুড় — শীতের ঐতিহ্য, যত্নে সংগ্রহ করা।
              </p>

              <p className="text-base sm:text-lg text-muted leading-relaxed max-w-xl">
                {locale === "bn"
                  ? "জানুন আপনার গুড় কোথা থেকে আসছে। প্রতিটি চামচে শীতের ভোরের খাঁটি স্বাদ — গমবার্ডের প্রথম মৌসুমি সংগ্রহ।"
                  : "Know where your gur comes from. Small-batch winter date palm jaggery tapped at dawn and packed cleanly across Bangladesh."}
              </p>

              {/* Primary + Secondary CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  href="/shop"
                  className="inline-flex items-center justify-center gap-2.5 rounded-sm bg-forest px-7 py-3.5 text-sm font-semibold tracking-[0.04em] uppercase text-cream hover:bg-forest-hover transition-colors"
                >
                  <span>{locale === "bn" ? "গুড় কিনুন" : "Shop the Gur"}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/story"
                  className="inline-flex items-center gap-2 py-3 px-2 text-sm font-semibold text-forest underline decoration-jaggery/70 underline-offset-4 hover:text-jaggery transition-colors"
                >
                  <span>
                    {locale === "bn" ? "আমাদের গল্প জানুন" : "Discover our story"}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              {/* Direct Quick-Add Seasonal Harvest Strip right in first viewport */}
              <div className="pt-5 mt-2 border-t border-hairline">
                <div className="flex items-center justify-between text-xs text-muted mb-3">
                  <span>Winter Harvest • Small-Batch Direct Add</span>
                  <span className="hidden sm:inline">COD & Local Payments Ready</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {flagshipThree.map((prod) => {
                    const firstVar = prod.variants[0];
                    if (!firstVar) return null;
                    return (
                      <div
                        key={prod.id}
                        className="flex items-center justify-between gap-2 rounded-sm border border-hairline bg-soft-white px-3 py-2.5"
                      >
                        <div className="min-w-0">
                          <Link
                            href={`/product/${prod.slug}`}
                            className="text-xs font-semibold text-forest hover:text-jaggery block truncate"
                          >
                            {locale === "bn" ? prod.nameBn : prod.name}
                          </Link>
                          <p className="text-[11px] text-muted tabular-nums">
                            {formatBDT(firstVar.price)} / {firstVar.weight}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => addToCart(prod.id, firstVar.id, 1)}
                          aria-label={`Quick add ${prod.name} ${firstVar.weight}`}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-linen text-forest hover:bg-forest hover:text-cream transition-colors"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Framed Editorial Photography */}
            <div className="lg:col-span-6 xl:col-span-6">
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-hairline-strong bg-linen shadow-[0_20px_50px_-24px_rgba(23,48,37,0.35)]">
                  <Image
                    src="/images/hero-gur.jpg"
                    alt="Hand-molded Patali Gur discs and golden amber Jhola Gur poured with a brass spoon on natural linen"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  {/* Quiet Bottom Editorial Caption Bar */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/80 via-charcoal/35 to-transparent p-5 sm:p-6 text-soft-white">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <p className="font-serif text-lg sm:text-xl tracking-[0.04em]">
                          THE GUR STORY
                        </p>
                        <p lang="bn" className="font-bengali text-sm text-amber-soft">
                          গুড়ের গল্প • বিশুদ্ধ শীতের সংগ্রহ
                        </p>
                      </div>
                      <span className="text-xs text-cream/90 border border-cream/30 rounded-sm px-2.5 py-1 bg-forest/70">
                        Pure • Seasonal • Rooted
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SHOP BY TYPE */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-hairline">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl text-forest heading-balance">
              {locale === "bn" ? "ধরণ অনুযায়ী বেছে নিন" : "Shop by Type"}
            </h2>
            <p className="mt-2.5 text-base text-muted max-w-xl">
              {locale === "bn"
                ? "পাটালি, ঝোলা এবং ঝরঝরে গুড়ের গুঁড়ো — প্রতিটি প্যাক ওজন ও স্টকসহ পরিষ্কারভাবে সাজানো।"
                : "Patali discs for winter pitha, luminous Jhola syrup for payesh, and fine Gur Powder for daily tea."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter gur by type">
            {typeTabs.map((tab) => {
              const active = selectedType === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedType(tab)}
                  className={`rounded-sm px-3.5 py-2 text-xs sm:text-sm font-medium border transition-colors ${
                    active
                      ? "bg-forest border-forest text-cream"
                      : "bg-soft-white border-hairline text-forest hover:border-forest"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-hairline pt-6">
          <p className="text-sm text-muted">
            Showing {filteredProducts.length} of {visibleProducts.length} active winter batches.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-sm border border-forest px-5 py-2.5 text-sm font-semibold text-forest hover:bg-forest hover:text-cream transition-colors"
          >
            <span>{locale === "bn" ? "সব পণ্য দেখুন" : "View All Harvest Packs"}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* OUR PROMISE: Deep Forest Architectural Band (Hairline-divided editorial ledger, not boxed cards) */}
      <section className="bg-forest text-cream py-16 sm:py-22 border-y border-forest-hover">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-10 border-b border-cream/15">
            <div className="lg:col-span-7">
              <h2 className="font-serif text-3xl sm:text-4xl text-soft-white heading-balance">
                {locale === "bn"
                  ? "উৎস, কারিগরি এবং সতেজতার প্রতিশ্রুতি"
                  : "Three quiet standards behind every jar"}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-cream/80 leading-relaxed">
                We publish only what can be verified per harvest batch — how the sap is tapped, how slowly it is reduced, and how it reaches your kitchen intact.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-cream/15">
            <div className="py-8 md:pr-8 lg:pr-10 space-y-3">
              <div className="flex items-center gap-3 text-amber">
                <Leaf className="h-5 w-5" />
                <span className="text-xs font-semibold tracking-[0.12em] uppercase">
                  Source
                </span>
              </div>
              <h3 className="font-serif text-xl text-soft-white">
                Dawn-tapped winter groves
              </h3>
              <p className="text-sm text-cream/80 leading-relaxed">
                Collected strictly during peak winter cold snaps from partner palm tappers before sunrise warms the earthen matkas, preserving crisp natural sweetness.
              </p>
            </div>

            <div className="py-8 md:px-8 lg:px-10 space-y-3">
              <div className="flex items-center gap-3 text-amber">
                <Flame className="h-5 w-5" />
                <span className="text-xs font-semibold tracking-[0.12em] uppercase">
                  Craft
                </span>
              </div>
              <h3 className="font-serif text-xl text-soft-white">
                Small-batch earthen reduction
              </h3>
              <p className="text-sm text-cream/80 leading-relaxed">
                Boiled slowly in wide shallow pans and hand-molded without artificial coloring or unnecessary blending, allowing natural amber variations across batches.
              </p>
            </div>

            <div className="py-8 md:pl-8 lg:pl-10 space-y-3">
              <div className="flex items-center gap-3 text-amber">
                <PackageCheck className="h-5 w-5" />
                <span className="text-xs font-semibold tracking-[0.12em] uppercase">
                  Freshness
                </span>
              </div>
              <h3 className="font-serif text-xl text-soft-white">
                Cleanly sealed, clearly dated
              </h3>
              <p className="text-sm text-cream/80 leading-relaxed">
                Triple-sealed jars and moisture-safe pouches packed with honest shelf-life and refrigeration notes, dispatched across Dhaka in 24–48h and nationwide in 2–4 days.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* THE STORY: Asymmetric editorial spread */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-hairline bg-linen">
              <Image
                src="/images/winter-harvest.jpg"
                alt="Winter morning light casting date palm leaf shadows beside golden jaggery nectar"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[16/10] overflow-hidden rounded-sm border border-hairline bg-linen">
                <Image
                  src="/images/artisan-craft.jpg"
                  alt="Broken crystalline Patali Gur texture showing grainy natural fracture"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col justify-between rounded-sm border border-hairline bg-soft-white p-4">
                <p className="font-serif text-sm font-bold text-forest">
                  Harvest Dispatch Rhythm
                </p>
                <p className="text-xs text-muted leading-relaxed">
                  Dec – Feb winter harvest batches packed weekly. Exact grove origin notes confirmed by Gombard per lot.
                </p>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-jaggery">
                  <Truck className="h-3.5 w-3.5" />
                  <span>Dhaka & 64 Districts</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-serif text-3xl sm:text-4xl text-forest leading-tight heading-balance">
              {locale === "bn"
                ? "শীতের খেজুর গাছ থেকে আপনার খাবার টেবিলে"
                : "From winter palms to your family table"}
            </h2>

            <p className="text-base text-muted leading-relaxed">
              Every Bengali winter carries a memory — the first morning fog, earthen pots hanging beneath palm fronds, and the unmistakable perfume of warm nolen gur meeting steamed rice flour.
            </p>
            <p className="text-base text-muted leading-relaxed">
              Yet finding jaggery you genuinely trust has grown harder each season. We founded <strong className="font-semibold text-forest">The Gur Story</strong> as the first chapter of <strong className="font-semibold text-forest">Gombard</strong> with one plain rule: respect the gachhi, keep batches small and honest, and deliver winter sweetness the way households actually remember it.
            </p>

            <dl className="grid grid-cols-3 gap-4 border-y border-hairline py-5">
              <div>
                <dt className="text-xs text-muted">Harvest Window</dt>
                <dd className="mt-1 font-serif text-base font-bold text-forest">
                  Dec – Feb
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Pack Sizes</dt>
                <dd className="mt-1 font-serif text-base font-bold text-forest tabular-nums">
                  500g & 1kg
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Payment</dt>
                <dd className="mt-1 font-serif text-base font-bold text-forest">
                  COD + Digital
                </dd>
              </div>
            </dl>

            <Link
              href="/story"
              className="inline-flex items-center gap-2 rounded-sm bg-forest px-6 py-3 text-sm font-semibold text-cream hover:bg-forest-hover transition-colors"
            >
              <span>Read the full sourcing story</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF: Customer Notes & Reviews */}
      <section className="bg-soft-white border-y border-hairline py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-hairline">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl text-forest">
                {locale === "bn" ? "ক্রেতাদের অভিজ্ঞতা" : "Customer Notes"}
              </h2>
              <p className="mt-2 text-sm text-muted max-w-xl">
                Genuine tasting notes from households across Bangladesh. Pre-launch sample entries below are transparently labeled and ready to replace with verified launch reviews.
              </p>
            </div>
            <Link
              href="/shop"
              className="text-sm font-semibold text-forest underline decoration-jaggery underline-offset-4 hover:text-jaggery"
            >
              Taste for yourself
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.slice(0, 3).map((rev) => (
              <figure
                key={rev.id}
                className="flex flex-col justify-between rounded-sm border border-hairline bg-cream/65 p-6"
              >
                <div>
                  <div className="flex items-center gap-1 text-jaggery" aria-label={`${rev.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className={`h-4 w-4 ${
                          idx < rev.rating ? "fill-current" : "text-hairline-strong"
                        }`}
                      />
                    ))}
                  </div>
                  <blockquote className="mt-4 text-sm sm:text-[15px] leading-relaxed text-charcoal">
                    &ldquo;{locale === "bn" && rev.commentBn ? rev.commentBn : rev.comment}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-6 pt-4 border-t border-hairline">
                  <p className="font-serif text-sm font-bold text-forest">
                    {rev.author}
                  </p>
                  <p className="text-xs text-muted mt-0.5">{rev.location}</p>
                  <p className="text-[11px] text-jaggery mt-1.5">
                    {rev.verifiedLabel}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* JOURNAL: Recipes • Storage • Culture */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-hairline">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl text-forest">
              {locale === "bn"
                ? "জার্নাল — রেসিপি, সংরক্ষণ ও ঐতিহ্য"
                : "The Winter Journal"}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-muted">
              Practical guides for cooking, storing, and recognizing pure winter date palm jaggery.
            </p>
          </div>
          <Link
            href="/journal"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-jaggery transition-colors"
          >
            <span>All articles</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Lead Editorial Feature */}
          {leadArticle && (
            <article className="lg:col-span-7 group flex flex-col bg-soft-white border border-hairline rounded-sm overflow-hidden">
              <Link
                href={`/journal/${leadArticle.slug}`}
                className="relative aspect-[16/10] w-full overflow-hidden bg-linen block"
              >
                <Image
                  src={leadArticle.image}
                  alt={leadArticle.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </Link>
              <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center gap-3 text-xs text-muted mb-3">
                    <span className="font-semibold text-jaggery">
                      {leadArticle.category}
                    </span>
                    <span>•</span>
                    <span>{leadArticle.readTime}</span>
                  </div>
                  <Link href={`/journal/${leadArticle.slug}`}>
                    <h3 className="font-serif text-2xl text-forest group-hover:text-jaggery transition-colors leading-snug">
                      {locale === "bn" ? leadArticle.titleBn : leadArticle.title}
                    </h3>
                  </Link>
                  <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
                    {locale === "bn" ? leadArticle.excerptBn : leadArticle.excerpt}
                  </p>
                </div>
                <Link
                  href={`/journal/${leadArticle.slug}`}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-jaggery"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>Read guide</span>
                </Link>
              </div>
            </article>
          )}

          {/* Side Stacked Stories */}
          <div className="lg:col-span-5 flex flex-col divide-y divide-hairline border-y border-hairline">
            {sideArticles.map((art) => (
              <article key={art.slug} className="py-6 first:pt-2 last:pb-2 flex gap-4 group">
                <Link
                  href={`/journal/${art.slug}`}
                  className="relative h-24 w-24 sm:h-28 sm:w-28 shrink-0 overflow-hidden rounded-sm border border-hairline bg-linen"
                >
                  <Image
                    src={art.image}
                    alt={art.title}
                    fill
                    sizes="112px"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </Link>
                <div className="flex flex-col justify-between min-w-0">
                  <div>
                    <p className="text-xs text-jaggery font-semibold">
                      {art.category} · <span className="text-muted font-normal">{art.readTime}</span>
                    </p>
                    <Link href={`/journal/${art.slug}`}>
                      <h3 className="mt-1 font-serif text-lg text-forest group-hover:text-jaggery leading-snug">
                        {locale === "bn" ? art.titleBn : art.title}
                      </h3>
                    </Link>
                    <p className="mt-1.5 text-xs sm:text-sm text-muted line-clamp-2">
                      {locale === "bn" ? art.excerptBn : art.excerpt}
                    </p>
                  </div>
                </div>
              </article>
            ))}

            {/* Gombard Multi-Brand Readiness Callout */}
            {upcomingCollection && (
              <div className="pt-6">
                <div className="rounded-sm bg-linen/80 border border-hairline p-5">
                  <p className="text-xs font-semibold text-jaggery">
                    Parent House: Gombard
                  </p>
                  <h3 className="mt-1 font-serif text-lg text-forest">
                    Built for The Gur Story today, ready for {upcomingCollection.name} tomorrow
                  </h3>
                  <p className="mt-1.5 text-xs text-muted leading-relaxed">
                    {upcomingCollection.description}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
