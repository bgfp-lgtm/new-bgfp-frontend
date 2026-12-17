"use client";

import { useMotionValueEvent, useScroll } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import ScrambleText from "./ScrambleText";

const TILT = (6 * Math.PI) / 180;

export type Poster = {
  title: string;
  kind: string;
  href: string;
  image: string;
  link?: string | null;
};

/**
 * Every film poster on a slowly turning 3D ring, pinned to the screen while
 * you scroll through it. Pure CSS 3D on the GPU: nothing extra to download.
 */
export default function PosterCylinder({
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
  const section = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLAnchorElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [size, setSize] = useState({ w: 300, r: 1100, p: 1700 });
  const n = posters.length;
  const step = 360 / n;

  useEffect(() => {
    const fit = () => {
      const w = Math.round(
        Math.min(
          window.innerWidth < 768 ? 180 : 320,
          window.innerHeight * (window.innerWidth < 768 ? 0.3 : 0.36),
        ),
      );
      const r = Math.round((w / (2 * Math.tan(Math.PI / n))) * 1.06);
      setSize({ w, r, p: window.innerWidth < 768 ? 900 : 1700 });
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [n]);

  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });

  const render = (v: number) => {
    // Each film dwells front and centre for a moment before the ring turns on.
    const t = v * (n - 1);
    const k = Math.floor(t);
    const f = Math.min(1, Math.max(0, (t - k - 0.3) / 0.4));
    const rot = -step * (k + f * f * (3 - 2 * f));
    if (ring.current)
      // The tilt swings the front card down by r·sin(6°); lift it back so it
      // never drifts into the caption.
      ring.current.style.transform = `translateY(${(-size.r * Math.sin(TILT)).toFixed(1)}px) translateZ(${-size.r}px) rotateX(-6deg) rotateY(${rot}deg)`;
    cards.current.forEach((el, i) => {
      if (!el) return;
      const a = ((((i * step + rot) % 360) + 540) % 360) - 180;
      const c = Math.cos((a * Math.PI) / 180);
      el.style.opacity = String(Math.max(0.08, c * c * (c > 0 ? 1 : 0.25)));
    });
    const idx = Math.round(-rot / step) % n;
    setActive((idx + n) % n);
  };
  useMotionValueEvent(scrollYProgress, "change", render);
  // biome-ignore lint/correctness/useExhaustiveDependencies: re-render on resize
  useEffect(() => render(scrollYProgress.get()), [size]);

  const current = posters[active];

  return (
    <div
      ref={section}
      className="relative bg-black text-white"
      style={{ height: `${Math.max(300, n * 22)}vh` }}
    >
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.14),transparent_60%)]" />
        <div className="relative z-10 mb-6 text-center md:mb-10">
          <p className="font-mono text-xs uppercase tracking-[0.4em] text-red-500">
            {eyebrow}
          </p>
          <h2 className="mt-3 text-[clamp(1.8rem,4.5vw,3.75rem)] font-bold tracking-[-0.03em]">
            {title}
          </h2>
        </div>

        <div
          className="relative w-full"
          style={{
            perspective: `${size.p}px`,
            height: size.w * 1.05,
          }}
        >
          <div
            ref={ring}
            className="absolute left-1/2 top-0 will-change-transform"
            style={{
              transformStyle: "preserve-3d",
              width: size.w,
              height: size.w,
              marginLeft: -size.w / 2,
            }}
          >
            {posters.map((p, i) => (
              <Link
                key={p.href}
                href={p.href}
                ref={(el) => {
                  cards.current[i] = el;
                }}
                aria-label={`${p.title}, ${p.kind}`}
                className="absolute inset-0 overflow-hidden rounded-xl bg-neutral-900 shadow-[0_30px_80px_rgba(0,0,0,0.6)] ring-1 ring-white/10"
                style={{
                  transform: `rotateY(${i * step}deg) translateZ(${size.r}px)`,
                  backfaceVisibility: "hidden",
                }}
              >
                <Image
                  src={p.image}
                  alt=""
                  fill
                  sizes={`${size.w}px`}
                  className="object-cover"
                />
              </Link>
            ))}
          </div>
        </div>

        <div className="relative z-10 mt-8 min-h-[7.5rem] px-6 text-center md:mt-12">
          <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-white/50">
            {String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}{" "}
            · {current.kind}
          </p>
          <p className="mt-3 text-2xl font-bold tracking-[-0.02em] md:text-4xl">
            <ScrambleText
              key={current.href}
              text={current.title}
              duration={500}
            />
          </p>
          <div className="mt-5 flex justify-center gap-3">
            {current.link && onPlay && (
              <button
                type="button"
                onClick={() => onPlay(current)}
                className="rounded-full bg-red-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-700"
              >
                ▶ Watch film
              </button>
            )}
            <Link
              href={current.href}
              className="rounded-full border border-white/25 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:border-white"
            >
              Project details
            </Link>
          </div>
        </div>
        <p className="absolute bottom-6 font-mono text-[10px] uppercase tracking-[0.35em] text-white/35">
          Scroll to turn the reel
        </p>
      </div>
    </div>
  );
}
