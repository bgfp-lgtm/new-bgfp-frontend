import type { Metadata } from "next";
import FaqSection from "@/components/FaqSection";
import CinematicCarousel from "@/components/film/CinematicCarousel";
import BelowTheFold from "@/components/homepage/BelowTheFold";
import HeroSection from "@/components/homepage/HeroSection";
import IntroSection from "@/components/homepage/IntroSection";
import ScenesStrip from "@/components/homepage/ScenesStrip";
import Services from "@/components/homepage/Services";
import OurBrandsLogos from "@/components/OurBrandsLogos";
import { homeFaqs } from "@/data/faqs";
import { getGlobalData, getHomepageQuery, getProject } from "@/data/loader";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const homepage = await getHomepageQuery();
  return buildMetadata({
    override: {
      // Distinct from /film-production so the two pages don't compete.
      title: "Birthgiver Film Productions | Film Studio in UK & India",
      description:
        "Birthgiver Film Productions is a UK and India based film production studio offering end-to-end video production, marketing strategy and web development.",
    },
    seo: homepage?.data?.seo,
    path: "/",
    fallbackTitle: "Film Production Company UK & India | Birthgiver",
    fallbackDescription:
      "Birthgiver Film Productions is a UK and India based film production studio offering end-to-end video production, marketing strategy and web development.",
  });
}

export default async function Home() {
  const response = await getHomepageQuery();
  const blocks: any[] = response?.data?.blocks ?? [];
  // Fetch Project Data
  const { data: projects } = await getProject();

  const herosection = blocks.find(
    (blocks: any) => blocks.__component === "blocks.hero-section",
  );

  const introSection = blocks.find(
    (blocks: any) => blocks.__component === "homepage.spectrum",
  );

  const services = blocks.find(
    (blocks: any) => blocks.__component === "homepage.service",
  );

  const otherServices = blocks.find(
    (blocks: any) => blocks.__component === "homepage.other-services",
  );

  const ready = blocks.find(
    (blocks: any) => blocks.__component === "homepage.ready-to-get-started",
  );

  const testimonials = blocks.find(
    (blocks: any) => blocks.__component === "homepage.testimonials",
  );

  const collaborations = blocks.find(
    (blocks: any) => blocks.__component === "homepage.collaborations",
  );

  const globalresponse = await getGlobalData();
  const cta = globalresponse?.data?.cta?.[0];

  return (
    // FIX: Added 'overflow-x-hidden' to the main wrapper to prevent horizontal scrollbars
    // caused by animations or off-screen elements.
    <div className="w-full overflow-x-hidden">
      <HeroSection data={herosection} />
      <IntroSection data={introSection} />
      <OurBrandsLogos data={collaborations} />
      <Services data={services} />
      <ScenesStrip />
      <CinematicCarousel projects={projects} />
      <BelowTheFold
        otherServices={otherServices}
        readyData={ready}
        testimonials={testimonials}
        collaborations={collaborations}
        cta={cta}
      >
        <FaqSection
          faqs={homeFaqs}
          intro="Film production, marketing and web development for brands in the UK and India."
        />
      </BelowTheFold>
    </div>
  );
}
