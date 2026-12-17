import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found | Birthgiver Film Productions",
  robots: { index: false, follow: true },
};

const links = [
  { href: "/services/film-video-production", label: "Film production" },
  { href: "/projects", label: "Our work" },
  { href: "/services/marketing-strategy", label: "Marketing" },
  { href: "/services/digital-solutions", label: "Software, websites & AI" },
  { href: "/blog", label: "Journal" },
  { href: "/contact", label: "Contact us" },
];

export default function NotFound() {
  return (
    <main className="flex min-h-[80vh] flex-col items-center justify-center bg-black px-6 py-24 text-center text-white">
      <p className="font-mono text-xs uppercase tracking-[0.4em] text-red-500">
        Error 404
      </p>
      <h1 className="mt-5 text-[clamp(2.5rem,7vw,5.5rem)] font-bold leading-[0.95] tracking-[-0.04em]">
        This scene was cut.
      </h1>
      <p className="mt-6 max-w-xl text-lg text-white/70">
        The page you were looking for has moved or no longer exists. Try one of
        these instead.
      </p>
      <nav aria-label="Popular pages" className="mt-10">
        <ul className="flex max-w-2xl flex-wrap justify-center gap-3">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="inline-block rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold transition-colors hover:border-white hover:bg-white hover:text-black"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <Link
        href="/"
        className="mt-10 text-sm text-white/60 underline underline-offset-4 hover:text-white"
      >
        Back to the homepage
      </Link>
    </main>
  );
}
