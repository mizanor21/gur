import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Flame, Leaf, PackageCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Story & Sourcing",
  description:
    "From dawn-tapped winter date palms to your family table — how Gombard crafts The Gur Story.",
};

export default function StoryPage() {
  const craftSteps = [
    {
      step: "01",
      title: "Dusk preparation & dawn tapping",
      bn: "ভোরে মাটির হাঁড়ি থেকে তাজা রস সংগ্রহ",
      icon: Leaf,
      text: "Partner palm tappers (gachhis) rest and shave mature date palms as winter nights turn crisp. Sun-dried, lightly smoked terracotta matkas are hung at dusk and lifted before sunrise so the sap stays cool and naturally sweet.",
    },
    {
      step: "02",
      title: "Slow reduction over earthen hearths",
      bn: "মাটির চুলায় ধীর জ্বালে ঘন করা",
      icon: Flame,
      text: "Within hours of harvest, filtered sap simmers gently in shallow wide pans. Taking the batch off early creates glossy Jhola Gur; reducing slightly longer and hand-whipping into molds forms crumbly Patali discs.",
    },
    {
      step: "03",
      title: "Honest packing & batch notes",
      bn: "স্বাস্থ্যসম্মত প্যাকেজিং ও সঠিক সংরক্ষণ নির্দেশিকা",
      icon: PackageCheck,
      text: "Every pack is weighed cleanly in 500g or 1kg units, sealed against humidity, and shipped with straightforward storage advice so the winter fragrance holds in your kitchen.",
    },
  ];

  return (
    <div className="bg-cream">
      {/* Editorial Intro */}
      <section className="border-b border-hairline">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <h1 className="font-serif text-4xl sm:text-5xl text-forest leading-[1.14] heading-balance">
                Rooted in winter craft, built for modern homes.
              </h1>
              <p lang="bn" className="font-bengali text-xl text-jaggery">
                গুড়ের গল্প — গমবার্ডের প্রথম মৌসুমি উদ্যোগ
              </p>
              <p className="text-base text-muted leading-relaxed max-w-[65ch]">
                <strong>The Gur Story</strong> began with a simple frustration shared by families across Bangladesh: authentic winter date palm jaggery was becoming harder to recognize amid adulterated sugar-blended blocks. Under our umbrella brand <strong>Gombard</strong>, we set out to build a calm, transparent storefront centered on traceability, real seasonality, and respectful craft.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-hairline-strong bg-linen">
                <Image
                  src="/images/winter-harvest.jpg"
                  alt="Warm winter morning palm shadows over golden jaggery"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-2 text-xs text-muted">
                Editorial preview photography — owner will confirm exact winter harvest grove & cooperative photography at launch.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Chronological 3-Stage Process */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="max-w-2xl">
          <h2 className="font-serif text-3xl sm:text-4xl text-forest">
            How every winter batch moves from grove to jar
          </h2>
          <p className="mt-3 text-base text-muted">
            Three deliberate stages — never rushed, never artificially brightened.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {craftSteps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="rounded-sm border border-hairline bg-soft-white p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-serif text-2xl text-jaggery tabular-nums">
                      {item.step}
                    </span>
                    <Icon className="h-5 w-5 text-forest" />
                  </div>
                  <h3 className="font-serif text-xl text-forest">{item.title}</h3>
                  <p lang="bn" className="mt-1 font-bengali text-sm text-jaggery">
                    {item.bn}
                  </p>
                  <p className="mt-4 text-sm text-muted leading-relaxed">
                    {item.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Brand Architecture: Gombard Umbrella + Verifiable Claims */}
      <section className="bg-forest text-cream py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="font-serif text-3xl sm:text-4xl text-soft-white">
                One house of honest pantry goods: Gombard
              </h2>
              <p className="text-base text-cream/80 leading-relaxed max-w-[65ch]">
                <strong>The Gur Story</strong> is our first seasonal line. We designed this digital store from day one with multi-collection architecture so <strong>Gombard</strong> can introduce future food and lifestyle lines — such as single-origin honey, cold-pressed oils, and heirloom pantry staples — without disrupting the warmth and clarity you trust today.
              </p>
              <ul className="space-y-3 pt-2 text-sm text-cream/90">
                {[
                  "We publish only verifiable claims per harvest batch — never unverified lab slogans.",
                  "Natural amber-to-chestnut color variation is embraced as a mark of real sap.",
                  "Clear storage guidance and responsive WhatsApp support come with every order.",
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-amber mt-0.5 shrink-0" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 rounded-sm bg-amber px-6 py-3 text-sm font-semibold text-forest hover:bg-amber-soft transition-colors"
                >
                  <span>Explore the Winter Harvest</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-cream/20">
                <Image
                  src="/images/artisan-craft.jpg"
                  alt="Close-up texture of hand-molded Patali Gur"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
