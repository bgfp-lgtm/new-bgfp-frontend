"use client";

import { careersPreview } from "@/data/previews/careers";
import { motion } from "framer-motion";
import {
  FaBriefcase,
  FaArrowRight,
  FaCheck,
  FaLightbulb,
  FaUsers,
  FaRocket,
  FaHeart,
  FaHandshake,
  FaGlobe,
  FaLaptopCode,
  FaChartLine,
  FaUmbrellaBeach,
  FaMoneyBillWave,
  FaCoffee,
  FaGift,
  FaEnvelope,
} from "react-icons/fa";
import Image from "next/image";
import CTASectionTwo from "../CTASectionTwo";
import HeroVideo from "../HeroVideo";
import { internshipIntro, openRoles } from "@/data/openRoles";

// Pictures for the careers page, set here rather than in Strapi. Matched by
// card title, falling back to the card's position.
const img = (name: string) => `/careers/${name}.jpg`;
const cultureImages: Record<string, string> = {
  "Passion for Storytelling": img("culture-storytelling"),
  "Innovation First": img("culture-innovation"),
  "Collaborative Spirit": img("culture-collaboration"),
  "Growth Mindset": img("culture-growth"),
};
const cultureFallback = Object.values(cultureImages);
const gainImages: Record<string, string> = {
  "Hands-on film production experience": img("gain-hands-on"),
  "Professional mentorship program": img("gain-mentorship"),
  "Portfolio building opportunities": img("gain-portfolio"),
  "Industry networking events": img("gain-networking"),
  "Access to latest equipment": img("gain-equipment"),
  "Real project involvement": img("gain-real-projects"),
  "Letter of recommendation": img("gain-recommendation"),
  "Career guidance and advice": img("gain-career-guidance"),
};
const gainFallback = Object.values(gainImages);
const pick = (
  map: Record<string, string>,
  fallback: string[],
  title: string | undefined,
  index: number,
) => (title && map[title.trim()]) || fallback[index % fallback.length];

// Icon mapping function
const getIconForCard = (
  index: number,
  type: "culture" | "perk" | "process"
) => {
  const cultureIcons = [FaLightbulb, FaUsers, FaRocket, FaHeart];

  const perkIcons = [
    FaHandshake, // Collaborative Environment
    FaGlobe, // Remote/Global Opportunities
    FaLaptopCode, // Latest Tech/Gear
    FaChartLine, // Growth & Development
    FaUmbrellaBeach, // Paid Time Off
    FaMoneyBillWave, // Competitive Salary
    FaCoffee, // Office Perks
    FaGift, // Bonuses/Rewards
  ];

  const processIcons = [FaBriefcase, FaCheck, FaRocket];

  const icons =
    type === "culture"
      ? cultureIcons
      : type === "perk"
      ? perkIcons
      : processIcons;

  const IconComponent = icons[index % icons.length];

  return (
    <IconComponent className="w-6 h-6 text-zinc-900 group-hover:text-red-600 transition-colors duration-300" />
  );
};

export default function CareersPage({ careersBlock, cta }: any) {
  // The Strapi original is 7.5 MB; /home/careers-hero.mp4 is the same clip at
  // 1 MB. A different video uploaded to Strapi is used as it is.
  const cmsVideo: string | undefined = careersBlock?.herosection?.video?.url;
  const heroVideo = cmsVideo?.includes("career_9c4c055476")
    ? "/home/careers-hero.mp4"
    : cmsVideo;

  // Helpers for grid logic
  const cultureCards = careersBlock?.culture?.cards || [];
  const perkCards = careersBlock?.gain?.cards || [];
  const processSteps = careersBlock?.apply?.cards || [];

  return (
    <div className="bg-white min-h-screen text-zinc-900 selection:bg-red-600 selection:text-white">
      {/* --- 1. Cinematic Hero Section --- */}
      <section className="relative h-[90vh] w-full flex flex-col justify-end pb-12 md:pb-24 px-6 md:px-12 overflow-hidden">
        {/* Background Video */}
        <div className="absolute inset-0 w-full h-full z-0">
          <div className="absolute inset-0 opacity-80">
            <HeroVideo
              src={heroVideo}
              poster="/home/careers-hero.webp"
              preview={careersPreview}
            />
          </div>
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 w-full max-w-screen-2xl mx-auto border-t border-white/20 pt-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-3 h-3 bg-red-600 rounded-full animate-pulse shadow-[0_0_10px_rgba(220,38,38,0.8)]"></div>
            <span className="text-xs font-mono uppercase tracking-widest text-white/80">
              Careers & Culture
            </span>
          </div>

          {/* Visible from the first paint; only the slide waits for scripts. */}
          <motion.h1
            initial={{ opacity: 1, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-6xl md:text-8xl lg:text-9xl font-bold leading-[0.9] tracking-tighter mb-8 text-white max-w-6xl"
          >
            {careersBlock?.herosection?.title || "Join the Movement."}
          </motion.h1>

          <div className="flex flex-col md:flex-row justify-between items-end gap-8">
            <div className="max-w-2xl">
              <motion.p
                initial={false}
                className="text-gray-200 text-lg md:text-xl leading-relaxed mb-6"
              >
                {careersBlock?.herosection?.description}
              </motion.p>

              {/* Tags as Pill Labels */}
              <div className="flex flex-wrap gap-2">
                {careersBlock?.herosection?.tags?.map((tag: any) => (
                  <span
                    key={tag.id}
                    className="px-3 py-1 border border-white/30 rounded-full text-xs font-mono uppercase tracking-widest text-white/80 backdrop-blur-sm"
                  >
                    {tag.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- 2. Company Culture (Rounded Cards with Icons) --- */}
      <section className="relative w-full px-6 md:px-12 py-10 bg-white">
        <div className="max-w-screen-2xl mx-auto">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-zinc-200 pb-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-2">
                {careersBlock?.culture?.title || "Our Culture"}
              </h2>
              <p className="text-zinc-500 font-medium max-w-xl">
                {careersBlock?.culture?.description}
              </p>
            </div>
          </div>

          {/* Grid with rounded corners */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {cultureCards.map((card: any, index: number) => (
              <div
                key={card.id}
                className="group relative bg-zinc-50 h-full flex flex-col overflow-hidden hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-500 rounded-3xl border border-zinc-100"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={pick(cultureImages, cultureFallback, card.title, index)}
                    alt={card.title}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
                <div className="relative p-8 pt-0 flex-1">
                  <div className="w-14 h-14 -mt-7 relative rounded-2xl bg-white border border-zinc-200 flex items-center justify-center mb-6 group-hover:border-red-600 transition-colors duration-300 shadow-md">
                    {card.image?.url ? (
                      <Image
                        src={card.image.url}
                        alt={card.title}
                        width={24}
                        height={24}
                        className="w-6 h-6 grayscale group-hover:grayscale-0 transition-all"
                      />
                    ) : (
                      getIconForCard(index, "culture")
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-zinc-900 mb-3 group-hover:translate-x-1 transition-transform duration-300">
                    {card.title}
                  </h3>
                  <p className="text-zinc-500 text-sm leading-relaxed">
                    {card.description}
                  </p>
                </div>
                {/* Decorative corner */}
                <div className="absolute top-6 right-6 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 3. Job Openings (Clean List Layout) --- */}
      <section className="w-full px-6 md:px-12 py-10 bg-white">
        <div className="max-w-screen-xl mx-auto">
          <div className="relative text-center mb-12 overflow-hidden rounded-3xl px-6 py-20 md:py-28">
            <Image
              src="/careers/internship-bg.jpg"
              alt=""
              fill
              sizes="(min-width: 1280px) 1280px, 100vw"
              className="object-cover scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/60 to-black/80" />
            <div className="relative">
              <span className="text-red-500 font-mono text-xs uppercase tracking-widest mb-4 block">
                Join the Team
              </span>
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
                {internshipIntro.title}
              </h2>
              <p className="text-lg text-zinc-200 max-w-2xl mx-auto">
                {internshipIntro.description}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            {openRoles.map((job) => (
              <motion.article
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-[28px] bg-neutral-950 p-6 text-white md:p-12"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-32 -top-32 h-[380px] w-[380px] rounded-full bg-red-600/15 blur-[120px]"
                />
                <div className="relative">
                  <span className="text-xs font-semibold uppercase tracking-[0.3em] text-red-500">
                    Job opening · {job.team}
                  </span>
                  <div className="mt-3 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                    <div>
                      <h3 className="text-3xl font-bold leading-tight md:text-5xl">
                        {job.title}
                      </h3>
                      <p className="mt-3 flex items-center text-sm text-white/50">
                        <FaBriefcase className="mr-2" />
                        {job.place}
                      </p>
                    </div>
                    <a
                      href={`mailto:${job.email}?subject=${encodeURIComponent(`Application: ${job.title}`)}`}
                      className="inline-flex shrink-0 items-center gap-3 self-start rounded-full bg-white py-1.5 pl-6 pr-1.5 text-sm font-semibold text-black transition-colors duration-300 hover:bg-red-600 hover:text-white md:self-auto"
                    >
                      Apply now
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-white">
                        <FaArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </a>
                  </div>

                  <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-4">
                    {job.facts.map((f) => (
                      <div key={f.label} className="bg-neutral-950 p-4 md:p-5">
                        <dt className="text-[0.65rem] font-semibold uppercase tracking-widest text-white/40">
                          {f.label}
                        </dt>
                        <dd className="mt-1 font-semibold text-white">
                          {f.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <p className="mt-8 max-w-4xl text-lg leading-relaxed text-white/70">
                    {job.summary}
                  </p>

                  <div className="mt-10 grid gap-10 lg:grid-cols-2">
                    <div>
                      <h4 className="mb-5 border-b border-white/10 pb-2 text-xs font-semibold uppercase tracking-widest">
                        What you&apos;ll do
                      </h4>
                      <ul className="space-y-4">
                        {job.responsibilities.map((r) => (
                          <li key={r.title} className="flex items-start">
                            <span className="mr-3 mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" />
                            <span className="text-sm leading-relaxed text-white/60">
                              <strong className="font-semibold text-white">
                                {r.title}:
                              </strong>{" "}
                              {r.text}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="mb-5 border-b border-white/10 pb-2 text-xs font-semibold uppercase tracking-widest">
                        Who we&apos;re looking for
                      </h4>
                      <ul className="space-y-4">
                        {job.requirements.map((t) => (
                          <li
                            key={t}
                            className="flex items-start text-sm leading-relaxed text-white/60"
                          >
                            <FaCheck className="mr-3 mt-1 h-3 w-3 shrink-0 text-red-500" />
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-10 grid gap-4 md:grid-cols-2">
                    {job.growth.map((g) => (
                      <div
                        key={g.title}
                        className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
                      >
                        <h4 className="mb-2 font-semibold text-white">
                          {g.title}
                        </h4>
                        <p className="text-sm leading-relaxed text-white/60">
                          {g.text}
                        </p>
                      </div>
                    ))}
                  </div>

                  <p className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-white/50">
                    <FaEnvelope className="shrink-0" /> {job.applyNote}{" "}
                    <a
                      href={`mailto:${job.email}`}
                      className="break-all text-red-400 hover:underline"
                    >
                      {job.email}
                    </a>
                  </p>
                </div>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-red-600 transition-transform duration-700 group-hover:scale-x-100" />
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* --- 4. Perks & Benefits (Rounded Grid with Icons) --- */}
      <section className="relative w-full px-6 md:px-12 py-10 bg-zinc-50 border-t border-zinc-100">
        <div className="max-w-screen-2xl mx-auto">
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
              {careersBlock?.gain?.title || "Why Join Us?"}
            </h2>
            <p className="text-zinc-500 max-w-2xl">
              Our internship is built to give you real experience and skills
              that kickstart your career in business development and the
              creative industry.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {perkCards.map((card: any, index: number) => (
              <div
                key={card.id}
                className="relative overflow-hidden flex flex-col justify-between p-6 min-h-[260px] rounded-3xl group shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-500"
              >
                <Image
                  src={pick(gainImages, gainFallback, card.title, index)}
                  alt={card.title}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10 transition-colors duration-500 group-hover:from-red-950/90" />
                <div className="relative w-12 h-12 bg-white/95 rounded-xl flex items-center justify-center shadow-md">
                  {getIconForCard(index, "perk")}
                </div>
                <div className="relative">
                  <span className="block h-0.5 w-8 bg-red-600 mb-3 transition-all duration-500 group-hover:w-16" />
                  <h3 className="text-lg font-bold text-white leading-snug">
                    {card.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 5. Application Process (Numbered Grid) --- */}
      <section className="w-full px-6 md:px-12 py-10 bg-zinc-900 text-white">
        <div className="max-w-screen-2xl mx-auto">
          <div className="mb-12 border-b border-white/10 pb-8">
            <h2 className="text-4xl font-bold mb-4">
              {careersBlock?.apply?.title || "How It Works"}
            </h2>
            <p className="text-zinc-400">{careersBlock?.apply?.description}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {processSteps.map((step: any, index: number) => (
              <div
                key={step.id}
                className="relative group bg-white/5 p-8 rounded-3xl border border-white/5 hover:bg-white/10 transition-colors duration-300"
              >
                <div className="text-6xl md:text-8xl font-black text-white/5 absolute top-4 right-4 z-0 group-hover:text-white/10 transition-colors">
                  0{index + 1}
                </div>
                <div className="relative z-10 pt-4">
                  <div className="mb-6">{getIconForCard(index, "process")}</div>
                  <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-red-500 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-zinc-400 leading-relaxed border-l-2 border-white/10 pl-6 group-hover:border-red-600 transition-colors duration-300">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <CTASectionTwo />
      </section>
    </div>
  );
}
