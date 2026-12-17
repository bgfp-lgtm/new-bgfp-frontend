import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import {
  childCategories,
  type SubService,
  subHref,
  topCategories,
} from "@/data/services";

type Card = { href: string; title: string; summary: string; image: string };

/** Cards wrap and centre, so a short last row stays symmetrical. */
function CardRow({ cards }: { cards: Card[] }) {
  return (
    <ul className="flex flex-wrap justify-center gap-5">
      {cards.map((c) => (
        <li
          key={c.href}
          className="w-full sm:w-[calc(50%-10px)] lg:w-[calc(25%-15px)]"
        >
          <Link
            href={c.href}
            className="group block h-full overflow-hidden rounded-2xl bg-white ring-1 ring-zinc-200 transition-shadow duration-300 hover:shadow-xl"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-zinc-100">
              <Image
                src={c.image}
                alt=""
                fill
                sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="p-5 text-center">
              <h4 className="font-display text-lg font-semibold text-zinc-900">
                {c.title}
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-500">
                {c.summary}
              </p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Every service, grouped under the three main categories. */
export default function ServicesDirectory() {
  return (
    <div className="mx-auto max-w-screen-2xl space-y-32 px-6 py-24 md:px-12 md:py-32">
      {topCategories().map((cat, i) => {
        const groups = new Map<string, SubService[]>();
        for (const s of cat.subs) {
          const g = s.group ?? cat.gridTitle ?? "Films we make";
          groups.set(g, [...(groups.get(g) ?? []), s]);
        }
        const stages = childCategories(cat.slug);
        return (
          <section key={cat.slug} id={cat.slug} className="scroll-mt-28">
            <header className="mx-auto mb-14 max-w-3xl text-center">
              <span className="inline-block rounded-full border border-zinc-200 px-3 py-1 text-xs font-bold uppercase tracking-widest text-zinc-400">
                {String(i + 1).padStart(2, "0")} — {cat.short}
              </span>
              <h2 className="font-display mt-6 text-4xl font-bold tracking-tight text-zinc-900 md:text-6xl">
                {cat.title}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-zinc-500">
                {cat.summary}
              </p>
              <Link
                href={cat.href}
                className="mt-7 inline-flex items-center gap-2 border-b border-black pb-1 text-sm font-bold uppercase tracking-widest transition-all duration-300 hover:gap-3"
              >
                Explore {cat.short} <FiArrowUpRight />
              </Link>
            </header>
            <div className="space-y-14">
              {[...groups].map(([title, subs]) => (
                <div key={title}>
                  {groups.size > 1 || stages.length > 0 ? (
                    <h3 className="mb-6 text-center text-xs font-bold uppercase tracking-[0.25em] text-red-600">
                      {title}
                    </h3>
                  ) : null}
                  <CardRow
                    cards={subs.map((s) => ({
                      href: subHref(cat.slug, s.slug),
                      title: s.short,
                      summary: s.summary,
                      image: s.image,
                    }))}
                  />
                </div>
              ))}
              {stages.length > 0 && (
                <div>
                  <h3 className="mb-6 text-center text-xs font-bold uppercase tracking-[0.25em] text-red-600">
                    Every stage, in-house
                  </h3>
                  <CardRow
                    cards={stages.map((k) => ({
                      href: k.href,
                      title: k.title,
                      summary: k.summary,
                      image: k.image,
                    }))}
                  />
                </div>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
