import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, buildMetadata, ORG_ID, SITE_URL } from "@/lib/seo";

/**
 * `contact/page.tsx` is a client component and cannot export metadata, so the
 * route's title/description/canonical live here.
 */
export const metadata: Metadata = buildMetadata({
  path: "/contact",
  fallbackTitle: "Contact Birthgiver | Film Production UK & India",
  fallbackDescription:
    "Contact Birthgiver Film Productions in the UK and India to discuss your film, video marketing or website project. Call +44 7776 842718 (UK) or +91 99991 59950 (India).",
});

export default function ContactLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "ContactPage",
            url: `${SITE_URL}/contact`,
            about: { "@id": ORG_ID },
          },
          breadcrumbJsonLd([{ name: "Contact", path: "/contact" }]),
        ]}
      />
      {children}
    </>
  );
}
