import { getGlobalData, getPageBySlug } from "@/data/loader";
import AboutUs from "@/components/aboutpage/AboutUs";
import type { Metadata } from "next";
import { breadcrumbJsonLd, buildMetadata, ORG_ID, SITE_URL } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

export async function generateMetadata(): Promise<Metadata> {
  const response = await getPageBySlug("about");
  return buildMetadata({
    override: {
      title: "About Birthgiver | Film Production Studio UK & India",
      description:
        "Meet the team behind Birthgiver Film Productions, a creative film production studio in the UK and India delivering cinematic video, marketing and software work.",
    },
    seo: response?.data?.[0]?.seo,
    path: "/about-us",
    fallbackTitle: "About Us | Film Production Studio UK & India | Birthgiver",
    fallbackDescription:
      "Meet the team behind Birthgiver Film Productions, a creative film production studio in the UK and India delivering cinematic video, marketing and software work.",
  });
}

export default async function About() {
  const response = await getPageBySlug("about");

  const aboutBlock = response?.data?.[0]?.blocks?.find(
    (block: any) => block.__component === "blocks.about-us"
  );

  const globalresponse = await getGlobalData();
  const cta = globalresponse?.data?.cta?.[0];

  const herosectionData = aboutBlock?.herosection;
  const mission = aboutBlock?.mission;
  const vision = aboutBlock?.vision;
  const ourStory = aboutBlock?.ourStory;
  const highlights = aboutBlock?.highlights;
  const features = aboutBlock?.features;
  const members = aboutBlock?.members;

  return (
    <div>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "AboutPage",
            url: `${SITE_URL}/about-us`,
            about: { "@id": ORG_ID },
          },
          breadcrumbJsonLd([{ name: "About Us", path: "/about-us" }]),
        ]}
      />
      <AboutUs
        herosectionData={herosectionData}
        mission={mission}
        vision={vision}
        ourStory={ourStory}
        highlights={highlights}
        features={features}
        members={members}
        cta={cta}
      />
    </div>
  );
}
