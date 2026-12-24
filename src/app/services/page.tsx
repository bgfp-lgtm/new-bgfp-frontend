import { servicesPreview } from "@/data/previews/services";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaArrowDown, FaArrowRight } from "react-icons/fa";
import CTASection from "@/components/CTASection";
import FaqSection from "@/components/FaqSection";
import HeroVideo from "@/components/HeroVideo";
import LogoLoop from "@/components/homepage/LogoLoop";
import JsonLd from "@/components/JsonLd";
import NewsletterSection from "@/components/NewsletterSection";
import ServicesDirectory from "@/components/services/ServicesDirectory";
import { homeFaqs } from "@/data/faqs";
import { getGlobalData, getHomepageQuery, getPageBySlug } from "@/data/loader";
import { breadcrumbJsonLd, buildMetadata, serviceJsonLd } from "@/lib/seo";
import { getStrapiMedia } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const response = await getPageBySlug("services");
  return buildMetadata({
    override: {
      title: "Film, Marketing & Web Services UK & India | Birthgiver",
      description:
        "Film and video production, video marketing strategy and website and software development for brands in the UK and India, delivered end to end by one team.",
    },
    seo: response?.data?.[0]?.seo,
    path: "/services",
    fallbackTitle: "Film, Marketing & Web Services UK & India | Birthgiver",
    fallbackDescription:
      "Film and video production, video marketing strategy and website and software development for brands in the UK and India, delivered end to end by one team.",
  });
}

export default async function Services() {
  // --- Data Fetching ---
  const response = await getPageBySlug("services");
  const serviceBlock = response?.data?.[0]?.blocks?.find(
    (block: any) => block.__component === "blocks.service",
  );
  const herosection = serviceBlock?.herosection;
  const services = serviceBlock?.services || [];

  const globalresponse = await getGlobalData();
  const cta = globalresponse?.data?.cta[0];

  const homepageResponse = await getHomepageQuery();
  const collaborations = homepageResponse?.data?.blocks?.find(
    (block: any) => block.__component === "homepage.collaborations",
  );

  const logos =
    collaborations?.brands?.map((brand: any) => ({
      src: getStrapiMedia(brand.url),
      alt: brand.name,
      title: brand.name,
    })) || [];

  const heroTitle = herosection?.title || "Our Services";
  const structuredData = [
    serviceJsonLd({
      name: "Film production, marketing strategy and software development",
      description:
        herosection?.description ||
        "End-to-end film and video production, video marketing strategy, and website and software development for brands in the UK and India.",
      serviceType: "Creative production agency",
      path: "/services",
      offers: services.map((service: any) => ({
        name: service.title,
        description: service.description,
      })),
    }),
    breadcrumbJsonLd([{ name: "Services", path: "/services" }]),
  ];

  return (
    <main className="bg-white min-h-screen text-zinc-900 selection:bg-black selection:text-white">
      <JsonLd data={structuredData} />
      {/* --- 1. HERO SECTION --- */}
      <section className="relative h-[90vh] w-full flex flex-col justify-end pb-12 px-6 md:px-12 bg-zinc-900 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 opacity-70">
            <HeroVideo
              src={herosection?.video?.url}
              poster="/home/services-hero.webp"
              preview={servicesPreview}
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        </div>

        <div className="relative z-10 w-full max-w-screen-2xl mx-auto text-white">
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter mb-8 leading-[0.9]">
            {heroTitle}
          </h1>
          <div className="flex justify-between items-end border-t border-white/20 pt-8 mt-8">
            <p className="max-w-md text-lg text-zinc-300 font-light">
              We craft digital experiences that merge art, technology, and
              strategy for brands across the UK and India.
            </p>
            <div className="hidden md:flex flex-col items-center animate-bounce">
              <span className="text-[10px] uppercase tracking-widest mb-2">
                Scroll
              </span>
              <FaArrowDown />
            </div>
          </div>
        </div>
      </section>

      {/* --- 2. All services under the three main categories --- */}
      <div className="w-full bg-zinc-50">
        <ServicesDirectory />
      </div>

      {/* --- 3. NEWSLETTER SECTION (once, not once per service) --- */}
      <NewsletterSection />

      {/* --- 4. Logo Loop --- */}
      {logos.length > 0 && (
        <section className="w-full py-24 bg-zinc-50 border-t border-zinc-200">
          <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
            <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400 mb-12">
              Our Collaborative Partners
            </h3>
            <div className="relative h-20 w-full overflow-hidden grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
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

      <FaqSection faqs={homeFaqs} />

      <CTASection data={cta} />
    </main>
  );
}
