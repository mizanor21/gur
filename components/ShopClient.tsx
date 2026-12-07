"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Heart, RotateCcw, SlidersHorizontal } from "lucide-react";
import { useStore } from "@/lib/store";
import { ProductCard } from "./ProductCard";
import { getLowestPrice } from "@/lib/format";

export function ShopClient() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") ?? "All";
  const initialSaved = searchParams.get("saved") === "1";

  const { products, collections, wishlist, locale } = useStore();

  const [collectionFilter, setCollectionFilter] = useState<string>("All");
  const [categoryFilter, setCategoryFilter] = useState<string>(initialCategory);
  const [weightFilter, setWeightFilter] = useState<string>("All");
  const [priceFilter, setPriceFilter] = useState<string>("All");
  const [sortBy, setSortBy] = useState<string>("featured");
  const [savedOnly, setSavedOnly] = useState<boolean>(initialSaved);

  const visibleProducts = useMemo(
    () => products.filter((p) => p.visible),
    [products]
  );

  const categories = useMemo(() => {
    const set = new Set<string>(["All"]);
    visibleProducts.forEach((p) => set.add(p.category));
    return Array.from(set);
  }, [visibleProducts]);

  const weights = ["All", "500g", "1kg", "1.5kg"];

  const filtered = useMemo(() => {
    let list = [...visibleProducts];

    if (collectionFilter !== "All") {
      list = list.filter((p) => p.collectionId === collectionFilter);
    }
    if (categoryFilter !== "All") {
      list = list.filter((p) => p.category === categoryFilter);
    }
    if (weightFilter !== "All") {
      list = list.filter((p) =>
        p.variants.some((v) =>
          v.weight.toLowerCase().includes(weightFilter.toLowerCase())
        )
      );
    }
    if (priceFilter === "under-500") {
      list = list.filter((p) => getLowestPrice(p.variants) < 500);
    } else if (priceFilter === "500-1000") {
      list = list.filter((p) => {
        const lp = getLowestPrice(p.variants);
        return lp >= 500 && lp <= 1000;
      });
    } else if (priceFilter === "over-1000") {
      list = list.filter((p) => getLowestPrice(p.variants) > 1000);
    }

    if (savedOnly) {
      list = list.filter((p) => wishlist.includes(p.id));
    }

    if (sortBy === "price-asc") {
      list.sort((a, b) => getLowestPrice(a.variants) - getLowestPrice(b.variants));
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => getLowestPrice(b.variants) - getLowestPrice(a.variants));
    } else if (sortBy === "featured") {
      list.sort((a, b) => Number(b.featured) - Number(a.featured));
    }

    return list;
  }, [
    visibleProducts,
    collectionFilter,
    categoryFilter,
    weightFilter,
    priceFilter,
    savedOnly,
    wishlist,
    sortBy,
  ]);

  const hasActiveFilters =
    collectionFilter !== "All" ||
    categoryFilter !== "All" ||
    weightFilter !== "All" ||
    priceFilter !== "All" ||
    savedOnly;

  const resetFilters = () => {
    setCollectionFilter("All");
    setCategoryFilter("All");
    setWeightFilter("All");
    setPriceFilter("All");
    setSavedOnly(false);
    setSortBy("featured");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      {/* Page Header */}
      <div className="border-b border-hairline pb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-forest">
              {locale === "bn" ? "সব খেজুরের গুড়" : "Shop All Gur"}
            </h1>
            <p className="mt-2.5 text-base text-muted max-w-2xl">
              {locale === "bn"
                ? "পাটালি, ঝোলা, গুড়ের গুঁড়ো এবং মৌসুমি গিফট বক্স — প্রতিটি ব্যাচ সরাসরি গমবার্ডের মান নিয়ন্ত্রণে।"
                : "Filter by jaggery type, pack weight, or price. All packs ship fresh across Dhaka and 64 districts with Cash on Delivery."}
            </p>
          </div>
          <p className="text-sm text-muted tabular-nums">
            {filtered.length} {filtered.length === 1 ? "pack" : "packs"} available
          </p>
        </div>

        {/* Multi-brand Gombard Collection Tabs */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setCollectionFilter("All")}
            className={`rounded-sm px-3.5 py-1.5 text-xs font-semibold border transition-colors ${
              collectionFilter === "All"
                ? "bg-forest border-forest text-cream"
                : "bg-soft-white border-hairline text-forest hover:border-forest"
            }`}
          >
            All Gombard Lines
          </button>
          {collections.map((col) => (
            <button
              key={col.id}
              type="button"
              onClick={() => setCollectionFilter(col.id)}
              className={`rounded-sm px-3.5 py-1.5 text-xs font-semibold border transition-colors inline-flex items-center gap-1.5 ${
                collectionFilter === col.id
                  ? "bg-forest border-forest text-cream"
                  : "bg-soft-white border-hairline text-forest hover:border-forest"
              }`}
            >
              <span>{col.name}</span>
              {col.status === "upcoming" && (
                <span className="text-[10px] opacity-75">(Upcoming)</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Filter & Sort Controls Bar */}
      <div className="mt-6 rounded-sm border border-hairline bg-soft-white p-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest mr-1">
              <SlidersHorizontal className="h-3.5 w-3.5 text-jaggery" />
              <span>Filter:</span>
            </div>

            {/* Type Filter */}
            <label className="flex items-center gap-2 text-xs text-muted">
              <span className="sr-only">Type</span>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                aria-label="Filter by type"
                className="rounded-sm border border-hairline bg-cream px-3 py-2 text-xs font-medium text-forest focus:border-jaggery focus:outline-none"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    Type: {cat}
                  </option>
                ))}
              </select>
            </label>

            {/* Weight Filter */}
            <label className="flex items-center gap-2 text-xs text-muted">
              <span className="sr-only">Weight</span>
              <select
                value={weightFilter}
                onChange={(e) => setWeightFilter(e.target.value)}
                aria-label="Filter by weight"
                className="rounded-sm border border-hairline bg-cream px-3 py-2 text-xs font-medium text-forest focus:border-jaggery focus:outline-none"
              >
                {weights.map((w) => (
                  <option key={w} value={w}>
                    Weight: {w}
                  </option>
                ))}
              </select>
            </label>

            {/* Price Filter */}
            <label className="flex items-center gap-2 text-xs text-muted">
              <span className="sr-only">Price</span>
              <select
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value)}
                aria-label="Filter by price"
                className="rounded-sm border border-hairline bg-cream px-3 py-2 text-xs font-medium text-forest focus:border-jaggery focus:outline-none"
              >
                <option value="All">Price: All</option>
                <option value="under-500">Under ৳ 500</option>
                <option value="500-1000">৳ 500 – ৳ 1,000</option>
                <option value="over-1000">Over ৳ 1,000</option>
              </select>
            </label>

            {/* Saved Toggle */}
            <button
              type="button"
              onClick={() => setSavedOnly((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-sm border px-3 py-2 text-xs font-medium transition-colors ${
                savedOnly
                  ? "border-jaggery bg-amber-soft text-forest"
                  : "border-hairline bg-cream text-forest hover:border-forest"
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${savedOnly ? "fill-current text-jaggery" : ""}`} />
              <span>Saved ({wishlist.length})</span>
            </button>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 text-xs font-medium text-jaggery hover:text-forest px-2 py-1"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
              className="rounded-sm border border-hairline bg-cream px-3 py-2 text-xs font-medium text-forest focus:border-jaggery focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid or Empty State */}
      {filtered.length === 0 ? (
        <div className="mt-12 rounded-sm border border-hairline bg-soft-white px-6 py-16 text-center">
          <p className="font-serif text-xl text-forest">
            No packs match those filters right now.
          </p>
          <p className="mt-2 text-sm text-muted max-w-md mx-auto">
            {collectionFilter === "gombard-pantry"
              ? "Gombard Pantry is an upcoming collection ready to receive products from the Admin Dashboard."
              : "Try clearing one of the filters to explore our full winter harvest."}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 inline-flex items-center gap-2 rounded-sm bg-forest px-5 py-2.5 text-sm font-semibold text-cream hover:bg-forest-hover transition-colors"
          >
            Reset all filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
