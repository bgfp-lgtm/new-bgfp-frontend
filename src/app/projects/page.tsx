import { workPreview } from "@/data/previews/work";
import type { Metadata } from "next";
import Link from "next/link";
import CTASectionTwo from "@/components/CTASectionTwo";
import CinemaHero from "@/components/cinema/CinemaHero";
import type { Poster } from "@/components/cinema/PosterCylinder";
import WorkCinema from "@/components/cinema/WorkCinema";
import JsonLd from "@/components/JsonLd";
import { getPageBySlug, getProject } from "@/data/loader";
import {
  type Project,
  parseTitle,
  projectKind,
  projectSlug,
} from "@/lib/projects";
import { breadcrumbJsonLd, buildMetadata, ORG_ID, SITE_URL } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const response = await getPageBySlug("projects");
  return buildMetadata({
    override: {
      title: "Film & Video Production Portfolio UK & India | Birthgiver",
      description:
        "Explore our film and video production portfolio: commercials, brand films and cinematic projects delivered for clients across the UK and India.",
    },
    seo: response?.data?.[0]?.seo,
    path: "/projects",
    fallbackTitle: "Film & Video Production Portfolio UK & India | Birthgiver",
    fallbackDescription:
      "Explore our film and video production portfolio: commercials, brand films and cinematic projects delivered for clients across the UK and India.",
  });
}

export default async function Projects() {
  const { data } = await getProject();
  const posters: Poster[] = ((data ?? []) as Project[])
    .filter((p) => p.image?.url)
    .map((p) => ({
      title: parseTitle(p.title).name,
      kind: projectKind(p),
      href: `/projects/${projectSlug(p)}`,
      image: p.image?.url as string,
      link: p.link?.trim() || null,
    }));

  return (
    <main className="bg-black">
      <JsonLd
        data={[
          breadcrumbJsonLd([{ name: "Projects", path: "/projects" }]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "@id": `${SITE_URL}/projects#page`,
            url: `${SITE_URL}/projects`,
            name: "Our work: films by Birthgiver Film Productions",
            about: { "@id": ORG_ID },
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: posters.length,
              itemListElement: posters.map((p, i) => ({
                "@type": "ListItem",
                position: i + 1,
                url: `${SITE_URL}${p.href}`,
                name: `${p.title}, ${p.kind}`,
              })),
            },
          },
        ]}
      />
      <CinemaHero
        eyebrow="Our work"
        title="Films that move."
        text="Commercials, brand films and trailers, made by one team across the UK and India."
        video="/home/work-desktop.mp4"
        poster="/home/work-desktop.webp"
        mobileVideo="/home/work-mobile.mp4"
        mobilePoster="/home/work-mobile.webp"
        preview={workPreview}
        crumbs={[{ name: "Home", href: "/" }, { name: "Our work" }]}
        meta={[`${posters.length} films`, "London", "New Delhi"]}
      >
        <a
          href="#reel"
          className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-black transition-colors hover:bg-red-600 hover:text-white"
        >
          Enter the reel
        </a>
        <Link
          href="/contact"
          className="rounded-full border border-white/30 px-7 py-3 text-sm font-semibold text-white transition-colors hover:border-white"
        >
          Start a project
        </Link>
      </CinemaHero>
      <div id="reel" className="scroll-mt-0">
        <WorkCinema posters={posters} />
      </div>
      <CTASectionTwo />
    </main>
  );
}
