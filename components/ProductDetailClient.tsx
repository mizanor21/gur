"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Check,
  Heart,
  MapPin,
  Minus,
  Package,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  ThermometerSnowflake,
  Truck,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { formatBDT } from "@/lib/format";
import { ProductCard } from "./ProductCard";

export function ProductDetailClient({ slug }: { slug: string }) {
  const router = useRouter();
  const { products, reviews, addToCart, wishlist, toggleWishlist, addReview, locale } =
    useStore();

  const product = useMemo(
    () => products.find((p) => p.slug === slug),
    [products, slug]
  );

  const [selectedVariantId, setSelectedVariantId] = useState<string>("");
  const [activeImage, setActiveImage] = useState<string>("");
  const [quantity, setQuantity] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<
    "ingredients" | "storage" | "delivery"
  >("ingredients");

  // Review form state
  const [revName, setRevName] = useState("");
  const [revLocation, setRevLocation] = useState("");
  const [revRating, setRevRating] = useState(5);
  const [revComment, setRevComment] = useState("");

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-serif text-3xl text-forest">Product not found</h1>
        <p className="mt-3 text-sm text-muted">
          This seasonal batch may have been archived or moved.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-flex items-center gap-2 rounded-sm bg-forest px-5 py-3 text-sm font-semibold text-cream"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Shop</span>
        </Link>
      </div>
    );
  }

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ??
    product.variants[0];
  const displayImage = activeImage || product.image;
  const isSaved = wishlist.includes(product.id);
  const stock = activeVariant?.stock ?? 0;
  const isOut = stock <= 0;

  const productReviews = reviews.filter((r) => r.productSlug === product.slug);
  const avgRating = productReviews.length
    ? (
        productReviews.reduce((sum, r) => sum + r.rating, 0) /
        productReviews.length
      ).toFixed(1)
    : "5.0";

  const related = products
    .filter((p) => p.visible && p.id !== product.id)
    .slice(0, 3);

  const handleBuyNow = () => {
    if (!activeVariant || isOut) return;
    addToCart(product.id, activeVariant.id, quantity);
    router.push("/checkout");
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revName.trim() || !revComment.trim()) return;
    addReview({
      productSlug: product.slug,
      author: revName.trim(),
      location: revLocation.trim() || "Bangladesh",
      rating: revRating,
      comment: revComment.trim(),
    });
    setRevName("");
    setRevLocation("");
    setRevComment("");
    setRevRating(5);
  };

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription,
    image: `https://thegurstory.com${product.image}`,
    brand: { "@type": "Brand", name: "The Gur Story by Gombard" },
    offers: {
      "@type": "Offer",
      priceCurrency: "BDT",
      price: activeVariant?.price ?? 0,
      availability: isOut
        ? "https://schema.org/OutOfStock"
        : "https://schema.org/InStock",
    },
  };

  return (
    <div className="pb-24 md:pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-muted">
          <Link href="/" className="hover:text-forest">
            Home
          </Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-forest">
            Shop
          </Link>
          <span>/</span>
          <span className="text-forest font-medium">{product.name}</span>
        </nav>

        {/* Main 2-Column Product Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Gallery */}
          <div className="lg:col-span-6 space-y-3">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-hairline bg-linen">
              <Image
                src={displayImage}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            {product.gallery.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {product.gallery.map((img, i) => (
                  <button
                    key={`${img}-${i}`}
                    type="button"
                    onClick={() => setActiveImage(img)}
                    className={`relative aspect-square overflow-hidden rounded-sm border transition-colors ${
                      displayImage === img
                        ? "border-forest ring-1 ring-forest"
                        : "border-hairline hover:border-hairline-strong"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} view ${i + 1}`}
                      fill
                      sizes="120px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Buy Box & Details */}
          <div className="lg:col-span-6 space-y-6">
            <div className="border-b border-hairline pb-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h1 className="font-serif text-3xl sm:text-4xl text-forest leading-tight">
                    {locale === "bn" ? product.nameBn : product.name}
                  </h1>
                  <p lang="bn" className="mt-1 font-bengali text-lg text-jaggery">
                    {locale === "bn" ? product.name : product.nameBn}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={isSaved ? "Remove from saved" : "Save item"}
                  className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border transition-colors ${
                    isSaved
                      ? "border-forest bg-forest text-amber"
                      : "border-hairline bg-soft-white text-forest hover:border-forest"
                  }`}
                >
                  <Heart className={`h-5 w-5 ${isSaved ? "fill-current" : ""}`} />
                </button>
              </div>

              {/* Price + Weight + Rating */}
              <div className="mt-4 flex flex-wrap items-baseline justify-between gap-4">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-serif text-3xl font-bold text-forest tabular-nums">
                    {formatBDT(activeVariant?.price ?? 0)}
                  </span>
                  <span className="text-sm text-muted">
                    / {activeVariant?.weight}
                  </span>
                  {activeVariant?.compareAtPrice && (
                    <span className="text-sm text-muted line-through tabular-nums">
                      {formatBDT(activeVariant.compareAtPrice)}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5 text-xs text-muted">
                  <Star className="h-4 w-4 fill-jaggery text-jaggery" />
                  <span className="font-semibold text-forest tabular-nums">
                    {avgRating}
                  </span>
                  <span>({productReviews.length} notes)</span>
                </div>
              </div>

              <p className="mt-4 text-base text-charcoal/90 leading-relaxed">
                {locale === "bn" ? product.descriptionBn : product.description}
              </p>

              {/* Tasting & Texture Notes */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {product.tastingNotes.map((note) => (
                  <span
                    key={note}
                    className="rounded-sm bg-linen px-3 py-1 text-xs font-medium text-forest"
                  >
                    {note}
                  </span>
                ))}
              </div>
              <p className="mt-2.5 text-xs text-muted">
                <strong className="text-forest">Texture:</strong> {product.texture}
              </p>
            </div>

            {/* Pack Size Selector */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-sm font-semibold text-forest">
                  Choose pack size
                </span>
                <span
                  className={`text-xs font-medium tabular-nums ${
                    isOut
                      ? "text-danger"
                      : stock <= product.lowStockThreshold
                        ? "text-jaggery"
                        : "text-success"
                  }`}
                >
                  {isOut
                    ? "Currently out of stock"
                    : stock <= product.lowStockThreshold
                      ? `Low stock — ${stock} packs left`
                      : `In stock (${stock} available)`}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {product.variants.map((variant) => {
                  const selected = variant.id === activeVariant?.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => {
                        setSelectedVariantId(variant.id);
                        setQuantity(1);
                      }}
                      className={`flex flex-col items-start rounded-sm border p-3.5 text-left transition-colors ${
                        selected
                          ? "border-forest bg-forest text-cream"
                          : "border-hairline bg-soft-white text-forest hover:border-forest"
                      }`}
                    >
                      <span className="text-sm font-bold tabular-nums">
                        {variant.weight}
                      </span>
                      <span
                        className={`mt-0.5 text-xs tabular-nums ${
                          selected ? "text-amber-soft" : "text-muted"
                        }`}
                      >
                        {formatBDT(variant.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & CTA Buttons */}
            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <span className="text-sm font-semibold text-forest">Quantity</span>
                <div className="inline-flex items-center rounded-sm border border-hairline bg-soft-white">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-11 w-11 items-center justify-center text-forest hover:bg-linen"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-12 text-center text-sm font-semibold tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((q) => Math.min(Math.max(1, stock), q + 1))
                    }
                    aria-label="Increase quantity"
                    className="flex h-11 w-11 items-center justify-center text-forest hover:bg-linen"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <span className="text-xs text-muted tabular-nums">
                  SKU: {activeVariant?.sku}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <button
                  type="button"
                  disabled={isOut || !activeVariant}
                  onClick={() =>
                    activeVariant &&
                    addToCart(product.id, activeVariant.id, quantity)
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-forest px-6 py-4 text-sm font-semibold tracking-[0.04em] uppercase text-cream hover:bg-forest-hover disabled:opacity-45 transition-colors"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>{isOut ? "Sold Out" : "Add to Cart"}</span>
                </button>
                <button
                  type="button"
                  disabled={isOut || !activeVariant}
                  onClick={handleBuyNow}
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-forest bg-soft-white px-6 py-4 text-sm font-semibold tracking-[0.04em] uppercase text-forest hover:bg-linen disabled:opacity-45 transition-colors"
                >
                  <span>Order Now (COD / Online)</span>
                </button>
              </div>
            </div>

            {/* Honest Delivery & Storage Info Tabs */}
            <div className="rounded-sm border border-hairline bg-soft-white overflow-hidden">
              <div
                className="grid grid-cols-3 border-b border-hairline bg-cream/70"
                role="tablist"
              >
                {[
                  { id: "ingredients", label: "Origin & Purity" },
                  { id: "storage", label: "Storage & Life" },
                  { id: "delivery", label: "Delivery" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    onClick={() =>
                      setActiveTab(tab.id as "ingredients" | "storage" | "delivery")
                    }
                    className={`py-3 px-2 text-xs sm:text-sm font-semibold border-b-2 transition-colors ${
                      activeTab === tab.id
                        ? "border-jaggery text-forest bg-soft-white"
                        : "border-transparent text-muted hover:text-forest"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="p-5 text-sm text-charcoal/90 leading-relaxed space-y-3">
                {activeTab === "ingredients" && (
                  <>
                    <div className="flex items-start gap-2.5">
                      <ShieldCheck className="h-4 w-4 text-jaggery mt-1 shrink-0" />
                      <p>
                        <strong className="text-forest">Ingredients:</strong>{" "}
                        {product.ingredients}
                      </p>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <MapPin className="h-4 w-4 text-jaggery mt-1 shrink-0" />
                      <p>
                        <strong className="text-forest">Origin:</strong>{" "}
                        {product.origin}
                      </p>
                    </div>
                  </>
                )}

                {activeTab === "storage" && (
                  <>
                    <div className="flex items-start gap-2.5">
                      <ThermometerSnowflake className="h-4 w-4 text-jaggery mt-1 shrink-0" />
                      <p>
                        <strong className="text-forest">Storage:</strong>{" "}
                        {product.storage}
                      </p>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Package className="h-4 w-4 text-jaggery mt-1 shrink-0" />
                      <p>
                        <strong className="text-forest">Shelf Life:</strong>{" "}
                        {product.shelfLife}
                      </p>
                    </div>
                  </>
                )}

                {activeTab === "delivery" && (
                  <>
                    <div className="flex items-start gap-2.5">
                      <Truck className="h-4 w-4 text-jaggery mt-1 shrink-0" />
                      <p>
                        <strong className="text-forest">Shipping Estimate:</strong>{" "}
                        {product.shippingEstimate}
                      </p>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-success mt-1 shrink-0" />
                      <p>
                        Dhaka Metro ৳ 70 • Suburbs ৳ 100 • Outside Dhaka ৳ 130. Complimentary delivery on orders of ৳ 1,500+. Cash on Delivery & local wallets accepted.
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Reviews & Leave a Note Section */}
        <section className="mt-16 pt-12 border-t border-hairline">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="font-serif text-2xl sm:text-3xl text-forest">
                Customer Notes ({productReviews.length})
              </h2>
              {productReviews.length === 0 ? (
                <p className="text-sm text-muted">
                  No notes yet for this batch. Share your experience once you taste it.
                </p>
              ) : (
                <div className="space-y-4">
                  {productReviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="rounded-sm border border-hairline bg-soft-white p-5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1 text-jaggery">
                          {Array.from({ length: 5 }).map((_, idx) => (
                            <Star
                              key={idx}
                              className={`h-3.5 w-3.5 ${
                                idx < rev.rating
                                  ? "fill-current"
                                  : "text-hairline-strong"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-xs text-muted tabular-nums">
                          {rev.date}
                        </span>
                      </div>
                      <p className="mt-3 text-sm text-charcoal leading-relaxed">
                        {rev.comment}
                      </p>
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-forest">
                          {rev.author} — {rev.location}
                        </span>
                        <span className="text-jaggery">{rev.verifiedLabel}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-5">
              <form
                onSubmit={handleReviewSubmit}
                className="rounded-sm border border-hairline bg-soft-white p-6 space-y-4"
              >
                <h3 className="font-serif text-xl text-forest">
                  Share a tasting note
                </h3>
                <div>
                  <label className="block text-xs font-semibold text-forest mb-1.5">
                    Your name
                  </label>
                  <input
                    type="text"
                    required
                    value={revName}
                    onChange={(e) => setRevName(e.target.value)}
                    placeholder="e.g. Ayesha Siddika"
                    className="w-full rounded-sm border border-hairline bg-cream px-3.5 py-2.5 text-sm text-charcoal focus:border-jaggery focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-forest mb-1.5">
                      Area / District
                    </label>
                    <input
                      type="text"
                      value={revLocation}
                      onChange={(e) => setRevLocation(e.target.value)}
                      placeholder="e.g. Banani, Dhaka"
                      className="w-full rounded-sm border border-hairline bg-cream px-3.5 py-2.5 text-sm text-charcoal focus:border-jaggery focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-forest mb-1.5">
                      Rating
                    </label>
                    <select
                      value={revRating}
                      onChange={(e) => setRevRating(Number(e.target.value))}
                      className="w-full rounded-sm border border-hairline bg-cream px-3.5 py-2.5 text-sm text-charcoal focus:border-jaggery focus:outline-none"
                    >
                      <option value={5}>5 — Excellent</option>
                      <option value={4}>4 — Very Good</option>
                      <option value={3}>3 — Good</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-forest mb-1.5">
                    Your note
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={revComment}
                    onChange={(e) => setRevComment(e.target.value)}
                    placeholder="How did you use it (pitha, payesh, tea) and how did it arrive?"
                    className="w-full rounded-sm border border-hairline bg-cream px-3.5 py-2.5 text-sm text-charcoal focus:border-jaggery focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-sm bg-forest px-4 py-3 text-sm font-semibold text-cream hover:bg-forest-hover transition-colors"
                >
                  Post Note
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-16 pt-12 border-t border-hairline">
            <h2 className="font-serif text-2xl sm:text-3xl text-forest mb-7">
              Pair with other winter batches
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* MOBILE STICKY ADD TO CART BAR */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 border-t border-hairline-strong bg-soft-white/98 px-4 py-3 shadow-[0_-8px_24px_rgba(23,48,37,0.12)]">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-forest truncate">
              {product.name} · {activeVariant?.weight}
            </p>
            <p className="font-serif text-base font-bold text-forest tabular-nums">
              {formatBDT((activeVariant?.price ?? 0) * quantity)}
            </p>
          </div>
          <button
            type="button"
            disabled={isOut || !activeVariant}
            onClick={() =>
              activeVariant && addToCart(product.id, activeVariant.id, quantity)
            }
            className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-forest px-5 py-3 text-xs font-semibold uppercase tracking-[0.04em] text-cream disabled:opacity-45"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>{isOut ? "Sold Out" : "Add to Cart"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
