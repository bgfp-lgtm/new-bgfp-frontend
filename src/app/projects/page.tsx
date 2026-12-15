import type { Metadata } from "next";
import ProjectPage from "@/components/projectpage/ProjectPage";
import { getGlobalData, getPageBySlug, getProject } from "@/data/loader";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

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
  const globalresponse = await getGlobalData();
  const cta = globalresponse?.data?.cta?.[0];

  const { data } = await getProject();
  return (
    <div>
      <JsonLd data={breadcrumbJsonLd([{ name: "Projects", path: "/projects" }])} />
      <ProjectPage cta={cta} projects={data} />
    </div>
  );
}
