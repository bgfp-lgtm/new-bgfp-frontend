"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { lazyPoster } from "@/lib/lazyPoster";

// Short silent loops cut from our own productions.
const scenes = [
  { n: 1, label: "Automotive film" },
  { n: 2, label: "Music video" },
  { n: 3, label: "Automotive social film" },
  { n: 4, label: "Commercial" },
  { n: 5, label: "Ferrari × BGFP" },
  { n: 6, label: "3D animation" },
  { n: 7, label: "Brand commercial" },
  { n: 8, label: "Hollywood Manor" },
];

function Scene({ n, label }: { n: number; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const stopPoster = lazyPoster(
      el,
      `/home/scenes/scene-${n}.webp`,
      el.closest("section") ?? el,
    );
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return stopPoster;
    // Load and play only while the card is on screen.
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!el.src) el.src = `/home/scenes/scene-${n}.mp4`;
          el.play().catch(() => {});
        } else el.pause();
      },
      { rootMargin: "100px" },
    );
    io.observe(el);
    return () => {
      stopPoster();
      io.disconnect();
    };
  }, [n]);

  return (
    <figure className="relative aspect-[4/5] w-[68vw] shrink-0 snap-center overflow-hidden rounded-2xl bg-neutral-900 sm:w-[44vw] md:w-[300px] lg:w-[340px]">
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent" />
      <figcaption className="absolute inset-x-0 bottom-0 p-4 text-center text-xs font-semibold uppercase tracking-[0.2em] text-white/90">
        {label}
      </figcaption>
    </figure>
  );
}

/** A row of moving scenes from our films; drifts sideways as you scroll. */
export default function ScenesStrip() {
  const section = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["6%", "-38%"]);

  return (
    <section
      ref={section}
      aria-label="Scenes from our films"
      className="overflow-hidden bg-black py-20 md:py-28"
    >
      <div className="mx-auto mb-12 max-w-3xl px-6 text-center">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-red-500">
          On set and on screen
        </p>
        <h2 className="font-display mt-4 text-4xl font-bold tracking-tight text-white md:text-6xl">
          Scenes from our films
        </h2>
      </div>
      {/* Phones: swipe. Larger screens: the row drifts with the page. */}
      <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 [scrollbar-width:none] md:hidden">
        {scenes.map((s) => (
          <Scene key={s.n} {...s} />
        ))}
      </div>
      <motion.div style={{ x }} className="hidden gap-6 md:flex">
        {scenes.map((s) => (
          <Scene key={s.n} {...s} />
        ))}
      </motion.div>
    </section>
  );
}
