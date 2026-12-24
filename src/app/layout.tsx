// src/app/layout.tsx

import type { Metadata } from "next";
import "./globals.css";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import JsonLd from "@/components/JsonLd";
import Footer from "@/components/layouts/Footer";
import Header from "@/components/layouts/Header";
import ScrollProgress from "@/components/shell/ScrollProgress";
import SmoothScroll from "@/components/shell/SmoothScroll";
import WhatsAppButton from "@/components/WhatsAppButton";
import { getGlobalData } from "@/data/loader";
import { serviceNav } from "@/data/services";
import {
  BUSINESS,
  organizationJsonLd,
  SITE_NAME,
  SITE_URL,
  websiteJsonLd,
} from "@/lib/seo";

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
  // Not preloaded: on a phone it competed with the main picture. Text shows
  // at once in a size-matched fallback until it arrives.
  preload: false,
});

// Headlines: a sharper display face; body text stays in DM Sans.
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bricolage",
  adjustFontFallback: true,
});

/**
 * Root metadata is site-wide DEFAULTS only.
 *
 * Deliberately no `title`, `description`, or `alternates.canonical` here:
 * every value set at this level is inherited by every route, which is how
 * the whole site ended up sharing the homepage's title and canonicalling to
 * `/`. Per-route values live in each route's own `generateMetadata`.
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: BUSINESS.legalName,
  category: "Film production",
  formatDetection: { telephone: false, address: false, email: false },
  icons: {
    icon: "/logofav.png",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const globalResponse = await getGlobalData();
  const headerData = globalResponse?.data?.header;

  return (
    <html lang="en">
      <body className={`antialiased ${dmSans.className} ${display.variable}`}>
        {/* Site-wide entity graph: one Organization every page links to. */}
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
        <SmoothScroll />
        <ScrollProgress />
        <Header data={headerData} services={serviceNav()} />
        {children}
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
