"use client";

import { aboutPreview } from "@/data/previews/about-us";
import Image from "next/image";
import { motion } from "framer-motion";
import CTASection from "@/components/CTASection";
import { getStrapiMedia } from "@/lib/utils";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

// Photos for the About page, matched by card title (set here, not in Strapi).
// Each one is used only on this page.
const aboutImg = (n: string) => `/about/${n}.jpg`;
const highlightImages: Record<string, string> = {
  "Focus on Emotional Impact": aboutImg("highlight-emotional-impact"),
  "Collaborative Creativity": aboutImg("highlight-collaboration"),
  "Innovative Storytelling & Technology": aboutImg("highlight-storytelling-tech"),
  "Social & Sustainable Impact": aboutImg("highlight-social-impact"),
};
const featureImages: Record<string, string> = {
  "Proven Expertise": aboutImg("feature-proven-expertise"),
  "Collaborative Creativity": aboutImg("feature-collaborative"),
  "Emotional Storytelling": aboutImg("feature-emotional-storytelling"),
  "Innovative Technology": aboutImg("feature-innovative-tech"),
  "Social & Sustainable Impact": aboutImg("feature-social-impact"),
};
const highlightFallback = Object.values(highlightImages);
const featureFallback = Object.values(featureImages);
const pickImg = (
  map: Record<string, string>,
  fallback: string[],
  title: string | undefined,
  i: number,
) => (title && map[title.trim()]) || fallback[i % fallback.length];
import CTASectionTwo from "../CTASectionTwo";
import HeroVideo from "../HeroVideo";

// --- Helper Component ---
const SafeImage = ({
  url,
  alt,
  className,
  width,
  height,
}: {
  url: string | null;
  alt: string;
  className?: string;
  width: number;
  height: number;
}) => {
  const fullUrl = getStrapiMedia(url);
  if (!fullUrl) return null;

  return (
    <Image
      src={fullUrl}
      alt={alt}
      width={width}
      height={height}
      // Ensure base classes are present along with passed className
      className={`object-cover ${className || ""}`}
    />
  );
};

export default function AboutUs({
  herosectionData,
  mission,
  vision,
  ourStory,
  highlights,
  features,
  members,
  cta,
}: any) {
  const title = features?.title || "";
  const highlightWord = "BirthGiver";
  const parts = title.split(highlightWord);
  const titlePart1 = parts[0] || "";
  const titlePart2 = parts[1] || "";

  const featureCards = features?.cards || [];

  return (
    <div className="">
      <div className="bg-white min-h-screen flex flex-col">
        {/* =========================================
          1. CINEMATIC HERO SECTION
      ========================================= */}
        <section className="relative h-[90vh] w-full flex flex-col justify-end pb-12 md:pb-24 px-6 md:px-12 overflow-hidden bg-black">
          {/* Background Video */}
          <div className="absolute inset-0 w-full h-full z-0">
            {herosectionData?.video?.url && (
              <div className="absolute inset-0 opacity-90">
                <HeroVideo
                  src={getStrapiMedia(herosectionData.video.url) || undefined}
                  poster="/home/about-us-hero.webp"
                  preview={aboutPreview}
                />
              </div>
            )}
            {/* Gradient for text readability */}
            <div className="absolute inset-0 bg-linear-to-t from-black via-black/40 to-transparent" />
          </div>

          {/* Hero Content */}
          <div className="relative z-10 w-full max-w-screen-2xl mx-auto border-t border-white/20 pt-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-3 h-3 bg-red-600 rounded-full animate-pulse shadow-[0_0_10px_rgba(220,38,38,0.8)]"></div>
              <span className="text-xs font-mono uppercase tracking-widest text-white/80">
                Who We Are
              </span>
            </div>

            {/* Visible from the first paint; only the slide waits for scripts. */}
            <motion.h1
              initial={{ opacity: 1, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-6xl md:text-8xl lg:text-9xl font-bold leading-[0.9] tracking-tighter mb-8 text-white max-w-6xl"
            >
              {herosectionData?.title}
            </motion.h1>

            <div className="flex flex-col md:flex-row justify-between items-end gap-8">
              <motion.p
                initial={{ opacity: 1, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-gray-200 text-lg md:text-xl max-w-2xl leading-relaxed"
              >
                {herosectionData?.description}
              </motion.p>
            </div>
          </div>
        </section>

        {/* --- MAIN CONTENT WRAPPER --- */}
        <motion.div
          initial={false}
          className="w-full"
        >
          {/* --- SECTION 1: WHAT IS BGFP --- */}
          <section className="w-full py-10 px-6 md:px-12 max-w-[1400px] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                What Is BirthGiver Film Productions?
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-12 items-stretch">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="flex flex-col gap-8 h-full"
              >
                <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 flex-1 hover:shadow-xl transition-shadow duration-300">
                  <h4 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <span className="w-1.5 h-8 bg-red-500 rounded-full mr-4 shrink-0"></span>
                    {mission?.title}
                  </h4>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    {mission?.description}
                  </p>
                </div>

                <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 flex-1 hover:shadow-xl transition-shadow duration-300">
                  <h4 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <span className="w-1.5 h-8 bg-red-500 rounded-full mr-4 shrink-0"></span>
                    {vision?.title}
                  </h4>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    {vision?.description}
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="group relative h-full min-h-[520px] overflow-hidden rounded-[28px] bg-neutral-950 p-8 text-white shadow-lg lg:p-10 flex flex-col justify-end"
              >
                <Image
                  src="/about/story-on-set.jpg"
                  alt="On set with Birthgiver Film Productions"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/70 to-black/20" />
                <div className="relative">
                  <h4 className="text-2xl font-bold text-white mb-6 flex items-center">
                    <span className="w-1.5 h-8 bg-red-500 rounded-full mr-4 shrink-0"></span>
                    {ourStory?.title}
                  </h4>
                  <p className="text-white/80 leading-relaxed text-lg">
                    {ourStory?.description}
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-fr">
              {highlights?.map((highlight: any, index: number) => (
                <motion.div
                  key={highlight.id || index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-zinc-100 bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-zinc-200">
                    <Image
                      src={pickImg(highlightImages, highlightFallback, highlight.title, index)}
                      alt={highlight.title || ""}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  </div>
                  <div className="relative flex flex-1 flex-col p-7">
                    <div className="-mt-14 mb-5 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-zinc-200 bg-white shadow-md transition-colors duration-300 group-hover:border-red-600">
                      <SafeImage
                        url={highlight.image?.url}
                        alt={highlight.title || "icon"}
                        width={24}
                        height={24}
                        className="w-6 h-6 text-red-500"
                      />
                    </div>
                    <h5 className="text-xl font-bold text-zinc-900 mb-3 group-hover:translate-x-1 transition-transform duration-300">
                      {highlight.title}
                    </h5>
                    <p className="text-zinc-500 text-sm leading-relaxed">
                      {highlight.description}
                    </p>
                  </div>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-red-600 transition-transform duration-700 group-hover:scale-x-100" />
                </motion.div>
              ))}
            </div>
          </section>

          {/* --- SECTION 2: WHY CHOOSE US --- */}
          <section className="w-full py-8 px-6 md:px-12 max-w-[1400px] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                {titlePart1}
                <span className="text-red-500 mx-2">{highlightWord}</span>
                {titlePart2}
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                {features?.description}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 auto-rows-fr">
              {featureCards.map((feature: any, index: number) => {
                const isLastItem = index === featureCards.length - 1;
                const isOddTotal = featureCards.length % 2 !== 0;
                const shouldSpan = feature.span || (isLastItem && isOddTotal);

                return (
                  <motion.div
                    key={feature.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: feature.delay || 0 }}
                    className={`group relative flex min-h-[340px] h-full overflow-hidden rounded-[24px] bg-neutral-950 p-8 text-white ${
                      shouldSpan ? "md:col-span-2" : ""
                    }`}
                  >
                    <Image
                      src={pickImg(featureImages, featureFallback, feature.title, index)}
                      alt={feature.title || ""}
                      fill
                      sizes={shouldSpan ? "(min-width: 768px) 1400px, 100vw" : "(min-width: 768px) 700px, 100vw"}
                      className="object-cover object-[center_20%] transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/10" />
                    <div className="relative z-10 mt-auto flex flex-col">
                      <div className="mb-5 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/95">
                        <SafeImage
                          url={feature.image?.url}
                          alt={feature.title || "feature"}
                          width={24}
                          height={24}
                          className="w-6 h-6"
                        />
                      </div>
                      <h3 className="mb-3 text-2xl font-bold text-white">
                        {feature.title}
                      </h3>
                      <p className="max-w-2xl leading-relaxed text-white/75">
                        {feature.description}
                      </p>
                    </div>
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-red-600 transition-transform duration-700 group-hover:scale-x-100" />
                  </motion.div>
                );
              })}
            </div>
          </section>

          {/* --- SECTION 3: MEMBERS --- */}
          <section className="w-full py-10 px-6 md:px-12 max-w-[1400px] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12 border-b border-zinc-200 pb-10"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-zinc-900">
                The Minds Behind the Magic.
              </h2>
            </motion.div>

            <div className="flex flex-col gap-24">
              {members?.map((member: any, index: number) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8 }}
                  className={`flex flex-col ${
                    index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                  } items-center gap-12 lg:gap-24`}
                >
                  {/* Image Side */}
                  <div className="w-full lg:w-1/2">
                    <div className="relative group">
                      <div
                        className={`relative w-full ${
                          index === 0
                            ? "aspect-[3/4] md:aspect-[4/5]"
                            : "aspect-[4/5] md:aspect-[6/7]"
                        } overflow-hidden rounded-2xl shadow-2xl transition-all duration-300`}
                      >
                        {/* FIX: Added object-top to ensure the top of the image (where logos usually are) is not cropped */}
                        <SafeImage
                          url={member.image?.url}
                          alt={`${member.name}`}
                          width={800}
                          height={1000}
                          className="w-full h-full object-cover object-top transition-transform duration-700"
                        />
                        {/* Gradient Overlay for Texture */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      </div>
                    </div>
                  </div>

                  {/* Content Side */}
                  <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left">
                    {/* Title is now the label */}
                    <span className="text-red-600 font-bold tracking-widest uppercase text-sm mb-4">
                      {member.title}
                    </span>

                    {/* Name is now the main heading */}
                    <h3 className="text-4xl md:text-6xl font-black text-zinc-900 mb-8 leading-tight">
                      {member.name}
                    </h3>

                    <p className="text-zinc-500 text-lg md:text-xl leading-relaxed mb-10 max-w-lg">
                      {member.description}
                    </p>

                    {member.skills && (
                      <div className="w-full">
                        <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-6">
                          Expertise
                        </h4>
                        <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                          {member.skills.map((skill: any) => (
                            <span
                              key={skill.id}
                              className="px-5 py-2 bg-white border border-zinc-200 text-zinc-700 rounded-2xl text-sm font-medium hover:border-red-500 hover:text-red-600 transition-colors duration-300 shadow-sm"
                            >
                              {skill.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        </motion.div>
      </div>
      <CTASectionTwo />
    </div>
  );
}
