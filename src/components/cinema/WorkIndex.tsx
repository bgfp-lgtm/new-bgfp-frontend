"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Poster } from "./PosterCylinder";

/**
 * The full film list in big type, like closing credits. On larger screens
 * the poster floats beside the cursor; on phones each row shows its poster.
 */
export default function WorkIndex({
  eyebrow,
  title,
  posters,
  onPlay,
}: {
  eyebrow: string;
  title: string;
  posters: Poster[];
  onPlay?: (p: Poster) => void;
}) {
  const [hover, setHover] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 300, damping: 30 });
  const sy = useSpring(y, { stiffness: 300, damping: 30 });

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: pointer only moves a decorative preview
    <section
      className="relative bg-black py-28 text-white md:py-36"
      onMouseMove={(e) => {
        x.set(e.clientX);
        y.set(e.clientY);
      }}
      onMouseLeave={() => setHover(null)}
    >
      <header className="mx-auto mb-16 max-w-4xl px-6 text-center md:mb-20">
        <p className="font-mono text-xs uppercase tracking-[0.4em] text-red-500">
          {eyebrow}
        </p>
        <h2 className="mt-5 text-[clamp(2.5rem,7vw,6.5rem)] font-bold leading-[0.95] tracking-[-0.04em]">
          {title}
        </h2>
      </header>
      <ol className="mx-auto max-w-[1500px] border-t border-white/10 px-6 md:px-12">
        {posters.map((p, i) => (
          <li
            key={p.href}
            className="border-b border-white/10"
            onMouseEnter={() => setHover(i)}
          >
            <div className="group flex items-center gap-4 py-4 md:gap-8 md:py-5">
              <span className="w-8 shrink-0 font-mono text-xs text-white/40">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-md md:hidden">
                <Image
                  src={p.image}
                  alt=""
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </span>
              <Link
                href={p.href}
                className="min-w-0 flex-1 text-[clamp(1.4rem,3.6vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.03em] text-white/80 transition-all duration-500 group-hover:translate-x-2 group-hover:text-white"
              >
                {p.title}
              </Link>
              <span className="hidden font-mono text-[10px] uppercase tracking-[0.3em] text-white/45 md:block">
                {p.kind}
              </span>
              {p.link && onPlay && (
                <button
                  type="button"
                  onClick={() => onPlay(p)}
                  aria-label={`Watch ${p.title}`}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-xs transition-colors hover:border-red-600 hover:bg-red-600"
                >
                  ▶
                </button>
              )}
            </div>
          </li>
        ))}
      </ol>

      {/* Floating poster (pointer devices only) */}
      <motion.div
        aria-hidden="true"
        style={{ x: sx, y: sy }}
        className="pointer-events-none fixed left-0 top-0 z-30 hidden [@media(hover:hover)]:md:block"
      >
        <div
          className={`relative -ml-[150px] -mt-[150px] h-[300px] w-[300px] overflow-hidden rounded-xl shadow-2xl ring-1 ring-white/10 transition-all duration-300 ${
            hover === null ? "scale-75 opacity-0" : "scale-100 opacity-100"
          }`}
        >
          {posters.map((p, i) => (
            <Image
              key={p.href}
              src={p.image}
              alt=""
              fill
              sizes="300px"
              loading="lazy"
              className={`object-cover transition-opacity duration-300 ${
                i === hover ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
