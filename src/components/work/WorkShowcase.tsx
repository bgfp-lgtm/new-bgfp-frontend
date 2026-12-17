"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useMemo, useState } from "react";
import { type WorkCategory, workItems } from "@/data/workShowcase";

const ease = [0.22, 1, 0.36, 1] as const;

type Props = {
  categories: WorkCategory[];
  eyebrow?: string;
  description?: string;
};

export default function WorkShowcase({
  categories,
  eyebrow = "Case Studies",
  description = "A closer look at the products we’ve designed, built and shipped with our clients.",
}: Props) {
  const [active, setActive] = useState<"All" | WorkCategory>("All");

  const items = useMemo(
    () =>
      workItems.filter((item) =>
        active === "All"
          ? categories.includes(item.category)
          : item.category === active,
      ),
    [active, categories],
  );

  // First card full width; the last one too when the rest leave it alone.
  const isWide = (index: number) =>
    index === 0 || (index === items.length - 1 && (items.length - 1) % 2 === 1);

  return (
    <section className="w-full bg-white px-3 py-3 md:px-4 md:py-4">
      <div className="relative overflow-hidden rounded-[28px] bg-neutral-950 px-5 py-16 text-white md:rounded-[36px] md:px-12 md:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 right-0 h-[480px] w-[480px] rounded-full bg-red-600/15 blur-[140px]"
        />

        <div className="relative mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8, ease }}
            >
              <span className="mb-4 block text-xs font-semibold uppercase tracking-[0.3em] text-white/50">
                {eyebrow}
              </span>
              <h2 className="text-5xl font-bold leading-[0.95] tracking-tight md:text-7xl">
                Featured
                <span className="block bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent">
                  Projects
                </span>
              </h2>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8, delay: 0.1, ease }}
              className="max-w-sm text-base leading-relaxed text-white/70 md:text-right"
            >
              {description}
            </motion.p>
          </div>

          {/* Filter chips (only when there is more than one category) */}
          {categories.length > 1 && (
            <div
              role="tablist"
              aria-label="Filter projects"
              className="no-scrollbar -mx-5 mt-12 flex snap-x gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0"
            >
              {(["All", ...categories] as const).map((cat) => {
                const selected = active === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActive(cat)}
                    className={`relative shrink-0 snap-start whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-300 ${
                      selected ? "text-white" : "text-white/60 hover:text-white"
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="work-chip"
                        transition={{ duration: 0.4, ease }}
                        className="absolute inset-0 rounded-full border border-red-500/40 bg-red-600/20"
                      />
                    )}
                    <span className="relative">{cat}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Cards */}
          <motion.div
            layout
            className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8"
          >
            <AnimatePresence mode="popLayout">
              {items.map((item, index) => {
                const wide = isWide(index);
                return (
                  <motion.article
                    layout
                    key={item.slug}
                    initial={{ opacity: 0, y: 60, scale: 0.97 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.8, ease }}
                    className={`group relative overflow-hidden rounded-[20px] ${
                      wide
                        ? "h-[350px] md:col-span-2 md:h-[600px]"
                        : "h-[350px] md:h-[500px]"
                    }`}
                  >
                    <Image
                      src={`/work/${item.slug}.webp`}
                      alt={`${item.name}: ${item.summary}`}
                      fill
                      sizes={
                        wide
                          ? "(min-width: 1200px) 1152px, 100vw"
                          : "(min-width: 768px) 50vw, 100vw"
                      }
                      className={`object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105 ${
                        item.mobile ? "max-md:hidden" : ""
                      }`}
                    />
                    {item.mobile && (
                      <Image
                        src={`/work/${item.slug}-mobile.webp`}
                        alt=""
                        fill
                        sizes="100vw"
                        className="object-cover md:hidden"
                      />
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-30 transition-opacity duration-700 group-hover:opacity-60" />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-red-600 transition-transform duration-700 group-hover:scale-x-100" />

                    <div className="absolute inset-0 flex flex-col justify-between p-7 md:p-10">
                      <div className="flex items-start justify-between gap-4">
                        <span className="rounded-md border border-white/20 bg-black/30 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-widest text-white/80 backdrop-blur-md">
                          {item.category}
                        </span>
                        {item.status && (
                          <span className="text-sm font-medium text-white/60">
                            {item.status}
                          </span>
                        )}
                      </div>
                      <div className="transition-transform duration-700 ease-out group-hover:-translate-y-1">
                        <h3 className="text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
                          {item.name}
                        </h3>
                        <p className="mt-2 text-sm font-medium text-white/60">
                          {item.summary}
                        </p>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>

          <p className="mt-10 text-center text-xs uppercase tracking-[0.25em] text-white/35">
            Delivered with our sister technology studio
          </p>
        </div>
      </div>
    </section>
  );
}
