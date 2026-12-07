import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ShopClient } from "@/components/ShopClient";

export const metadata: Metadata = {
  title: "Shop All Gur",
  description:
    "Browse authentic Patali Gur, Jhola Gur, Gur Powder, and winter gift packs by The Gur Story (Gombard).",
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-muted">
          Loading winter harvest catalog...
        </div>
      }
    >
      <ShopClient />
    </Suspense>
  );
}
