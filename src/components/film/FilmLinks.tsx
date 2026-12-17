import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import {
  filmCities,
  filmCountries,
  filmServices,
  plannedCities,
} from "@/data/filmPages";
import { movedFilmService } from "@/data/services";

/**
 * Internal-link block tying the film hub, services, country hubs and cities
 * together, so every page in the cluster is reachable in one click.
 */
export default function FilmLinks({ current }: { current?: string }) {
  const link = (slug: string, label: string) =>
    slug === current ? (
      <span className="text-red-600 font-semibold">{label}</span>
    ) : (
      <Link
        href={movedFilmService(slug) ?? `/film-production/${slug}`}
        className="group inline-flex items-center gap-2 text-zinc-700 hover:text-red-600 transition-colors"
      >
        {label}
        <FaArrowRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
      </Link>
    );

  return (
    <nav
      aria-label="Film production services and locations"
      className="w-full bg-zinc-50 border-y border-zinc-200 py-16 px-6 md:px-12"
    >
      <div className="max-w-screen-2xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-5">
            Film production services
          </h2>
          <ul className="space-y-3 text-lg">
            {filmServices.map((page) => (
              <li key={page.slug}>{link(page.slug, page.h1)}</li>
            ))}
          </ul>
        </div>
        {filmCountries.map((country) => {
          const code = country.slug as "uk" | "india";
          return (
            <div key={country.slug}>
              <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-5">
                {code === "uk" ? "United Kingdom" : "India"}
              </h2>
              <ul className="space-y-3 text-lg">
                <li>{link(country.slug, country.h1)}</li>
                {filmCities
                  .filter((city) => city.parent === code)
                  .map((city) => (
                    <li key={city.slug}>
                      {link(city.slug, city.h1.replace(/^.* in /, ""))}
                    </li>
                  ))}
                <li className="text-sm text-zinc-500 pt-1">
                  Also filming in {plannedCities[code].join(", ")}
                </li>
              </ul>
            </div>
          );
        })}
      </div>
    </nav>
  );
}
