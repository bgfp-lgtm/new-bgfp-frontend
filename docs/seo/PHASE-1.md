# Phase 1: film production pages, cities and project watch pages

Branch `seo/uk-india-geo-aeo`. The site goes from 15 to 48 indexable pages, all with structured data and exactly one H1.

## New pages

| Type | URLs | Main search target |
|---|---|---|
| Film services (5) | `/film-production/tv-commercials`, `corporate-video`, `brand-films`, `social-media-video`, `documentaries` | "TV commercial / ad film production", "corporate video production", … UK & India |
| Country hubs (2) | `/film-production/uk`, `/film-production/india` | "film production company UK", "ad film production company India" |
| Cities (4) | `/film-production/london`, `mumbai`, `delhi`, `bangalore` | "film production company London", "ad film production house Mumbai", "corporate video production Delhi NCR", "product video production Bangalore" |
| Project watch pages (22) | `/projects/<slug>` e.g. `/projects/samsung-tv-commercial` | brand + "commercial", and video results |

Each film, country and city page has:
- a two-sentence direct answer (written to be quoted by AI Overviews)
- 2 to 3 substantive sections
- matching portfolio films
- FAQs with `FAQPage` schema
- `Service` schema with `areaServed` at city or state level
- breadcrumbs
- a link block to every other page in the cluster

Every project page has:
- the embedded video
- `VideoObject` schema
- a breadcrumb
- related films
- a matching entry in the video sitemap (22 videos)

The `/projects` grid and the homepage carousel now link to these pages instead of only opening a pop-up.

Content lives in code: `src/data/filmPages.ts` holds page copy and `src/lib/projects.ts` holds the project helpers.

## Facts only you can supply (the pages are live without them, but stronger with them)

Nothing below is guessed on the site. Each item turns a generic claim into local proof, which is what lets a city page outrank directories.

1. **Which projects were shot in which city.** A "Shot in Mumbai" project on the Mumbai page is the single strongest local signal.
   - To add one: create `location` (text) and optionally `client` and `description` (text) fields on the Strapi Project type.
   - The project page displays them automatically.
   - The `description` replaces the generic one-line summary. Aim for 80 to 150 words per film: the brief, the idea, the result.
2. **Your role on each film.** Some portfolio videos are hosted on other companies' YouTube channels (for example, the Samsung spot is on Bread Jam Casting's channel). Pages say "from the portfolio of" rather than "produced by" until you confirm. If you were the production company, say so in each project's `description`.
3. **India address.** If there is a real office or studio in India, it can go into the schema and onto the India and city pages. It also unlocks a Google Business Profile in India.
4. **Price ranges** you're comfortable publishing, per country (GBP and INR), for TV commercials and corporate video. Cost questions are the most common AI-answer queries in this industry.
5. **Named clients and agencies**, if contracts allow.
6. **Project slugs.** URLs are built from the Strapi title, so renaming a project changes its URL. Add a `slug` field in Strapi to fix the URLs permanently; the code already uses it when present.

## Phase 2 (after the facts above)

- City pages for Manchester, Birmingham, Leeds, Hyderabad and Chennai. Build each one once there is at least one local project or a local crew to show, so it isn't a thin doorway page.
- Country pages for marketing strategy and software development (`/marketing-strategy/uk|india`, `/software-development/uk|india`).
- Cost guides: "Corporate video cost in India (₹)" and "TV commercial cost UK".
- Director and producer bio pages with credits (named experts).
- Turn image optimisation back on, and compress the 32 MB `/projects` hero video.
