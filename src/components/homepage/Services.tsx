"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type React from "react";
import { useEffect, useRef } from "react";
import {
  BsArrowUpRight,
  BsCameraReels,
  BsCode,
  BsCodeSlash,
  BsMegaphone,
} from "react-icons/bs";
import { lazyPoster } from "@/lib/lazyPoster";
import {
  serviceHighlights,
  servicePath,
  serviceTitle,
} from "@/data/servicePaths";

// Background clips cut from Birthgiver's own edits ("BGFP Edits"):
// film  = behind the scenes on the BGFP London studio shoot,
// marketing = the "Colours of Winter" London social reel,
// software  = website-builder product explainer footage.
// Each is a short, silent, 640x800 loop of about 1 MB.
const mediaByPath: { [path: string]: { video: string; poster: string } } = {
  "/film-production": {
    video: "/services/film-production.mp4",
    poster: "/services/film-production.webp",
  },
  "/marketing-strategy": {
    video: "/services/marketing-strategy.mp4",
    poster: "/services/marketing-strategy.webp",
  },
  "/software-development": {
    video: "/services/software-development.mp4",
    poster: "/services/software-development.webp",
  },
};

// In Strapi the Marketing and Software descriptions are swapped (each card
// describes the other service). These are Strapi's own words, put back on
// the right cards.
const descriptionByPath: { [path: string]: string } = {
  "/marketing-strategy":
    "Grow your business with data-driven marketing and branding solutions. From brand identity and digital campaigns to content marketing, we help businesses replicate the success of leading brands.",
  "/software-development":
    "Build a powerful digital presence with custom websites, apps, software and AI solutions tailored to your business needs, from AI assistants to automated workflows. Our focus on UX, scalability and performance helps your brand stand out online.",
};

const iconByPath: { [path: string]: React.ReactNode } = {
  "/film-production": <BsCameraReels className="w-5 h-5" />,
  "/marketing-strategy": <BsMegaphone className="w-5 h-5" />,
  "/software-development": <BsCodeSlash className="w-5 h-5" />,
};

function ServiceVideo({ video, poster }: { video: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const stopPoster = lazyPoster(el, poster);
    // Keep a still poster for people who ask for less motion.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return stopPoster;

    // Only load and play the clip while the card is on screen.
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => {
      stopPoster();
      io.disconnect();
    };
  }, [poster]);

  return (
    <video
      ref={ref}
      className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
      src={video}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}

export default function Services({ data }: any) {
  if (!data?.cards) return null;

  return (
    <section className="relative w-full overflow-hidden bg-neutral-950 py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(220,38,38,0.12),transparent_60%)]" />

      <div className="relative max-w-8xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="mx-auto mb-14 max-w-3xl text-center md:mb-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            className="text-sm font-bold uppercase tracking-[0.3em] text-red-500"
          >
            What We Do
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl font-bold tracking-tight text-white md:text-6xl"
          >
            {data.title || "Our Services"}
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mx-auto mt-6 h-1 w-24 origin-center rounded-full bg-red-600"
          />
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {data.cards.map((card: any, index: number) => {
            const rawPath: string = card.link?.path || "#";
            // Services moved under /services (old URLs redirect).
            const path = rawPath === "#" ? rawPath : servicePath(rawPath);
            const media = mediaByPath[rawPath];
            const description = descriptionByPath[rawPath] || card.description;
            const icon = iconByPath[rawPath] || <BsCode className="w-5 h-5" />;
            const number = String(index + 1).padStart(2, "0");
            const title = serviceTitle(rawPath, card.title);
            const highlights = serviceHighlights[rawPath] ?? [];

            return (
              <motion.article
                key={card.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.12, duration: 0.6 }}
                className="group relative h-[520px] w-full overflow-hidden rounded-3xl bg-neutral-900 ring-1 ring-white/10 transition-shadow duration-500 hover:shadow-2xl hover:shadow-red-900/30 md:h-[560px]"
              >
                {/* Background: the service's own clip, or the Strapi image */}
                {media ? (
                  <ServiceVideo video={media.video} poster={media.poster} />
                ) : card.image?.url ? (
                  // biome-ignore lint/performance/noImgElement: Strapi fallback only
                  <img
                    src={card.image.url}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                ) : null}

                {/* Shading so the text always reads */}
                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black via-black/65 to-black/15" />
                <div className="pointer-events-none absolute inset-0 bg-black/10 transition-colors duration-500 group-hover:bg-black/25" />

                {/* Top row: number and icon */}
                <div className="absolute inset-x-0 top-0 z-10 flex items-start justify-between p-6 md:p-8">
                  <span className="font-mono text-sm tracking-widest text-white/80">
                    {number}
                    <span className="mx-2 inline-block h-px w-8 bg-white/50 align-middle" />
                  </span>
                  <span className="rounded-2xl border border-white/20 bg-white/10 p-3 text-white backdrop-blur-md transition-colors duration-300 group-hover:border-red-600 group-hover:bg-red-600">
                    {icon}
                  </span>
                </div>

                {/* Text */}
                <div className="absolute inset-x-0 bottom-0 z-10 p-6 md:p-8">
                  <h3 className="font-display text-2xl font-bold leading-tight text-white md:text-3xl">
                    {title}
                  </h3>
                  {highlights.length > 0 && (
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {highlights.map((h) => (
                        <li
                          key={h}
                          className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white/85 backdrop-blur-sm"
                        >
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}
                  <p className="mt-3 text-sm leading-relaxed text-gray-200/90 md:text-[15px]">
                    {description}
                  </p>
                  <Link
                    href={path}
                    className="mt-6 inline-flex items-center gap-2 rounded-lg bg-red-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-colors duration-300 hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {card.link?.name || "Learn More"}
                    <span className="sr-only"> about {title}</span>
                    <BsArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
