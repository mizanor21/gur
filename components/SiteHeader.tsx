"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Heart,
  Menu,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { useStore } from "@/lib/store";

export function SiteHeader() {
  const pathname = usePathname();
  const {
    locale,
    setLocale,
    cartCount,
    wishlist,
    setCartOpen,
    setSearchOpen,
  } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: "/shop", en: "Shop", bn: "শপ" },
    { href: "/story", en: "Our Story", bn: "আমাদের গল্প" },
    { href: "/journal", en: "Journal", bn: "জার্নাল" },
    { href: "/contact", en: "Contact", bn: "যোগাযোগ" },
    { href: "/order-tracking", en: "Track Order", bn: "অর্ডার ট্র্যাক" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-cream/95 border-b border-hairline backdrop-blur-xs">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-[70px] items-center justify-between gap-4">
          {/* Mobile Menu Trigger + Brand */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-sm border border-hairline text-forest hover:bg-linen transition-colors"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            <Link href="/" className="group flex flex-col leading-none">
              <span className="font-serif text-lg sm:text-xl font-bold tracking-[0.06em] text-forest group-hover:text-jaggery transition-colors">
                THE GUR STORY
              </span>
              <span className="mt-1 flex items-center gap-2 text-[11px] text-muted">
                <span lang="bn" className="font-bengali text-xs text-jaggery">
                  গুড়ের গল্প
                </span>
                <span aria-hidden="true" className="text-hairline-strong">
                  •
                </span>
                <span className="tracking-[0.14em] uppercase text-[10px]">
                  by Gombard
                </span>
              </span>
            </Link>
          </div>

          {/* Primary Desktop Nav */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
            {navItems.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium transition-colors py-1 border-b-2 ${active
                      ? "text-forest border-jaggery"
                      : "text-charcoal/80 border-transparent hover:text-forest hover:border-hairline-strong"
                    }`}
                >
                  {locale === "bn" ? (
                    <span lang="bn" className="font-bengali-sans">
                      {item.bn}
                    </span>
                  ) : (
                    item.en
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Bilingual Toggle */}
            <div
              role="group"
              aria-label="Language switcher"
              className="hidden sm:inline-flex items-center rounded-sm border border-hairline bg-soft-white p-0.5 text-xs"
            >
              <button
                type="button"
                onClick={() => setLocale("en")}
                className={`px-2 py-1 rounded-[2px] font-medium transition-colors ${locale === "en"
                    ? "bg-forest text-cream"
                    : "text-muted hover:text-forest"
                  }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLocale("bn")}
                lang="bn"
                className={`px-2 py-1 rounded-[2px] font-bengali-sans font-medium transition-colors ${locale === "bn"
                    ? "bg-forest text-cream"
                    : "text-muted hover:text-forest"
                  }`}
              >
                বাংলা
              </button>
            </div>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products and articles"
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-forest hover:bg-linen transition-colors"
            >
              <Search className="h-[18px] w-[18px]" />
            </button>

            <Link
              href="/shop?saved=1"
              aria-label={`Saved items (${wishlist.length})`}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-sm text-forest hover:bg-linen transition-colors"
            >
              <Heart className="h-[18px] w-[18px]" />
              {wishlist.length > 0 && (
                <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-jaggery px-1 text-[10px] font-semibold text-soft-white tabular-nums">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Shopping cart (${cartCount} items)`}
              className="relative inline-flex h-10 items-center gap-2 rounded-sm bg-forest px-3 sm:px-3.5 text-sm font-medium text-cream hover:bg-forest-hover transition-colors"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">
                {locale === "bn" ? "ব্যাগ" : "Cart"}
              </span>
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-amber text-xs font-bold text-forest px-1 tabular-nums">
                {cartCount}
              </span>
            </button>

            {/* <Link
              href="/admin"
              title="Store Admin Dashboard"
              className="hidden md:inline-flex h-10 items-center gap-1.5 rounded-sm border border-hairline bg-soft-white px-3 text-xs font-medium text-forest hover:border-forest transition-colors"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>Admin</span>
            </Link> */}
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-hairline bg-soft-white px-4 py-4 animate-harvest-rise">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-hairline">
            <span className="text-xs text-muted">
              {locale === "bn" ? "ভাষা নির্বাচন করুন" : "Language"}
            </span>
            <div className="inline-flex items-center rounded-sm border border-hairline bg-cream p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setLocale("en")}
                className={`px-2.5 py-1 rounded-[2px] font-medium ${locale === "en" ? "bg-forest text-cream" : "text-muted"
                  }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLocale("bn")}
                lang="bn"
                className={`px-2.5 py-1 rounded-[2px] font-bengali-sans font-medium ${locale === "bn" ? "bg-forest text-cream" : "text-muted"
                  }`}
              >
                বাংলা
              </button>
            </div>
          </div>

          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between rounded-sm px-3 py-2.5 text-base font-medium text-forest hover:bg-linen"
              >
                <span>{locale === "bn" ? item.bn : item.en}</span>
                <span lang="bn" className="text-xs text-muted font-bengali-sans">
                  {locale === "bn" ? item.en : item.bn}
                </span>
              </Link>
            ))}
            {/* <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 flex items-center gap-2 rounded-sm border border-hairline bg-cream px-3 py-2.5 text-sm font-medium text-forest"
            >
              <SlidersHorizontal className="h-4 w-4 text-jaggery" />
              <span>Store Admin Dashboard</span>
            </Link> */}
          </nav>
        </div>
      )}
    </header>
  );
}
