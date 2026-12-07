"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";
import type { Product } from "@/lib/types";
import { useStore } from "@/lib/store";
import { formatBDT } from "@/lib/format";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, wishlist, toggleWishlist, locale } = useStore();
  const [selectedVariantId, setSelectedVariantId] = useState(
    product.variants[0]?.id ?? ""
  );

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ??
    product.variants[0];

  const isSaved = wishlist.includes(product.id);
  const stock = activeVariant?.stock ?? 0;
  const isLow = stock > 0 && stock <= product.lowStockThreshold;
  const isOut = stock === 0;

  return (
    <article className="group flex flex-col bg-soft-white border border-hairline rounded-sm overflow-hidden transition-colors hover:border-hairline-strong">
      {/* Photo Frame */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-linen">
        <Link href={`/product/${product.slug}`} className="block h-full w-full">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </Link>

        {/* Top-left subtle availability/harvest tag */}
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.badge && (
            <span className="rounded-sm bg-forest/92 px-2.5 py-1 text-[11px] font-medium text-cream">
              {product.badge}
            </span>
          )}
          {isLow && (
            <span className="rounded-sm bg-amber-soft/95 px-2.5 py-1 text-[11px] font-semibold text-forest">
              Only {stock} left
            </span>
          )}
          {isOut && (
            <span className="rounded-sm bg-charcoal/90 px-2.5 py-1 text-[11px] font-semibold text-cream">
              Sold out
            </span>
          )}
        </div>

        {/* Wishlist Heart */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={isSaved ? "Remove from saved" : "Save product"}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
            isSaved
              ? "bg-forest border-forest text-amber"
              : "bg-soft-white/90 border-hairline text-forest hover:bg-soft-white"
          }`}
        >
          <Heart className={`h-4 w-4 ${isSaved ? "fill-current" : ""}`} />
        </button>
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Link
              href={`/product/${product.slug}`}
              className="font-serif text-lg font-bold text-forest hover:text-jaggery transition-colors leading-snug block"
            >
              {locale === "bn" ? product.nameBn : product.name}
            </Link>
            <p
              lang={locale === "bn" ? "en" : "bn"}
              className="mt-0.5 text-xs text-muted font-bengali"
            >
              {locale === "bn" ? product.name : product.nameBn}
            </p>
          </div>
          <div className="text-right shrink-0">
            <p className="font-serif text-lg font-bold text-forest tabular-nums">
              {formatBDT(activeVariant?.price ?? 0)}
            </p>
            {activeVariant?.compareAtPrice && (
              <p className="text-xs text-muted line-through tabular-nums">
                {formatBDT(activeVariant.compareAtPrice)}
              </p>
            )}
          </div>
        </div>

        <p className="mt-3 text-sm text-muted leading-relaxed line-clamp-2">
          {locale === "bn"
            ? product.shortDescriptionBn
            : product.shortDescription}
        </p>

        {/* Pack Size Selector */}
        <div className="mt-4 pt-4 border-t border-hairline flex items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Pack size">
            {product.variants.map((variant) => {
              const selected = variant.id === activeVariant?.id;
              return (
                <button
                  key={variant.id}
                  type="button"
                  onClick={() => setSelectedVariantId(variant.id)}
                  className={`rounded-sm px-2.5 py-1 text-xs font-medium border transition-colors tabular-nums ${
                    selected
                      ? "border-forest bg-forest text-cream"
                      : "border-hairline bg-cream text-forest hover:border-forest"
                  }`}
                >
                  {variant.weight}
                </button>
              );
            })}
          </div>
          <span
            className={`text-xs font-medium ${
              isOut ? "text-danger" : isLow ? "text-jaggery" : "text-success"
            }`}
          >
            {isOut ? "Out of stock" : isLow ? "Low stock" : "In stock"}
          </span>
        </div>

        {/* Add to Cart Button */}
        <button
          type="button"
          disabled={isOut || !activeVariant}
          onClick={() =>
            activeVariant && addToCart(product.id, activeVariant.id, 1)
          }
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-forest px-4 py-3 text-sm font-semibold text-cream hover:bg-forest-hover disabled:opacity-45 disabled:cursor-not-allowed transition-colors"
        >
          <ShoppingBag className="h-4 w-4" />
          <span>
            {isOut
              ? locale === "bn"
                ? "স্টক শেষ"
                : "Sold Out"
              : locale === "bn"
                ? "ব্যাগে যোগ করুন"
                : "Add to Cart"}
          </span>
        </button>
      </div>
    </article>
  );
}
