"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import LazyVideo from "./LazyVideo";

export type FilmType = {
  title: string;
  summary: string;
  href: string;
  image: string;
  video?: string;
};

/**
 * Every kind of film we make, as one huge list. On larger screens a framed
 * preview beside the list plays the hovered type; on phones each row carries
 * its own picture.
 */
export default function FilmTypeIndex({
  eyebrow,
  title,
  items,
}: {
  eyebrow: string;
  title: string;
  items: FilmType[];
}) {
  const [active, setActive] = useState(0);
  const current = items[active];

  return (
    <section className="relative bg-black py-28 text-white md:py-36">
      <header className="mx-auto mb-16 max-w-4xl px-6 text-center md:mb-24">
        <p className="font-mono text-xs uppercase tracking-[0.4em] text-red-500">
          {eyebrow}
        </p>
        <h2 className="mt-5 text-[clamp(2.5rem,7vw,6.5rem)] font-bold leading-[0.95] tracking-[-0.04em]">
          {title}
        </h2>
      </header>

      <div className="mx-auto grid max-w-[1500px] gap-12 px-6 md:px-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
        <ol className="border-t border-white/10">
          {items.map((it, i) => (
            <li key={it.href} className="border-b border-white/10">
              <Link
                href={it.href}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="group flex items-center gap-5 py-5 md:py-6"
              >
                <span className="w-8 shrink-0 font-mono text-xs text-white/40">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="relative h-14 w-20 shrink-0 overflow-hidden rounded-md lg:hidden">
                  <Image
                    src={it.image}
                    alt=""
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </span>
                <span
                  className={`min-w-0 flex-1 text-[clamp(1.5rem,4.2vw,3.6rem)] font-bold leading-none tracking-[-0.03em] transition-all duration-500 ${
                    i === active
                      ? "lg:translate-x-3 lg:text-white"
                      : "lg:text-white/35"
                  } group-hover:text-white`}
                >
                  {it.title}
                </span>
                <span className="hidden text-xl text-red-500 opacity-0 transition-all md:inline duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ol>

        {/* Sticky preview */}
        <div className="hidden lg:block">
          <div className="sticky top-28">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-neutral-900 ring-1 ring-white/10">
              {items.map((it, i) => (
                <div
                  key={it.href}
                  className={`absolute inset-0 transition-opacity duration-700 ${
                    i === active ? "opacity-100" : "opacity-0"
                  }`}
                >
                  {it.video && i === active ? (
                    <LazyVideo src={it.video} poster={it.image} />
                  ) : (
                    <Image
                      src={it.image}
                      alt=""
                      fill
                      sizes="40vw"
                      className="object-cover"
                    />
                  )}
                </div>
              ))}
              <div className="absolute inset-0 bg-linear-to-t from-black/85 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-red-500">
                  {String(active + 1).padStart(2, "0")} /{" "}
                  {String(items.length).padStart(2, "0")}
                </p>
                <p className="mt-3 text-2xl font-semibold">{current.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  {current.summary}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
