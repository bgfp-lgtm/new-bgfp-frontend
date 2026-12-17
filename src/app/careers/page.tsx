import type { Metadata } from "next";
import CareersPage from "@/components/careerpage/CareersPage";
import JsonLd from "@/components/JsonLd";
import { getGlobalData, getPageBySlug } from "@/data/loader";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const response = await getPageBySlug("careers");
  return buildMetadata({
    override: {
      title: "Film Production Careers UK & India | Birthgiver",
      description:
        "Explore creative film careers, internships and production roles at Birthgiver Film Productions in the UK and India.",
    },
    seo: response?.data?.[0]?.seo,
    path: "/careers",
    fallbackTitle: "Film Production Careers UK & India | Birthgiver",
    fallbackDescription:
      "Explore creative film careers, internships and production roles at Birthgiver Film Productions in the UK and India.",
  });
}

export default async function Careers() {
  const response = await getPageBySlug("careers");

  const careersBlock = response?.data?.[0]?.blocks?.find(
    (block: any) => block.__component === "blocks.careers",
  );

  const globalresponse = await getGlobalData();
  const cta = globalresponse?.data?.cta?.[0];
  return (
    <div>
      <JsonLd
        data={breadcrumbJsonLd([{ name: "Careers", path: "/careers" }])}
      />
      <CareersPage careersBlock={careersBlock} cta={cta} />
    </div>
  );
}
