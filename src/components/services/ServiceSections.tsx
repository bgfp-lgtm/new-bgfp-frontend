import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaPlay } from "react-icons/fa";
import HeroVideo from "@/components/HeroVideo";
import {
  type Capability,
  type ProcessStep,
  type SubService,
  subHref,
} from "@/data/services";
import {
  type Project,
  projectDisplayTitle,
  projectImage,
  projectKind,
  projectSlug,
} from "@/lib/projects";
import { LineReveal, MaskReveal, Reveal } from "./Reveal";

/** Splits a headline into two balanced lines for the line reveal. */
export function splitLines(text: string): string[] {
  const words = text.split(" ");
  if (words.length < 4) return [text];
  let best = 1;
  let bestDiff = Number.POSITIVE_INFINITY;
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(" ").length;
    const b = words.slice(i).join(" ").length;
    if (Math.abs(a - b) < bestDiff) {
      bestDiff = Math.abs(a - b);
      best = i;
    }
  }
  return [words.slice(0, best).join(" "), words.slice(best).join(" ")];
}

/* ---------------- Breadcrumbs ---------------- */

export function Breadcrumbs({
  items,
}: {
  items: { name: string; href?: string }[];
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium uppercase tracking-[0.2em] text-white/60">
        {items.map((item, i) => (
          <li key={item.name} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {item.href ? (
              <Link
                href={item.href}
                className="transition-colors hover:text-white"
              >
                {item.name}
              </Link>
            ) : (
              <span aria-current="page" className="text-white">
                {item.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/* ---------------- Hero ---------------- */

export function ServiceHero({
  eyebrow,
  heading,
  text,
  image,
  video,
  crumbs,
  floating,
}: {
  eyebrow: string;
  heading: string;
  text: string;
  image: string;
  video?: string;
  crumbs: { name: string; href?: string }[];
  floating?: { label: string; items: string[] };
}) {
  return (
    <section className="relative min-h-[92vh] w-full overflow-hidden bg-neutral-950 text-white">
      {video ? (
        <HeroVideo src={video} poster={image} className="opacity-60" />
      ) : (
        <Image
          src={image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="animate-[heroZoom_18s_ease-out_forwards] object-cover opacity-60"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-neutral-950/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/80 via-transparent to-transparent" />

      <div className="relative mx-auto flex min-h-[92vh] max-w-7xl flex-col justify-end px-6 pb-16 pt-36 md:px-12 md:pb-24">
        <Breadcrumbs items={crumbs} />
        <span className="mb-5 block text-xs font-semibold uppercase tracking-[0.3em] text-red-500">
          {eyebrow}
        </span>
        <LineReveal
          lines={splitLines(heading)}
          className="max-w-6xl text-[2.6rem] font-bold leading-[1] tracking-tight sm:text-5xl md:text-6xl xl:text-7xl"
        />
        <div className="mt-8 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <Reveal delay={0.3} className="max-w-xl">
            <p className="text-lg leading-relaxed text-white/75 md:text-xl">
              {text}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-white py-1.5 pl-6 pr-1.5 text-sm font-semibold text-black transition-colors duration-300 hover:bg-red-600 hover:text-white"
              >
                Start a project
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-white transition-transform duration-300 group-hover:translate-x-0.5">
                  <FaArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
              <Link
                href="#work"
                className="inline-flex items-center rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-colors duration-300 hover:border-white hover:bg-white/10"
              >
                Explore our work
              </Link>
            </div>
          </Reveal>
          {floating && floating.items.length > 0 && (
            <Reveal
              delay={0.45}
              className="relative z-10 w-full max-w-sm lg:-mb-40"
            >
              <div className="rounded-[24px] border border-white/15 bg-white/10 p-6 shadow-2xl shadow-black/40 backdrop-blur-xl">
                <span className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-white/60">
                  {floating.label}
                </span>
                <ul className="mt-4 space-y-2.5">
                  {floating.items.slice(0, 5).map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-white/90"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Intro ---------------- */

export function Intro({
  title,
  paragraphs,
}: {
  title: string;
  paragraphs: string[];
}) {
  return (
    <section className="bg-white px-6 py-20 md:px-12 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <Reveal>
          <span className="mb-4 block text-xs font-semibold uppercase tracking-[0.3em] text-red-600">
            Overview
          </span>
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-zinc-900 md:text-5xl">
            {title}
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="space-y-6">
          {paragraphs.map((p) => (
            <p
              key={p.slice(0, 24)}
              className="text-lg leading-relaxed text-zinc-600 md:text-xl"
            >
              {p}
            </p>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Sub-service cards (category page) ---------------- */

export function SubServiceGrid({
  categorySlug,
  subs,
  eyebrow = "What we make",
  title = "Choose your film",
}: {
  categorySlug: string;
  subs: SubService[];
  eyebrow?: string;
  title?: string;
}) {
  return (
    <section className="bg-white px-3 pb-3 md:px-4 md:pb-4">
      <div className="rounded-[28px] bg-neutral-950 px-5 py-16 text-white md:rounded-[36px] md:px-12 md:py-24">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-12 flex flex-col justify-between gap-6 border-b border-white/10 pb-10 md:flex-row md:items-end">
            <div>
              <span className="mb-4 block text-xs font-semibold uppercase tracking-[0.3em] text-red-500">
                {eyebrow}
              </span>
              <h2 className="text-4xl font-bold tracking-tight md:text-6xl">
                {title}
              </h2>
            </div>
            <p className="max-w-md text-white/60">
              Each one has its own page with our process, deliverables, related
              work and answers to common questions.
            </p>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {subs.map((sub, i) => (
              <Reveal
                key={sub.slug}
                delay={(i % 3) * 0.08}
                className={i === 0 ? "sm:col-span-2" : ""}
              >
                <Link
                  href={subHref(categorySlug, sub.slug)}
                  className="group relative block h-[340px] overflow-hidden rounded-[20px] bg-neutral-900 md:h-[420px]"
                >
                  <Image
                    src={sub.image}
                    alt=""
                    fill
                    sizes={
                      i === 0
                        ? "(min-width: 1024px) 66vw, (min-width: 640px) 100vw, 100vw"
                        : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    }
                    className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                  <span className="absolute left-5 top-5 rounded-md border border-white/20 bg-black/30 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-widest text-white/80 backdrop-blur-md">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="absolute inset-x-6 bottom-6">
                    <h3 className="text-2xl font-bold transition-transform duration-500 group-hover:-translate-y-1 md:text-3xl">
                      {sub.short}
                    </h3>
                    <p className="mt-2 max-w-md text-sm text-white/70">
                      {sub.summary}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white/80 transition-colors group-hover:text-white">
                      Explore
                      <FaArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-red-600 transition-transform duration-700 group-hover:scale-x-100" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Capabilities ---------------- */

export function Capabilities({
  items,
  deliverables,
}: {
  items: Capability[];
  deliverables?: string[];
}) {
  return (
    <section className="bg-white px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-12">
          <span className="mb-4 block text-xs font-semibold uppercase tracking-[0.3em] text-red-600">
            Capabilities
          </span>
          <h2 className="text-4xl font-bold tracking-tight text-zinc-900 md:text-6xl">
            What we bring
          </h2>
        </Reveal>
        <div className="grid gap-px overflow-hidden rounded-[24px] border border-zinc-200 bg-zinc-200 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((c, i) => (
            <div
              key={c.title}
              className="group relative bg-white p-8 transition-colors duration-500 hover:bg-zinc-50"
            >
              <span className="font-mono text-xs text-red-600">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-xl font-bold text-zinc-900">
                {c.title}
              </h3>
              <p className="mt-3 leading-relaxed text-zinc-600">{c.text}</p>
              <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-red-600 transition-all duration-500 group-hover:w-full" />
            </div>
          ))}
        </div>
        {deliverables && deliverables.length > 0 && (
          <Reveal className="mt-10 rounded-[24px] bg-zinc-50 p-8 md:p-10">
            <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-900">
              What you get
            </h3>
            <ul className="mt-6 flex flex-wrap gap-3">
              {deliverables.map((d) => (
                <li
                  key={d}
                  className="rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm text-zinc-700"
                >
                  {d}
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/* ---------------- Related work ---------------- */

export function RelatedWork({
  projects,
  title = "Related work",
}: {
  projects: Project[];
  title?: string;
}) {
  return (
    <section
      id="work"
      className="scroll-mt-24 bg-white px-3 py-3 md:px-4 md:py-4"
    >
      <div className="rounded-[28px] bg-neutral-950 px-5 py-16 text-white md:rounded-[36px] md:px-12 md:py-24">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="mb-4 block text-xs font-semibold uppercase tracking-[0.3em] text-red-500">
                Featured projects
              </span>
              <h2 className="text-4xl font-bold tracking-tight md:text-6xl">
                {title}
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 self-start text-sm font-semibold text-white/70 transition-colors hover:text-white md:self-auto"
            >
              See all our work <FaArrowRight className="h-3 w-3" />
            </Link>
          </Reveal>
          {projects.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {projects.map((p, i) => {
                const src = projectImage(p);
                const wide = projects.length % 2 === 1 && i === 0;
                return (
                  <MaskReveal
                    key={p.id}
                    className={wide ? "md:col-span-2" : ""}
                  >
                    <Link
                      href={`/projects/${projectSlug(p)}`}
                      className={`group relative block overflow-hidden rounded-[20px] bg-neutral-900 ${wide ? "aspect-video md:aspect-[21/9]" : "aspect-video"}`}
                    >
                      {src && (
                        <Image
                          src={src}
                          alt={projectDisplayTitle(p)}
                          fill
                          sizes={
                            wide
                              ? "(min-width: 1280px) 1280px, 100vw"
                              : "(min-width: 768px) 50vw, 100vw"
                          }
                          className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                      <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 scale-75 items-center justify-center rounded-full bg-white/90 text-black opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
                        <FaPlay className="ml-1 h-4 w-4" />
                      </span>
                      <div className="absolute inset-x-6 bottom-6">
                        <span className="rounded-full border border-white/20 bg-black/30 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-widest text-white/80 backdrop-blur-md">
                          {projectKind(p)}
                        </span>
                        <h3 className="mt-3 text-xl font-bold md:text-2xl">
                          {projectDisplayTitle(p)}
                        </h3>
                      </div>
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-red-600 transition-transform duration-700 group-hover:scale-x-100" />
                    </Link>
                  </MaskReveal>
                );
              })}
            </div>
          ) : (
            <div className="rounded-[20px] border border-white/10 bg-white/[0.03] p-10 text-center">
              <p className="text-lg text-white/70">
                Our portfolio in this area is coming soon. In the meantime, see
                the full range of work we&apos;ve made.
              </p>
              <Link
                href="/projects"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-red-600 hover:text-white"
              >
                View all projects <FaArrowRight className="h-3 w-3" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Process ---------------- */

export function Process({
  steps,
  heading = ["From idea to", "final cut."],
}: {
  steps: ProcessStep[];
  heading?: [string, string];
}) {
  return (
    <section className="bg-white px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-14 grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <span className="mb-4 block text-xs font-semibold uppercase tracking-[0.3em] text-red-600">
              Our process
            </span>
            <h2 className="text-4xl font-bold tracking-tight text-zinc-900 md:text-6xl">
              {heading[0]}
              <br />
              {heading[1]}
            </h2>
          </div>
          <p className="max-w-lg text-lg text-zinc-600 lg:justify-self-end">
            Seven clear stages, one team throughout. You always know what&apos;s
            happening and what comes next.
          </p>
        </Reveal>
        <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={(i % 4) * 0.07}>
              <li
                className={`group h-full rounded-[20px] border p-7 transition-colors duration-500 ${
                  i === steps.length - 1
                    ? "border-neutral-950 bg-neutral-950 text-white"
                    : "border-zinc-200 bg-white hover:border-zinc-900"
                }`}
              >
                <span
                  className={`text-5xl font-bold ${i === steps.length - 1 ? "text-red-500" : "text-zinc-200 transition-colors duration-500 group-hover:text-red-600"}`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 text-xl font-bold">{s.title}</h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${i === steps.length - 1 ? "text-white/70" : "text-zinc-600"}`}
                >
                  {s.text}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------- Why BirthGiver ---------------- */

export function WhyUs({
  items,
  heading = "A production partner, not a supplier.",
}: {
  items: Capability[];
  heading?: string;
}) {
  return (
    <section className="bg-zinc-50 px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <span className="mb-4 block text-xs font-semibold uppercase tracking-[0.3em] text-red-600">
            Why BirthGiver
          </span>
          <h2 className="text-4xl font-bold tracking-tight text-zinc-900 md:text-6xl">
            {heading}
          </h2>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2">
          {items.map((w, i) => (
            <Reveal key={w.title} delay={(i % 2) * 0.08}>
              <div className="group h-full rounded-[20px] border border-zinc-200 bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:border-zinc-900 hover:shadow-xl">
                <span className="font-mono text-sm text-red-600">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 text-xl font-bold text-zinc-900">
                  {w.title}
                </h3>
                <p className="mt-2 leading-relaxed text-zinc-600">{w.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Related services ---------------- */

export function RelatedServices({
  categorySlug,
  subs,
  title = "Related services",
}: {
  categorySlug: string;
  subs: SubService[];
  title?: string;
}) {
  if (subs.length === 0) return null;
  return (
    <section className="bg-white px-6 py-20 md:px-12 md:py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-10">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 md:text-5xl">
            {title}
          </h2>
        </Reveal>
        <div className="grid gap-5 md:grid-cols-3">
          {subs.map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.08}>
              <Link
                href={subHref(categorySlug, s.slug)}
                className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-zinc-200 bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-zinc-200">
                  <Image
                    src={s.image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-bold text-zinc-900">{s.short}</h3>
                  <p className="mt-2 flex-1 text-sm text-zinc-600">
                    {s.summary}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-red-600">
                    Learn more
                    <FaArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Links to other service categories ---------------- */

export type CategoryLink = {
  slug: string;
  title: string;
  summary: string;
  href: string;
  image: string;
};

export function CategoryLinks({
  categories,
  eyebrow,
  title,
  text,
}: {
  categories: CategoryLink[];
  eyebrow: string;
  title: string;
  text?: string;
}) {
  if (categories.length === 0) return null;
  const cols =
    categories.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-2";
  return (
    <section className="bg-white px-6 py-20 md:px-12 md:py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-12 grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <span className="mb-4 block text-xs font-semibold uppercase tracking-[0.3em] text-red-600">
              {eyebrow}
            </span>
            <h2 className="text-4xl font-bold tracking-tight text-zinc-900 md:text-6xl">
              {title}
            </h2>
          </div>
          {text && (
            <p className="max-w-lg text-lg text-zinc-600 lg:justify-self-end">
              {text}
            </p>
          )}
        </Reveal>
        <div className={`grid gap-5 sm:grid-cols-2 ${cols}`}>
          {categories.map((c, i) => (
            <Reveal
              key={c.slug}
              delay={(i % 3) * 0.08}
              className={
                // An odd one out at the end fills the row.
                categories.length % 3 !== 0 &&
                categories.length % 2 === 1 &&
                i === categories.length - 1
                  ? "sm:col-span-2"
                  : ""
              }
            >
              <Link
                href={c.href}
                className="group relative block h-[300px] overflow-hidden rounded-[20px] bg-neutral-900 text-white md:h-[360px]"
              >
                <Image
                  src={c.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
                <div className="absolute inset-x-6 bottom-6">
                  <h3 className="text-2xl font-bold transition-transform duration-500 group-hover:-translate-y-1">
                    {c.title}
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-white/70">
                    {c.summary}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white/80 transition-colors group-hover:text-white">
                    Explore
                    <FaArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-red-600 transition-transform duration-700 group-hover:scale-x-100" />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Enquiry CTA ---------------- */

export function EnquiryCta({ topic }: { topic: string }) {
  return (
    <section className="bg-white px-3 pb-3 md:px-4 md:pb-4">
      <div className="relative overflow-hidden rounded-[28px] bg-neutral-950 px-6 py-20 text-white md:rounded-[36px] md:px-16 md:py-28">
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px)",
            backgroundSize: "88px 88px",
            maskImage:
              "radial-gradient(ellipse at 75% 50%, black 15%, transparent 70%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at 75% 50%, black 15%, transparent 70%)",
          }}
        />
        <div className="absolute -bottom-32 -left-24 h-[420px] w-[420px] rounded-full bg-red-600/20 blur-[140px]" />
        <Reveal className="relative max-w-3xl">
          <h2 className="text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
            Okay, enough about us.
            <br />
            <span className="bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent">
              Let&apos;s talk about your {topic}.
            </span>
          </h2>
          <p className="mt-6 max-w-xl text-lg text-white/65">
            Tell us what you want to make and when. We&apos;ll come back with
            ideas, an honest timeline and the team to make it happen.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 rounded-full bg-white py-1.5 pl-6 pr-1.5 font-semibold text-black transition-colors duration-300 hover:bg-red-600 hover:text-white"
            >
              Book a call
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white">
                <FaArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
            <a
              href="mailto:bgfp@birthgiverfilmproduction.com"
              className="text-white/70 transition-colors hover:text-white"
            >
              bgfp@birthgiverfilmproduction.com
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- In depth (long-form copy) ---------------- */

export function InDepth({
  answer,
  sections,
}: {
  answer?: string;
  sections: { heading: string; paragraphs?: string[]; bullets?: string[] }[];
}) {
  if (sections.length === 0) return null;
  return (
    <section className="bg-white px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-12 max-w-3xl">
          <span className="mb-4 block text-xs font-semibold uppercase tracking-[0.3em] text-red-600">
            In depth
          </span>
          {answer && (
            <p className="text-2xl font-medium leading-snug tracking-tight text-zinc-900 md:text-3xl">
              {answer}
            </p>
          )}
        </Reveal>
        <div className="grid gap-x-16 gap-y-12 md:grid-cols-2">
          {sections.map((s) => (
            <Reveal key={s.heading}>
              <h2 className="text-xl font-bold text-zinc-900 md:text-2xl">
                {s.heading}
              </h2>
              {s.paragraphs?.map((p) => (
                <p
                  key={p.slice(0, 32)}
                  className="mt-4 leading-relaxed text-zinc-600"
                >
                  {p}
                </p>
              ))}
              {s.bullets && (
                <ul className="mt-4 space-y-2">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex gap-3 text-zinc-600">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red-600" />
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
