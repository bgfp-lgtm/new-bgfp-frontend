"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";
import LazyVideo from "./LazyVideo";

export type Stage = {
  title: string;
  text: string;
  href: string;
  cta: string;
  video: string;
  poster: string;
};

function Panel({ s, i }: { s: Stage; i: number }) {
  return (
    <article className="relative h-full w-full shrink-0 overflow-hidden bg-black">
      <LazyVideo src={s.video} poster={s.poster} className="absolute inset-0" />
      <div className="absolute inset-0 bg-linear-to-r from-black/85 via-black/40 to-black/10" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-black to-transparent" />
      <div className="relative z-10 flex h-full flex-col justify-end px-6 pb-24 md:px-16 md:pb-28">
        <span className="cinema-outline font-display text-[clamp(6rem,20vw,18rem)] font-bold leading-none">
          {String(i + 1).padStart(2, "0")}
        </span>
        <h3 className="mt-2 text-[clamp(2.25rem,5.5vw,5rem)] font-bold leading-[0.95] tracking-[-0.03em] text-white">
          {s.title}
        </h3>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
          {s.text}
        </p>
        <Link
          href={s.href}
          className="group mt-8 inline-flex w-fit items-center gap-3 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors duration-300 hover:border-red-600 hover:bg-red-600"
        >
          {s.cta}
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </Link>
      </div>
    </article>
  );
}

/**
 * "From idea to screen": the stages of a production as full-screen panels.
 * On larger screens the section pins and the panels travel sideways as you
 * scroll; on phones they simply stack.
 */
export default function StageSequence({
  eyebrow,
  title,
  stages,
}: {
  eyebrow: string;
  title: string;
  stages: Stage[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const n = stages.length;
  const x = useTransform(
    scrollYProgress,
    [0.08, 0.92],
    ["0vw", `-${(n - 1) * 100}vw`],
  );
  const bar = useTransform(scrollYProgress, [0.08, 0.92], [0, 1]);

  return (
    <section aria-label={title} className="bg-black text-white">
      <header className="mx-auto max-w-4xl px-6 pb-14 pt-28 text-center md:pt-36">
        <p className="font-mono text-xs uppercase tracking-[0.4em] text-red-500">
          {eyebrow}
        </p>
        <h2 className="mt-5 text-[clamp(2.5rem,7vw,6.5rem)] font-bold leading-[0.95] tracking-[-0.04em]">
          {title}
        </h2>
      </header>

      {/* Desktop: pinned horizontal travel */}
      <div
        ref={ref}
        className="relative hidden md:block"
        style={{ height: `${n * 100}vh` }}
      >
        <div className="sticky top-0 h-screen overflow-hidden">
          <motion.div
            style={{ x }}
            className="flex h-full will-change-transform"
          >
            {stages.map((s, i) => (
              <div key={s.title} className="h-full w-screen shrink-0">
                <Panel s={s} i={i} />
              </div>
            ))}
          </motion.div>
          <div className="pointer-events-none absolute inset-x-16 bottom-10 z-20">
            <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-white/60">
              {stages.map((s, i) => (
                <span key={s.title}>
                  {String(i + 1).padStart(2, "0")} {s.title}
                </span>
              ))}
            </div>
            <div className="mt-3 h-px w-full bg-white/15">
              <motion.div
                style={{ scaleX: bar }}
                className="h-px origin-left bg-red-600"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Phones: stacked full-height panels */}
      <div className="md:hidden">
        {stages.map((s, i) => (
          <div key={s.title} className="h-[88svh]">
            <Panel s={s} i={i} />
          </div>
        ))}
      </div>
    </section>
  );
}
