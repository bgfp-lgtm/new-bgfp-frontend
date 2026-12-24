"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { type ReactNode, useEffect, useRef, useState } from "react";
import HeroPreview from "@/components/HeroPreview";
import ScrambleText from "./ScrambleText";

type Props = {
  eyebrow: string;
  title: string;
  text: string;
  video: string;
  poster: string;
  /** Vertical cut for phones (optional). */
  mobileVideo?: string;
  mobilePoster?: string;
  /** Tiny inline copies of the posters, shown until they load. */
  preview?: { desktop: string; mobile?: string };
  crumbs?: { name: string; href?: string }[];
  meta?: string[];
  children?: ReactNode;
};

/**
 * Full-screen title sequence: letterbox bars open over a looping reel, the
 * headline decodes, and the frame slowly pushes in as you scroll away.
 */
export default function CinemaHero({
  eyebrow,
  title,
  text,
  video,
  poster,
  mobileVideo,
  mobilePoster,
  preview,
  crumbs,
  meta = [],
  children,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const dim = useTransform(scrollYProgress, [0, 1], [0, 0.75]);
  const lift = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    const nav = navigator as Navigator & {
      connection?: { saveData?: boolean };
    };
    if (
      nav.connection?.saveData ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const pick = () =>
      setSrc(
        mobileVideo && window.matchMedia("(max-aspect-ratio: 1/1)").matches
          ? mobileVideo
          : video,
      );
    if (document.readyState === "complete") {
      const id = setTimeout(pick, 100);
      return () => clearTimeout(id);
    }
    window.addEventListener("load", pick, { once: true });
    return () => window.removeEventListener("load", pick);
  }, [video, mobileVideo]);

  return (
    <section
      ref={ref}
      className="relative h-[calc(100svh-84px)] min-h-[560px] w-full overflow-hidden bg-black text-white"
    >
      <motion.div
        style={{ scale }}
        className="absolute inset-0 will-change-transform"
      >
        {preview && <HeroPreview {...preview} />}
        <picture>
          {mobilePoster && (
            <source media="(max-aspect-ratio: 1/1)" srcSet={mobilePoster} />
          )}
          <img
            src={poster}
            alt=""
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </picture>
        {src && (
          <video
            key={src}
            src={src}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            tabIndex={-1}
            className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-1000"
            onPlaying={(e) => e.currentTarget.classList.remove("opacity-0")}
          />
        )}
      </motion.div>
      <motion.div
        style={{ opacity: dim }}
        className="pointer-events-none absolute inset-0 bg-black"
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.75))]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black to-transparent" />
      <div className="cinema-grain pointer-events-none absolute -inset-[10%]" />

      {/* Letterbox bars open like a projector starting up */}
      <div className="cinema-bar cinema-bar-top" />
      <div className="cinema-bar cinema-bar-bottom" />

      {/* Viewfinder details */}
      <div className="pointer-events-none absolute inset-x-5 top-[calc(var(--bar)+5.5rem)] hidden justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-white/55 md:inset-x-10 md:flex">
        <span className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-600" />
          Rec
        </span>
        <span>BGFP · UK / IN</span>
      </div>

      <motion.div
        style={{ y: lift }}
        className="relative z-10 mx-auto flex h-full max-w-6xl flex-col items-center justify-center px-6 text-center"
      >
        {crumbs && (
          <nav
            aria-label="Breadcrumb"
            className="mb-6 font-mono text-[10px] uppercase tracking-[0.3em] text-white/55"
          >
            {crumbs.map((c, i) => (
              <span key={c.name}>
                {i > 0 && <span className="mx-2 text-white/30">/</span>}
                {c.href ? (
                  <Link href={c.href} className="hover:text-white">
                    {c.name}
                  </Link>
                ) : (
                  <span className="text-white/80">{c.name}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        <p className="font-mono text-xs uppercase tracking-[0.4em] text-red-500">
          <ScrambleText text={eyebrow} duration={700} />
        </p>
        <h1 className="mt-5 text-[clamp(2.75rem,9vw,8.5rem)] font-bold leading-[0.92] tracking-[-0.04em]">
          <ScrambleText text={title} duration={1300} delay={150} />
        </h1>
        <p className="cinema-fade mt-7 max-w-2xl text-base leading-relaxed text-white/80 md:text-xl">
          {text}
        </p>
        {children && (
          <div className="cinema-fade mt-9 flex flex-wrap items-center justify-center gap-3">
            {children}
          </div>
        )}
        {meta.length > 0 && (
          <ul className="cinema-fade mt-12 flex flex-wrap justify-center gap-x-8 gap-y-2 font-mono text-[10px] uppercase tracking-[0.3em] text-white/50">
            {meta.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        )}
      </motion.div>

      <div className="pointer-events-none absolute bottom-[calc(var(--bar)+1.25rem)] left-1/2 z-10 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.35em] text-white/50">
        Scroll
      </div>
    </section>
  );
}
