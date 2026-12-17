// src/app/layout.tsx

import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layouts/Header";
import Footer from "@/components/layouts/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { getGlobalData } from "@/data/loader";
import JsonLd from "@/components/JsonLd";
import FilmGrain from "@/components/shell/FilmGrain";
import ScrollProgress from "@/components/shell/ScrollProgress";
import SmoothScroll from "@/components/shell/SmoothScroll";
import {
  BUSINESS,
  organizationJsonLd,
  SITE_NAME,
  SITE_URL,
  websiteJsonLd,
} from "@/lib/seo";
import { DM_Sans } from "next/font/google";

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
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
      <body className={`antialiased ${dmSans.className}`}>
        {/* Site-wide entity graph: one Organization every page links to. */}
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
        <SmoothScroll />
        <ScrollProgress />
        <Header data={headerData} />
        {children}
        <Footer />
        <WhatsAppButton />
        <FilmGrain />
      </body>
    </html>
  );
}
