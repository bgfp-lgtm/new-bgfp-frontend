import type { Metadata } from "next";
import { getStrapiMedia } from "@/lib/utils";

export const SITE_URL = "https://www.birthgiverfilmproductions.com";
export const SITE_NAME = "Birthgiver Film Productions";

const DEFAULT_OG_IMAGE = "/logofav.png";

/**
 * Verified business facts, used by structured data, llms.txt and copy.
 *
 * Only facts already published on the site (Strapi global CTA + footer) live
 * here. The company serves two home markets — the United Kingdom and India —
 * and also takes on work worldwide. No other country is named on purpose.
 *
 * TO CONFIRM before adding: a street address for the India office. Until it
 * is confirmed, India appears as an area served, never as a postal address.
 */
export const BUSINESS = {
  legalName: "BirthGiver Film Productions Ltd.",
  name: SITE_NAME,
  alternateName: ["BirthGiver Film Productions", "BirthGiver", "BGFP"],
  slogan: "We give birth to your stories",
  description:
    "Birthgiver Film Productions is a UK and India based film production studio offering end-to-end film and video production, marketing strategy, and software and website development for brands, artists and businesses.",
  email: "bgfp@birthgiverfilmproduction.com",
  telephone: "+44 7776 842718",
  logo: `${SITE_URL}/logo.webp`,
  ukAddress: {
    streetAddress: "Seymour Road",
    addressLocality: "London",
    postalCode: "N8 0BH",
    addressCountry: "GB",
  },
  indiaAddress: {
    addressLocality: "Rohini, New Delhi",
    addressRegion: "Delhi",
    addressCountry: "IN",
  },
  indiaTelephone: "+91 99991 59950",
  geo: { latitude: 51.5823, longitude: -0.1227 },
  openingHours: "Mo-Sa 09:00-19:00",
  markets: [
    { name: "United Kingdom", code: "GB" },
    { name: "India", code: "IN" },
  ],
  sameAs: [
    "https://www.instagram.com/birthgiverfilms/",
    "https://www.linkedin.com/company/birthgiver-film-productions/",
    "https://www.tiktok.com/@birthgiver_04",
  ],
} as const;

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const FOUNDER_ID = `${SITE_URL}/about-us#bhaway-mehta`;

/** The studio's founder, as named on the About page. */
export function founderJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": FOUNDER_ID,
    name: "Bhaway Mehta",
    jobTitle: "Founder & Creative Producer",
    url: `${SITE_URL}/about-us`,
    worksFor: { "@id": ORG_ID },
    knowsAbout: [
      "Film production",
      "TV commercial production",
      "Creative producing",
    ],
  };
}

const AREA_SERVED = BUSINESS.markets.map((m) => ({
  "@type": "Country",
  name: m.name,
}));

type StrapiImage = { url?: string | null } | null;

export type StrapiSeo = {
  metaTitle?: string | null;
  metaDescription?: string | null;
  /** Present in Strapi but deliberately NOT rendered — see below. */
  keywords?: string | null;
  metaRobots?: string | null;
  canonicalURL?: string | null;
  metaImage?: StrapiImage;
  socialNetwork?: Array<{
    title?: string | null;
    description?: string | null;
    image?: StrapiImage;
  }> | null;
} | null;

type BuildMetadataArgs = {
  /** Strapi `seo` component for this route, when the content type has one. */
  seo?: StrapiSeo;
  /** Route path, always leading-slash (`/`, `/about-us`, `/blog/my-post`). */
  path: string;
  /** Used when Strapi has no metaTitle for this route. */
  fallbackTitle: string;
  /** Used when Strapi has no metaDescription for this route. */
  fallbackDescription: string;
  /** `article` for blog posts, `website` (default) for everything else. */
  ogType?: "website" | "article";
  /** Absolute or Strapi-relative image to use for social cards. */
  image?: string | null;
  /**
   * Market-targeting override that wins over Strapi's metaTitle /
   * metaDescription. Used on core pages so titles name both home markets
   * (UK and India). Remove the override to hand the page back to Strapi.
   */
  override?: { title: string; description: string };
};

const BRAND_SUFFIX = ` | ${SITE_NAME}`;
const TITLE_MAX = 60;
const DESCRIPTION_MAX = 160;

/** Collapse whitespace (Strapi text often carries hard line breaks). */
const clean = (value: string) => value.replace(/\s+/g, " ").trim();

/**
 * Keeps titles inside the ~60 character SERP width. When a long title carries
 * the brand suffix, the suffix is dropped first so the keyword-bearing part
 * survives intact.
 */
export function fitTitle(raw: string): string {
  const title = clean(raw);
  if (title.length <= TITLE_MAX) return title;
  if (title.endsWith(BRAND_SUFFIX)) {
    return title.slice(0, -BRAND_SUFFIX.length);
  }
  return title;
}

/** Trims a description to ~160 characters on a word boundary. */
export function fitDescription(raw: string): string {
  const description = clean(raw);
  if (description.length <= DESCRIPTION_MAX) return description;
  const cut = description.slice(0, DESCRIPTION_MAX - 1);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

/**
 * Builds per-route metadata with a canonical that points at THIS route.
 *
 * The canonical is derived from `path` unless Strapi explicitly sets
 * `canonicalURL`. Never let it fall back to the site root — a homepage
 * canonical on a sub-page tells Google the page is a duplicate and
 * de-indexes it.
 */
export function buildMetadata({
  seo,
  path,
  fallbackTitle,
  fallbackDescription,
  ogType = "website",
  image,
  override,
}: BuildMetadataArgs): Metadata {
  const title = fitTitle(override?.title || seo?.metaTitle || fallbackTitle);
  const description = fitDescription(
    override?.description || seo?.metaDescription || fallbackDescription,
  );
  const canonical = seo?.canonicalURL || new URL(path, SITE_URL).href;

  const social = seo?.socialNetwork?.[0];
  const ogImage =
    getStrapiMedia(social?.image?.url) ||
    getStrapiMedia(seo?.metaImage?.url) ||
    getStrapiMedia(image) ||
    DEFAULT_OG_IMAGE;

  return {
    title,
    description,
    // `meta keywords` is deliberately not emitted: search engines have
    // ignored it for years and it leaks target terms to competitors. The
    // Strapi field is left in place for editors, just not rendered.
    robots: seo?.metaRobots || {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    alternates: {
      canonical,
    },
    openGraph: {
      title: (!override && social?.title) || title,
      description: (!override && social?.description) || description,
      url: canonical,
      siteName: SITE_NAME,
      locale: "en_GB",
      alternateLocale: ["en_IN"],
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      type: ogType,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

/* ------------------------------------------------------------------ */
/* Structured data (JSON-LD)                                           */
/* ------------------------------------------------------------------ */

/** Site-wide organisation entity. Every other node points at its @id. */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": ORG_ID,
    name: BUSINESS.name,
    legalName: BUSINESS.legalName,
    alternateName: BUSINESS.alternateName,
    slogan: BUSINESS.slogan,
    description: BUSINESS.description,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: BUSINESS.logo,
    },
    image: BUSINESS.logo,
    email: BUSINESS.email,
    telephone: BUSINESS.telephone,
    address: [
      { "@type": "PostalAddress", ...BUSINESS.ukAddress },
      { "@type": "PostalAddress", ...BUSINESS.indiaAddress },
    ],
    geo: {
      "@type": "GeoCoordinates",
      ...BUSINESS.geo,
    },
    openingHours: BUSINESS.openingHours,
    areaServed: AREA_SERVED,
    founder: { "@id": FOUNDER_ID },
    knowsAbout: [
      "End-to-end film production",
      "Film production",
      "Video production",
      "TV commercial production",
      "Digital commercials",
      "Brand films",
      "Corporate video",
      "Feature films",
      "Documentaries",
      "Music videos",
      "Visual effects",
      "Animation",
      "AI video production",
      "AI solutions",
      "AI agents",
      "Business automation",
      "Video marketing",
      "Marketing strategy",
      "Digital advertising",
      "Social media marketing",
      "Website development",
      "Software development",
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: BUSINESS.telephone,
        email: BUSINESS.email,
        areaServed: "GB",
        availableLanguage: ["English"],
      },
      {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: BUSINESS.indiaTelephone,
        email: BUSINESS.email,
        areaServed: "IN",
        availableLanguage: ["English"],
      },
    ],
    sameAs: BUSINESS.sameAs,
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    inLanguage: "en",
    publisher: { "@id": ORG_ID },
  };
}

/** Breadcrumb trail. Pass crumbs after Home, e.g. [{name, path}]. */
export function breadcrumbJsonLd(crumbs: { name: string; path: string }[]) {
  const all = [{ name: "Home", path: "/" }, ...crumbs];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: new URL(crumb.path, SITE_URL).href,
    })),
  };
}

type ServiceJsonLdArgs = {
  name: string;
  description: string;
  serviceType: string;
  path: string;
  offers?: { name: string; description?: string }[];
};

export function serviceJsonLd({
  name,
  description,
  serviceType,
  path,
  offers = [],
}: ServiceJsonLdArgs) {
  const url = new URL(path, SITE_URL).href;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    description: clean(description),
    serviceType,
    url,
    provider: { "@id": ORG_ID },
    areaServed: AREA_SERVED,
    ...(offers.length > 0 && {
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name,
        itemListElement: offers.map((offer) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: offer.name,
            ...(offer.description && {
              description: clean(offer.description),
            }),
          },
        })),
      },
    }),
  };
}

type BlogPostingArgs = {
  slug: string;
  title: string;
  description?: string | null;
  image?: string | null;
  datePublished?: string | null;
  dateModified?: string | null;
};

export function blogPostingJsonLd({
  slug,
  title,
  description,
  image,
  datePublished,
  dateModified,
}: BlogPostingArgs) {
  const url = new URL(`/blog/${slug}`, SITE_URL).href;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: url,
    headline: clean(title).slice(0, 110),
    ...(description && { description: clean(description) }),
    ...(image && { image: [image] }),
    ...(datePublished && { datePublished }),
    ...((dateModified || datePublished) && {
      dateModified: dateModified || datePublished,
    }),
    inLanguage: "en",
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
  };
}

export type Faq = { question: string; answer: string };

export function faqJsonLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

type VideoJsonLdArgs = {
  path: string;
  name: string;
  description: string;
  thumbnailUrl: string;
  uploadDate: string;
  embedUrl?: string | null;
  watchUrl?: string | null;
};

/** VideoObject for a project watch page (video results, key moments). */
export function videoJsonLd({
  path,
  name,
  description,
  thumbnailUrl,
  uploadDate,
  embedUrl,
  watchUrl,
}: VideoJsonLdArgs) {
  const url = new URL(path, SITE_URL).href;
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "@id": `${url}#video`,
    name,
    description: clean(description),
    thumbnailUrl: [thumbnailUrl],
    uploadDate,
    ...(embedUrl && { embedUrl }),
    ...(watchUrl && { url: watchUrl }),
    inLanguage: "en",
    publisher: { "@id": ORG_ID },
  };
}
