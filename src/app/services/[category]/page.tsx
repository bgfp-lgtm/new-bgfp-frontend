import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FaFilm } from "react-icons/fa";
import FaqSection from "@/components/FaqSection";
import FilmLinks from "@/components/film/FilmLinks";
import ServiceCard from "@/components/film/ServiceCard";
import ServicesPanel from "@/components/film/ServicesPanel";
import LogoLoop from "@/components/homepage/LogoLoop";
import JsonLd from "@/components/JsonLd";
import {
  EnquiryCta,
  Intro,
  Process,
  RelatedWork,
  ServiceHero,
  SubServiceGrid,
  WhyUs,
} from "@/components/services/ServiceSections";
import { getHomepageQuery, getPageBySlug, getProjectList } from "@/data/loader";
import { cardImageFor, sortFilmCards } from "@/data/serviceCardImages";
import { builtCategories, filmProcess, getCategory } from "@/data/services";
import { filmSubsForProject, type Project } from "@/lib/projects";
import { breadcrumbJsonLd, buildMetadata, serviceJsonLd } from "@/lib/seo";
import { getStrapiMedia } from "@/lib/utils";

export const dynamicParams = false;

export function generateStaticParams() {
  return builtCategories().map((c) => ({ category: c.slug }));
}

type Props = { params: Promise<{ category: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  return buildMetadata({
    path: `/services/${category.slug}`,
    fallbackTitle: category.seoTitle || category.title,
    fallbackDescription: category.seoDescription || category.summary,
    image: category.image,
  });
}

export default async function CategoryPage({ params }: Props) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const projects = (await getProjectList()) as Project[];
  const featured = projects
    .filter((p) => filmSubsForProject(p).length > 0)
    .slice(0, 5);

  const path = `/services/${category.slug}`;
  const isFilm = category.slug === "film-video-production";

  // Every production stage we cover (Strapi sub-services, with our card
  // images) and the brands we've filmed for, carried over from the old
  // /film-production page.
  const [servicesRes, homeRes] = isFilm
    ? await Promise.all([getPageBySlug("services"), getHomepageQuery()])
    : [null, null];
  const filmService = servicesRes?.data?.[0]?.blocks
    // biome-ignore lint/suspicious/noExplicitAny: Strapi dynamic zone
    ?.find((b: any) => b.__component === "blocks.service")
    // biome-ignore lint/suspicious/noExplicitAny: Strapi dynamic zone
    ?.services?.find((s: any) => s.href === "/film-production");
  const stages = sortFilmCards(filmService?.subServices || []);
  const logos =
    homeRes?.data?.blocks
      // biome-ignore lint/suspicious/noExplicitAny: Strapi dynamic zone
      ?.find((b: any) => b.__component === "homepage.collaborations")
      // biome-ignore lint/suspicious/noExplicitAny: Strapi dynamic zone
      ?.brands?.map((brand: any) => ({
        src: getStrapiMedia(brand.url),
        alt: brand.name,
        title: brand.name,
      })) || [];

  return (
    <main className="bg-white">
      <JsonLd
        data={[
          serviceJsonLd({
            name: category.title,
            description: category.heroText,
            serviceType: category.title,
            path,
            offers: category.subs.map((s) => ({
              name: s.title,
              description: s.summary,
            })),
          }),
          breadcrumbJsonLd([
            { name: "Services", path: "/services" },
            { name: category.title, path },
          ]),
        ]}
      />
      <ServiceHero
        eyebrow={category.title}
        heading={category.heroHeading}
        text={category.heroText}
        image={category.image}
        video={category.heroVideo}
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Services", href: "/services" },
          { name: category.title },
        ]}
        floating={{
          label: "We make",
          items: category.subs.slice(0, 5).map((s) => s.short),
        }}
      />
      <Intro
        title="Every film starts with a reason."
        paragraphs={category.intro}
      />
      <SubServiceGrid categorySlug={category.slug} subs={category.subs} />
      <Process steps={filmProcess} />
      {stages.length > 0 && (
        <ServicesPanel
          eyebrow="Every stage, in-house"
          title="From first idea to final frame"
          subtitle="Pre-production, production and post-production, handled by one team. These are the stages we cover on every film."
          badge={<FaFilm className="h-5 w-5" />}
        >
          {/* biome-ignore lint/suspicious/noExplicitAny: Strapi sub-service */}
          {stages.map((service: any, index: number) => (
            <ServiceCard
              key={service.id || index}
              service={service}
              index={index}
              imageUrl={
                cardImageFor(service.title) ??
                getStrapiMedia(service.image?.url)
              }
            />
          ))}
        </ServicesPanel>
      )}
      {category.why && <WhyUs items={category.why} />}
      <RelatedWork projects={featured} title="Featured productions" />
      {logos.length > 0 && (
        <section className="w-full bg-white py-12">
          <div className="mx-auto max-w-7xl px-6 text-center md:px-12">
            <h2 className="mb-10 text-sm font-bold uppercase tracking-widest text-zinc-400">
              Brands we&apos;ve filmed for
            </h2>
            <div className="relative h-20 w-full overflow-hidden">
              <LogoLoop
                logos={logos}
                speed={40}
                direction="left"
                logoHeight={45}
                gap={80}
                pauseOnHover
              />
            </div>
          </div>
        </section>
      )}
      {category.faqs && (
        <FaqSection
          faqs={category.faqs}
          intro={`Common questions about ${category.title.toLowerCase()}.`}
        />
      )}
      {isFilm && <FilmLinks />}
      <EnquiryCta topic="film" />
    </main>
  );
}
