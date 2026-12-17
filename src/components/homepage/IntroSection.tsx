"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { FiArrowRight } from "react-icons/fi";

/**
 * Tall campaign photo that drifts gently with the pointer. The movement is
 * set with CSS variables in one rAF, so it never re-renders React.
 */
function IntroImage({ alt }: { alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.setProperty("--rx", `${(-y * 4).toFixed(2)}deg`);
      el.style.setProperty("--ry", `${(x * 5).toFixed(2)}deg`);
      el.style.setProperty("--tx", `${(-x * 18).toFixed(1)}px`);
      el.style.setProperty("--ty", `${(-y * 18).toFixed(1)}px`);
    });
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    for (const p of ["--rx", "--ry", "--tx", "--ty"]) el.style.removeProperty(p);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="[perspective:1200px]"
    >
      <div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className="group relative h-[520px] w-full overflow-hidden rounded-[28px] bg-neutral-900 shadow-2xl shadow-black/20 transition-transform duration-500 ease-out will-change-transform [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] md:h-[640px] lg:h-[760px] md:rounded-[36px]"
      >
        <Image
          src="/home/intro-campaign.jpg"
          alt={alt}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out [transform:translate3d(var(--tx,0px),var(--ty,0px),0)_scale(1.1)] group-hover:[transform:translate3d(var(--tx,0px),var(--ty,0px),0)_scale(1.14)]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/10" />
        <div className="pointer-events-none absolute inset-x-6 bottom-6 flex flex-wrap gap-2 md:inset-x-8 md:bottom-8">
          {["Film", "Marketing", "Software"].map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white backdrop-blur-md"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-red-600 transition-transform duration-700 group-hover:scale-x-100" />
      </div>
    </motion.div>
  );
}

// Helper: split text into 2 parts around a highlight word
const highlightText = (text: string | undefined, highlight: string) => {
  if (!text) return { before: "", after: "" };
  const parts = text.split(highlight);
  return {
    before: parts[0],
    after: parts.slice(1).join(highlight),
  };
};

export default function IntroSection({ data }: any) {
  if (!data) return null;

  // Highlight both home markets wherever the CMS title mentions them.
  const mainParts = (data?.title || "").split(/(UK|India)/);
  const titleTwo = highlightText(data?.title2, "Empowering Businesses.");

  return (
    <section className="relative w-full overflow-hidden bg-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-20 h-80 w-80 rounded-full bg-red-600/5 blur-3xl"
      />

      <div className="relative w-full px-6 md:px-20 pt-16">
        <div className="max-w-6xl mx-auto">
          {/* ------------------ HERO TITLE ------------------ */}
          <div className="text-center mb-16">
            {/* Badge */}
            <motion.div
              className="inline-flex items-center gap-2 mb-6 px-4 py-2 border border-red-100 bg-red-50 rounded-full"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.4 }}
            >
              <span className="h-2 w-2 rounded-full bg-red-600 animate-pulse" />
              <span className="text-sm font-medium text-red-600">
                {data?.subtitle || "Full Spectrum Services"}
              </span>
            </motion.div>

            {/* Main Title */}
            <motion.h2
              className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 leading-tight max-w-4xl mx-auto"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {mainParts.map((part: string, i: number) =>
                part === "UK" || part === "India" ? (
                  <span
                    // biome-ignore lint/suspicious/noArrayIndexKey: static split
                    key={i}
                    className="relative inline-block text-red-600"
                  >
                    {part}
                  </span>
                ) : (
                  part
                ),
              )}
            </motion.h2>
          </div>

          {/* ------------------------------------------------- */}
          {/* ------------------ CONTENT GRID ------------------ */}
          {/* ------------------------------------------------- */}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center pb-16 md:pb-24">
            {/* ========== LEFT SIDE CONTENT (Text & Button) ========== */}
            <div className="space-y-10">
              <div className="space-y-6">
                {/* Second Title */}
                <motion.h3
                  className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight"
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                >
                  {titleTwo.before}
                  <span className="text-red-600">Empowering Businesses.</span>
                  {titleTwo.after}
                </motion.h3>

                <motion.p
                  className="text-gray-600 text-lg leading-relaxed"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.15 }}
                >
                  {data?.subtitle2}
                </motion.p>
              </div>

              {/* Two bullet points */}
              <div className="space-y-4 border-l-2 border-red-600 pl-6">
                {[1, 2].map((num, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: 0.2 + i * 0.1 }}
                  >
                    <p className="text-gray-700 leading-relaxed text-base">
                      <span className="font-semibold text-gray-900">
                        {data[`ques${num}`]}
                      </span>{" "}
                      {data[`ans${num}`]}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* CTA Button (UPDATED STYLE) */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <Link
                  href={data?.link?.path || "#"}
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 group
                  
                  /* Inactive: Red Border, Red Text, Transparent BG */
                  bg-transparent border border-red-600 text-red-600
                  
                  /* Active/Hover: Filled Red, White Text, Shadow & Lift */
                  hover:bg-red-600 hover:text-white hover:shadow-lg hover:-translate-y-1"
                >
                  {data?.link?.name || "View Our Projects"}
                  <FiArrowRight className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </motion.div>
            </div>

            {/* ========== RIGHT SIDE: large interactive image ========== */}
            <IntroImage alt={data?.title || "Birthgiver Film Productions"} />
          </div>
        </div>
      </div>
    </section>
  );
}
