import React from "react";
import type { Metadata } from "next";
import { INITIAL_PRODUCTS } from "@/lib/seed-data";
import { ProductDetailClient } from "@/components/ProductDetailClient";

export function generateStaticParams() {
  return INITIAL_PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = INITIAL_PRODUCTS.find((p) => p.slug === slug);
  if (!product) {
    return { title: "Product Details" };
  }
  return {
    title: `${product.name} (${product.nameBn})`,
    description: product.shortDescription,
    openGraph: {
      title: `${product.name} — The Gur Story`,
      description: product.shortDescription,
      images: [{ url: product.image }],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ProductDetailClient slug={slug} />;
}
