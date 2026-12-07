"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { useStore } from "@/lib/store";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { CartDrawer } from "./CartDrawer";
import { SearchOverlay } from "./SearchOverlay";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { toast, settings } = useStore();
  const isAdmin = pathname.startsWith("/admin");
  const isProductPage = pathname.startsWith("/product/");

  return (
    <>
      {!isAdmin && <SiteHeader />}

      <main className="flex-1">{children}</main>

      {!isAdmin && <SiteFooter />}

      <CartDrawer />
      <SearchOverlay />

      {/* Non-intrusive WhatsApp floating button */}
      {!isAdmin && (
        <a
          href={settings.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className={`fixed right-4 z-30 inline-flex items-center gap-2 rounded-full bg-forest px-4 py-2.5 text-xs font-semibold text-cream shadow-lg border border-cream/15 hover:bg-forest-hover transition-all ${
            isProductPage ? "bottom-20 md:bottom-6" : "bottom-5"
          }`}
        >
          <MessageCircle className="h-4 w-4 text-amber" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      )}

      {/* Subtle Toast Feedback */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed left-1/2 bottom-6 z-50 -translate-x-1/2 flex items-center gap-2.5 rounded-sm bg-forest px-4 py-3 text-sm font-medium text-cream shadow-xl border border-amber/30 animate-harvest-rise"
        >
          <CheckCircle2 className="h-4 w-4 text-amber shrink-0" />
          <span>{toast}</span>
        </div>
      )}
    </>
  );
}
