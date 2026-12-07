"use client";

import React from "react";
import Link from "next/link";
import { Mail, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { useStore } from "@/lib/store";

export function SiteFooter() {
  const { settings, locale } = useStore();

  return (
    <footer className="bg-forest text-cream border-t border-forest-hover">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div>
              <p className="font-serif text-2xl tracking-[0.06em] text-soft-white">
                THE GUR STORY
              </p>
              <p lang="bn" className="mt-1 font-bengali text-base text-amber">
                গুড়ের গল্প — খাঁটি • মৌসুমি • শিকড়ের স্বাদ
              </p>
            </div>
            <p className="text-sm leading-relaxed text-cream/80 max-w-sm">
              {locale === "bn"
                ? "গমবার্ডের প্রথম মৌসুমি উদ্যোগ। শীতের ভোরে সংগৃহীত খাঁটি খেজুরের রস থেকে ছোট ব্যাচে তৈরি পাটালি, ঝোলা ও গুড়ের গুঁড়ো।"
                : "The inaugural seasonal collection under Gombard — pure winter date palm jaggery collected at dawn and packed with honest provenance."}
            </p>
            <div className="pt-2 inline-flex items-center gap-2 rounded-sm border border-cream/15 bg-soft-white/5 px-3 py-2 text-xs text-cream/85">
              <ShieldCheck className="h-4 w-4 text-amber shrink-0" />
              <span>Gombard Umbrella Store • Future product lines ready</span>
            </div>
          </div>

          {/* Shop Links */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-sm font-bold text-soft-white mb-4">
              {locale === "bn" ? "শপ করুন" : "Shop"}
            </h3>
            <ul className="space-y-2.5 text-sm text-cream/80">
              <li>
                <Link href="/shop" className="hover:text-amber transition-colors">
                  All Winter Gur
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=Patali+Gur"
                  className="hover:text-amber transition-colors"
                >
                  Patali Gur
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=Jhola+Gur"
                  className="hover:text-amber transition-colors"
                >
                  Jhola Gur
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=Powder+Gur"
                  className="hover:text-amber transition-colors"
                >
                  Gur Powder
                </Link>
              </li>
              <li>
                <Link
                  href="/order-tracking"
                  className="hover:text-amber transition-colors"
                >
                  Track Your Order
                </Link>
              </li>
            </ul>
          </div>

          {/* Explore & Policies */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-sm font-bold text-soft-white mb-4">
              {locale === "bn" ? "জানুন ও নীতিমালা" : "Explore & Policies"}
            </h3>
            <ul className="space-y-2.5 text-sm text-cream/80">
              <li>
                <Link href="/story" className="hover:text-amber transition-colors">
                  Our Sourcing Story
                </Link>
              </li>
              <li>
                <Link href="/journal" className="hover:text-amber transition-colors">
                  Journal, Recipes & Storage
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-amber transition-colors">
                  Contact & FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/policies/delivery"
                  className="hover:text-amber transition-colors"
                >
                  Delivery Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/policies/returns"
                  className="hover:text-amber transition-colors"
                >
                  Returns & Refunds
                </Link>
              </li>
              <li>
                <Link
                  href="/policies/privacy"
                  className="hover:text-amber transition-colors"
                >
                  Privacy & Terms
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Support */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-sm font-bold text-soft-white mb-4">
              {locale === "bn" ? "সরাসরি সহায়তা" : "Direct Support"}
            </h3>
            <ul className="space-y-3 text-sm text-cream/85">
              <li>
                <a
                  href={settings.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-amber transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-amber shrink-0" />
                  <span>WhatsApp Support</span>
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-amber shrink-0" />
                <span className="tabular-nums">{settings.supportPhone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-amber shrink-0" />
                <a
                  href={`mailto:${settings.supportEmail}`}
                  className="hover:text-amber transition-colors"
                >
                  {settings.supportEmail}
                </a>
              </li>
            </ul>
            <p className="mt-4 text-xs text-cream/60 leading-relaxed">
              Placeholder contact details pending final owner verification before public launch.
            </p>
            <div className="mt-5">
              <Link
                href="/admin"
                className="inline-flex items-center gap-2 rounded-sm border border-cream/25 px-3.5 py-2 text-xs font-medium text-cream hover:bg-cream hover:text-forest transition-colors"
              >
                Open Store Admin Dashboard
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-cream/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-cream/65">
          <p>
            © 2026 Gombard — The Gur Story ({settings.domain}). All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <span>Cash on Delivery</span>
            <span>•</span>
            <span>bKash / Nagad / SSLCommerz Ready</span>
            <span>•</span>
            <Link href="/policies/terms" className="hover:text-cream">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
