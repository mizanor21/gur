import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { POLICY_PAGES } from "@/lib/seed-data";

export function generateStaticParams() {
  return Object.keys(POLICY_PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const policy = POLICY_PAGES[slug];
  if (!policy) return { title: "Policy" };
  return {
    title: policy.title,
    description: policy.summary,
  };
}

export default async function PolicyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const policy = POLICY_PAGES[slug];
  if (!policy) notFound();

  const allPolicies = Object.values(POLICY_PAGES);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Policy Sidebar */}
        <aside className="lg:col-span-3">
          <div className="rounded-sm border border-hairline bg-soft-white p-4">
            <p className="font-serif text-sm font-bold text-forest mb-3">
              Store Policies
            </p>
            <nav aria-label="Policies" className="flex flex-col gap-1">
              {allPolicies.map((p) => {
                const active = p.slug === policy.slug;
                return (
                  <Link
                    key={p.slug}
                    href={`/policies/${p.slug}`}
                    className={`rounded-sm px-3 py-2 text-sm transition-colors ${
                      active
                        ? "bg-forest text-cream font-semibold"
                        : "text-charcoal hover:bg-linen"
                    }`}
                  >
                    {p.title}
                  </Link>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Policy Body */}
        <div className="lg:col-span-9 max-w-[68ch]">
          <h1 className="font-serif text-3xl sm:text-4xl text-forest">
            {policy.title}
          </h1>
          <p lang="bn" className="mt-1 font-bengali text-lg text-jaggery">
            {policy.titleBn}
          </p>
          <p className="mt-2 text-xs text-muted">{policy.updatedAt}</p>
          <p className="mt-5 text-base text-muted leading-relaxed border-b border-hairline pb-6">
            {policy.summary}
          </p>

          <div className="mt-8 space-y-8">
            {policy.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="font-serif text-xl sm:text-2xl text-forest">
                  {section.heading}
                </h2>
                {section.body.map((paragraph, i) => (
                  <p
                    key={i}
                    className="text-sm sm:text-base text-charcoal/90 leading-[1.78]"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
