import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FaqSection from "@/components/FaqSection";
import FilmLinks from "@/components/film/FilmLinks";
import LogoLoop from "@/components/homepage/LogoLoop";
import JsonLd from "@/components/JsonLd";
import {
  CategoryLinks,
  EnquiryCta,
  Intro,
  Process,
  RelatedWork,
  ServiceHero,
  SubServiceGrid,
  WhyUs,
} from "@/components/services/ServiceSections";
import WorkShowcase from "@/components/work/WorkShowcase";
import { getHomepageQuery, getProjectList } from "@/data/loader";
import {
  builtCategories,
  filmProcess,
  getCategory,
  serviceCategories,
} from "@/data/services";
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

  const path = `/services/${category.slug}`;
  const isFilm = category.slug === "film-video-production";
  const showcase = category.workKind === "showcase";

  const projects = showcase
    ? []
    : ((await getProjectList()) as Project[])
        .filter((p) => filmSubsForProject(p).length > 0)
        .slice(0, isFilm ? 5 : 4);

  // Brands we've filmed for, carried over from the old /film-production page.
  const homeRes = isFilm ? await getHomepageQuery() : null;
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

  const toLink = (c: (typeof serviceCategories)[number]) => ({
    slug: c.slug,
    title: c.title,
    summary: c.summary,
    href: c.href,
    image: c.image,
  });
  // The film page links to every production stage; the others link to the
  // rest of the studio.
  const stageSlugs = [
    "creative-development",
    "production-services",
    "post-production",
  ];
  // Film links to its stages; a stage links back to Film and its sibling
  // stages; Marketing and Software link to the other two main categories.
  const parent = category.parent ? getCategory(category.parent) : undefined;
  const others = serviceCategories
    .filter((c) => {
      if (c.slug === category.slug || !c.built) return false;
      if (isFilm) return stageSlugs.includes(c.slug);
      if (parent) return c.slug === parent.slug || c.parent === parent.slug;
      return !c.parent;
    })
    .map(toLink);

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
            ...(parent ? [{ name: parent.title, path: parent.href }] : []),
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
          ...(parent ? [{ name: parent.short, href: parent.href }] : []),
          { name: category.title },
        ]}
        floating={{
          label: isFilm ? "We make" : "We offer",
          items: category.subs.slice(0, 5).map((s) => s.short),
        }}
      />
      <Intro
        title={category.introTitle ?? "Every film starts with a reason."}
        paragraphs={category.intro}
      />
      <SubServiceGrid
        categorySlug={category.slug}
        subs={category.subs}
        eyebrow={category.gridEyebrow}
        title={category.gridTitle}
      />
      <Process
        steps={category.process ?? filmProcess}
        heading={category.processHeading}
      />
      {isFilm && (
        <CategoryLinks
          categories={others}
          eyebrow="Every stage, in-house"
          title="From first idea to final frame"
          text="Pre-production, production and post-production, handled by one team. Each stage is also available on its own."
        />
      )}
      {category.why && (
        <WhyUs items={category.why} heading={category.whyHeading} />
      )}
      {showcase ? (
        <div id="work" className="scroll-mt-24">
          <WorkShowcase
            categories={category.showcase ?? []}
            eyebrow={`${category.short} case studies`}
          />
        </div>
      ) : (
        <RelatedWork
          projects={projects}
          title={isFilm ? "Featured productions" : "Films we've made"}
        />
      )}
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
      {!isFilm && (
        <CategoryLinks
          categories={others}
          eyebrow={parent ? parent.title : "More from Birthgiver"}
          title={
            parent ? "Every stage, in-house" : "Explore our other services"
          }
        />
      )}
      <EnquiryCta topic={category.ctaTopic ?? "film"} />
    </main>
  );
}
