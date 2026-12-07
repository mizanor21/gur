import type { Metadata } from "next";
import {
  Hanken_Grotesk,
  Hind_Siliguri,
  Libre_Baskerville,
  Noto_Serif_Bengali,
} from "next/font/google";
import { StoreProvider } from "@/lib/store";
import { SiteShell } from "@/components/SiteShell";
import "./globals.css";

const libreBaskerville = Libre_Baskerville({
  variable: "--font-libre-baskerville",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

const hankenGrotesk = Hanken_Grotesk({
  variable: "--font-hanken-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const notoSerifBengali = Noto_Serif_Bengali({
  variable: "--font-noto-serif-bengali",
  subsets: ["bengali", "latin"],
  weight: ["400", "600", "700"],
});

const hindSiliguri = Hind_Siliguri({
  variable: "--font-hind-siliguri",
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://thegurstory.com"),
  title: {
    default: "The Gur Story (গুড়ের গল্প) — Pure Seasonal Date Palm Jaggery | Gombard",
    template: "%s | The Gur Story by Gombard",
  },
  description:
    "Authentic, small-batch winter date palm jaggery (Patali Gur, Jhola Gur, Gur Powder) from Bangladesh. Pure, seasonal, rooted — by Gombard.",
  keywords: [
    "The Gur Story",
    "Gombard",
    "Khejurer Gur",
    "Patali Gur",
    "Jhola Gur",
    "Date Palm Jaggery Bangladesh",
    "গুড়ের গল্প",
    "খেজুরের গুড়",
  ],
  openGraph: {
    title: "The Gur Story (গুড়ের গল্প) — by Gombard",
    description:
      "A little sweetness, a story from the roots. Small-batch winter date palm jaggery delivered across Bangladesh.",
    type: "website",
    siteName: "The Gur Story",
    images: [{ url: "/images/hero-gur.jpg", width: 896, height: 1200 }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: "The Gur Story by Gombard",
    url: "https://thegurstory.com",
    description:
      "Authentic small-batch seasonal date palm jaggery (Patali Gur, Jhola Gur, Gur Powder) under parent brand Gombard.",
    parentOrganization: {
      "@type": "Organization",
      name: "Gombard",
    },
  };

  return (
    <html
      lang="en"
      className={`${libreBaskerville.variable} ${hankenGrotesk.variable} ${notoSerifBengali.variable} ${hindSiliguri.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-charcoal font-sans selection:bg-amber-soft selection:text-forest">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <StoreProvider>
          <SiteShell>{children}</SiteShell>
        </StoreProvider>
      </body>
    </html>
  );
}
