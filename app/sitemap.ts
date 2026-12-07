import type { MetadataRoute } from "next";
import { INITIAL_JOURNAL, INITIAL_PRODUCTS, POLICY_PAGES } from "@/lib/seed-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://thegurstory.com";

  const staticRoutes = [
    "",
    "/shop",
    "/story",
    "/journal",
    "/contact",
    "/checkout",
    "/order-tracking",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const productRoutes = INITIAL_PRODUCTS.map((p) => ({
    url: `${baseUrl}/product/${p.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const journalRoutes = INITIAL_JOURNAL.map((a) => ({
    url: `${baseUrl}/journal/${a.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const policyRoutes = Object.keys(POLICY_PAGES).map((slug) => ({
    url: `${baseUrl}/policies/${slug}`,
    changeFrequency: "yearly" as const,
    priority: 0.4,
  }));

  return [...staticRoutes, ...productRoutes, ...journalRoutes, ...policyRoutes];
}
