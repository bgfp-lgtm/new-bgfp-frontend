import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaArrowRight } from "react-icons/fa";
import CTASectionTwo from "@/components/CTASectionTwo";
import FaqSection from "@/components/FaqSection";
import FilmLinks from "@/components/film/FilmLinks";
import ProjectGrid from "@/components/film/ProjectGrid";
import JsonLd from "@/components/JsonLd";
import { filmPages, getFilmPage } from "@/data/filmPages";
import { getProjectList } from "@/data/loader";
import { movedFilmService } from "@/data/services";
import { type Project, projectImage, projectService } from "@/lib/projects";
import { breadcrumbJsonLd, buildMetadata, ORG_ID, SITE_URL } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 3600;
// Only the pages defined in src/data/filmPages.ts exist; anything else 404s.
export const dynamicParams = false;

export function generateStaticParams() {
  // Service pages moved to /services/film-video-production/* (redirected).
  return filmPages
    .filter((page) => !movedFilmService(page.slug))
    .map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getFilmPage(slug);
  if (!page) return {};
  return buildMetadata({
    path: `/film-production/${slug}`,
    fallbackTitle: page.metaTitle,
    fallbackDescription: page.metaDescription,
  });
}

export default async function FilmSubPage({ params }: Props) {
  const { slug } = await params;
  const page = getFilmPage(slug);
  if (!page) notFound();

  const path = `/film-production/${slug}`;
  const url = new URL(path, SITE_URL).href;
  const parent = page.parent ? getFilmPage(page.parent) : undefined;

  const all: Project[] = await getProjectList();
  const matching = page.projectService
    ? all.filter((p) => projectService(p) === page.projectService)
    : [];
  const featured = (matching.length >= 3 ? matching : all).slice(0, 6);
  // Service pages show their own work; location pages use a neutral image so
  // no project is implied to have been shot in that city.
  const heroImage =
    page.kind === "service" && featured[0]
      ? projectImage(featured[0])
      : "/bg.jpg";

  const crumbs = [
    {
      name: "Film & Video Production",
      path: "/services/film-video-production",
    },
    ...(parent
      ? [{ name: parent.h1, path: `/film-production/${parent.slug}` }]
      : []),
    { name: page.h1, path },
  ];

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}#service`,
      name: page.h1,
      description: page.answer,
      serviceType: page.serviceType,
      url,
      provider: { "@id": ORG_ID },
      areaServed: page.areaServed.map((area) => ({
        "@type": area.type,
        name: area.name,
      })),
    },
    breadcrumbJsonLd(crumbs),
  ];

  return (
    <main className="bg-white text-zinc-900 w-full min-h-screen selection:bg-red-600 selection:text-white">
      <JsonLd data={structuredData} />

      {/* Hero */}
      <section className="relative w-full min-h-[70vh] flex flex-col justify-end pb-12 md:pb-20 px-6 md:px-12 overflow-hidden bg-black">
        {heroImage && (
          <Image
            src={heroImage}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-50"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        <div className="relative z-10 w-full max-w-screen-2xl mx-auto border-t border-white/20 pt-8">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-widest text-white/60">
              <li>
                <Link
                  href="/services/film-video-production"
                  className="hover:text-white"
                >
                  Film Production
                </Link>
              </li>
              {parent && (
                <>
                  <li aria-hidden="true">/</li>
                  <li>
                    <Link
                      href={`/film-production/${parent.slug}`}
                      className="hover:text-white"
                    >
                      {parent.slug === "uk" ? "UK" : "India"}
                    </Link>
                  </li>
                </>
              )}
            </ol>
          </nav>
          <span className="flex items-center gap-3 mb-6 text-xs font-mono uppercase tracking-widest text-white/80">
            <span className="w-3 h-3 bg-red-600 rounded-full" />
            {page.eyebrow}
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tighter mb-8 text-white max-w-6xl">
            {page.h1}
          </h1>
          <p className="text-gray-200 text-lg md:text-xl max-w-3xl leading-relaxed">
            {page.answer}
          </p>
          <Link
            href="/contact"
            className="mt-10 inline-flex items-center gap-2 px-8 py-4 rounded-lg font-bold uppercase tracking-widest text-xs bg-red-600 text-white hover:bg-red-700 transition-colors"
          >
            Get a quote <FaArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </section>

      {/* Body */}
      <div className="max-w-4xl mx-auto px-6 md:px-12 py-16 md:py-24 space-y-16">
        {page.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">
              {section.heading}
            </h2>
            {section.paragraphs?.map((paragraph) => (
              <p
                key={paragraph.slice(0, 40)}
                className="text-lg text-zinc-600 leading-relaxed mb-5"
              >
                {paragraph}
              </p>
            ))}
            {section.bullets && (
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                {section.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex gap-3 text-zinc-700 bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3"
                  >
                    <span
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-red-600 shrink-0"
                      aria-hidden="true"
                    />
                    {bullet}
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      <ProjectGrid
        projects={featured}
        heading={page.kind === "service" ? "Selected work" : "Our recent work"}
        intro="Watch films we have produced for brands in the UK and India."
      />

      <FaqSection faqs={page.faqs} title={`${page.h1}: FAQs`} />

      <FilmLinks current={slug} />

      <CTASectionTwo />
    </main>
  );
}
