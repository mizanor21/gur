"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Search, X } from "lucide-react";
import { useStore } from "@/lib/store";
import { INITIAL_JOURNAL } from "@/lib/seed-data";
import { formatBDT, getLowestPrice } from "@/lib/format";

export function SearchOverlay() {
  const { searchOpen, setSearchOpen, products, locale } = useStore();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const closeSearch = () => {
    setQuery("");
    setSearchOpen(false);
  };

  useEffect(() => {
    if (!searchOpen) return;
    const t = setTimeout(() => inputRef.current?.focus(), 40);
    return () => clearTimeout(t);
  }, [searchOpen]);

  useEffect(() => {
    if (!searchOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setQuery("");
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [searchOpen, setSearchOpen]);

  if (!searchOpen) return null;

  const q = query.trim().toLowerCase();
  const visibleProducts = products.filter((p) => p.visible);
  const matchedProducts = q
    ? visibleProducts.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.nameBn.includes(query.trim()) ||
          p.category.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q)
      )
    : visibleProducts.slice(0, 4);

  const matchedArticles = q
    ? INITIAL_JOURNAL.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.titleBn.includes(query.trim()) ||
          a.category.toLowerCase().includes(q)
      )
    : INITIAL_JOURNAL.slice(0, 2);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search store"
    >
      <div
        className="fixed inset-0 bg-charcoal/50"
        onClick={closeSearch}
      />

      <div className="relative z-10 w-full max-w-2xl rounded-sm border border-hairline bg-soft-white shadow-2xl overflow-hidden animate-harvest-rise">
        <div className="flex items-center gap-3 border-b border-hairline px-4 py-3.5">
          <Search className="h-5 w-5 text-jaggery shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              locale === "bn"
                ? "পাটালি, ঝোলা, গুড়ের গুঁড়ো বা রেসিপি খুঁজুন..."
                : "Search Patali, Jhola, Gur Powder, or recipes..."
            }
            className="w-full bg-transparent text-base text-charcoal placeholder:text-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={closeSearch}
            aria-label="Close search"
            className="p-1.5 text-muted hover:text-forest"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-5 space-y-6">
          <div>
            <p className="text-xs font-semibold text-muted mb-3">
              {q ? `Matching Products (${matchedProducts.length})` : "Popular Winter Harvest"}
            </p>
            {matchedProducts.length === 0 ? (
              <p className="text-sm text-muted py-2">
                No jaggery packs matched &ldquo;{query}&rdquo;. Try searching Patali, Jhola, or Powder.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {matchedProducts.map((p) => (
                  <Link
                    key={p.id}
                    href={`/product/${p.slug}`}
                    onClick={closeSearch}
                    className="flex items-center gap-3 rounded-sm border border-hairline bg-cream/60 p-2.5 hover:border-jaggery transition-colors"
                  >
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-sm bg-linen">
                      <Image
                        src={p.image}
                        alt={p.name}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-forest truncate">
                        {p.name}
                      </p>
                      <p lang="bn" className="text-xs text-muted font-bengali truncate">
                        {p.nameBn}
                      </p>
                      <p className="mt-0.5 text-xs font-semibold text-jaggery tabular-nums">
                        From {formatBDT(getLowestPrice(p.variants))}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {matchedArticles.length > 0 && (
            <div className="border-t border-hairline pt-4">
              <p className="text-xs font-semibold text-muted mb-2.5">
                Journal & Storage Guides
              </p>
              <div className="space-y-2">
                {matchedArticles.map((art) => (
                  <Link
                    key={art.slug}
                    href={`/journal/${art.slug}`}
                    onClick={closeSearch}
                    className="flex items-center justify-between gap-3 rounded-sm px-2.5 py-2 hover:bg-linen transition-colors"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <BookOpen className="h-4 w-4 text-jaggery shrink-0" />
                      <span className="text-sm text-forest truncate">
                        {art.title}
                      </span>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
