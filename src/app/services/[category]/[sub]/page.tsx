import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FaqSection from "@/components/FaqSection";
import JsonLd from "@/components/JsonLd";
import {
  Capabilities,
  EnquiryCta,
  InDepth,
  Intro,
  Process,
  RelatedServices,
  RelatedWork,
  ServiceHero,
  WhyUs,
} from "@/components/services/ServiceSections";
import WorkShowcase from "@/components/work/WorkShowcase";
import { getFilmPage } from "@/data/filmPages";
import { getProjectList } from "@/data/loader";
import {
  builtCategories,
  filmProcess,
  getSub,
  studioWhy,
} from "@/data/services";
import { filmSubsForProject, type Project } from "@/lib/projects";
import { breadcrumbJsonLd, buildMetadata, serviceJsonLd } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return builtCategories().flatMap((c) =>
    c.subs.map((s) => ({ category: c.slug, sub: s.slug })),
  );
}

type Props = { params: Promise<{ category: string; sub: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, sub } = await params;
  const found = getSub(category, sub);
  if (!found) return {};
  return buildMetadata({
    path: `/services/${category}/${sub}`,
    fallbackTitle: found.sub.seoTitle,
    fallbackDescription: found.sub.seoDescription,
    image: found.sub.image,
  });
}

export default async function SubServicePage({ params }: Props) {
  const { category: cSlug, sub: sSlug } = await params;
  const found = getSub(cSlug, sSlug);
  if (!found) notFound();
  const { category, sub } = found;

  const isFilm = category.slug === "film-video-production";
  const showcase = category.workKind === "showcase";
  const filmProjects = showcase
    ? []
    : ((await getProjectList()) as Project[]).filter(
        (p) => filmSubsForProject(p).length > 0,
      );
  // Film pages show projects of that type; pre-production, production and
  // post pages show the films those stages went into.
  const work = isFilm
    ? filmProjects
        .filter((p) => filmSubsForProject(p).includes(sub.slug))
        .slice(0, 6)
    : filmProjects.slice(0, 4);
  const parent = category.parent
    ? builtCategories().find((c) => c.slug === category.parent)
    : undefined;
  const related = sub.related
    .map((slug) => category.subs.find((s) => s.slug === slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const path = `/services/${category.slug}/${sub.slug}`;
  // Long-form copy and FAQs from the old /film-production page this replaced.
  const legacy = sub.legacy ? getFilmPage(sub.legacy) : undefined;
  const seen = new Set(sub.faqs.map((f) => f.question.toLowerCase()));
  const faqs = [
    ...sub.faqs,
    ...(legacy?.faqs ?? []).filter((f) => !seen.has(f.question.toLowerCase())),
  ];
  // "TV Commercials" -> "TV commercial", "Documentaries" -> "documentary".
  const label = sub.short
    .split(" ")
    .map((w) => (w === w.toUpperCase() ? w : w.toLowerCase()))
    .join(" ");
  const topic = sub.ctaTopic ?? label.replace(/ies$/, "y").replace(/s$/, "");

  return (
    <main className="bg-white">
      <JsonLd
        data={[
          serviceJsonLd({
            name: sub.title,
            description: sub.heroText,
            serviceType: sub.title,
            path,
            offers: sub.capabilities.map((c) => ({
              name: c.title,
              description: c.text,
            })),
          }),
          breadcrumbJsonLd([
            { name: "Services", path: "/services" },
            ...(parent ? [{ name: parent.title, path: parent.href }] : []),
            { name: category.title, path: `/services/${category.slug}` },
            { name: sub.short, path },
          ]),
        ]}
      />
      <ServiceHero
        eyebrow={sub.title}
        heading={sub.heroHeading}
        text={sub.heroText}
        image={sub.image}
        video={sub.heroVideo}
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Services", href: "/services" },
          ...(parent ? [{ name: parent.short, href: parent.href }] : []),
          { name: category.short, href: `/services/${category.slug}` },
          { name: sub.short },
        ]}
        floating={{ label: "What you get", items: sub.deliverables }}
      />
      <Intro title={sub.summary} paragraphs={sub.intro} />
      <Capabilities items={sub.capabilities} deliverables={sub.deliverables} />
      {legacy && <InDepth answer={legacy.answer} sections={legacy.sections} />}
      {showcase ? (
        <div id="work" className="scroll-mt-24">
          <WorkShowcase
            categories={sub.work ?? category.showcase ?? []}
            eyebrow={`${sub.short} case studies`}
          />
        </div>
      ) : (
        <RelatedWork
          projects={work}
          title={isFilm ? "Related work" : "Films we've made"}
        />
      )}
      <Process
        steps={sub.process ?? category.process ?? filmProcess}
        heading={category.processHeading}
      />
      <WhyUs items={category.why ?? studioWhy} heading={category.whyHeading} />
      <RelatedServices categorySlug={category.slug} subs={related} />
      <FaqSection faqs={faqs} intro={`Common questions about ${label}.`} />
      <EnquiryCta topic={topic} />
    </main>
  );
}
