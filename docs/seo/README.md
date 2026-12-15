# SEO, AEO and GEO programme: UK and India

Branch: `seo/uk-india-geo-aeo` · Baseline date: 15 December 2026 · 30-day recheck: 15 January 2027

Goal: make Birthgiver Film Productions findable, quotable and clearly positioned as a **UK and India** studio (working globally, with no other country named) in Google, Bing and AI answer engines (Google AI Overviews, ChatGPT Search, Perplexity, Gemini, Copilot).

## 1. Baseline: live site on 15 Dec 2026, before this change

Captured with `scripts/seo-check.py`. The raw data is in `snapshot-2026-12-15-live-before.json`, and the same check against the new build is in `snapshot-2026-12-15-local-after.json`.

| Metric | Live (before) | New build (after) |
|---|---|---|
| `/robots.txt` | 404, no file | 200, AI search crawlers allowed, sitemap linked |
| `/llms.txt` | 404 | 200, entity facts and key pages |
| Pages with structured data (of 15) | 4, `Service` only | 15 |
| Organization entity (name, address, phone, `sameAs`, areas served) | none | site-wide, `areaServed` = UK and India |
| FAQ content and `FAQPage` schema | none | homepage, services and 3 service pages (13 Q&As) |
| `BlogPosting` schema on articles | 0 of 5 | 5 of 5 |
| Breadcrumb schema | 0 | every inner page |
| Pages with exactly one H1 | 14 of 15 (`/blog` had none) | 15 of 15 |
| Titles over 60 characters | 6 | 2 (both are Strapi blog titles, see 3) |
| Descriptions over 160 characters | 5 | 0 |
| Titles naming India | 0 | 9 |
| Google Map on `/contact` | blocked by the site's own security policy | loads |

## 2. What changed in code

- **Crawl and index:** `src/app/robots.ts` (new), `src/app/sitemap.ts` (real CMS dates, no fake "now" timestamps, blog images, survives a CMS outage).
- **Entity and schema:** `src/lib/seo.ts` holds verified business facts and builders for Organization, WebSite, Service, BlogPosting, BreadcrumbList and FAQPage. The output goes through `src/components/JsonLd.tsx`.
- **Answer engines:** `src/components/FaqSection.tsx` plus `src/data/faqs.ts`. Answers lead with a direct sentence and use only facts already published on the site. `public/llms.txt` gives AI crawlers a clean summary.
- **UK and India targeting:**
  - Titles and descriptions on every core page.
  - Contact page with a UK studio block and an India block.
  - Footer reads "Based in: United Kingdom • India • Working globally".
  - Contact modals list both locations.
  - The homepage intro highlights both "UK" and "India" when they appear in the CMS headline.
  - Open Graph locale is `en_GB` with an alternate of `en_IN`.
- **Title and description guards:** `fitTitle` and `fitDescription` keep snippets inside SERP width. The core pages (home, services, projects, about, careers) use an `override` in `buildMetadata`, so their UK and India titles win over Strapi. To hand a page back to Strapi, delete its `override`.
- **Fixes found along the way:**
  - The newsletter form on `/services` was a no-op and appeared once per service. It now submits and appears once.
  - The header logo fallback pointed to a missing `/logo.png`.
  - The `/film-production` fallback video pointed to a missing `/film.mp4`.
  - `/services` crashed when the CMS had no hero section.
  - Removed a leftover `console.log`.

hreflang tags were deliberately left out. The site has one English URL per page serving both countries, so hreflang would add nothing. Country targeting comes from content, `areaServed` and off-site signals instead.

## 3. Content to change in Strapi (needs your login; I have read-only API access)

| Where | Current | Change to |
|---|---|---|
| Homepage → `homepage.spectrum` → title | "The UK's only end-to-end film production studio." | "The UK and India's end-to-end film production studio." (the "only" claim can't be verified and puts trust at risk) |
| Homepage → `homepage.spectrum` → subtitle2 | "We are a UK-based Film Production…" | "We are a UK and India based film production, website and software development, and marketing strategy company…" |
| Pages → create `marketing-strategy` and `software-development` entries | missing | add hero title, description and video so those pages stop using code fallbacks |
| Blog "Marketing Strategy" → `title` | "Marketing Strategy" | "5 Ways a Smart Video Strategy Can Boost Business Revenue" |
| Blog "Marketing Strategy" → `by` | contains the subtitle sentence | "BGFP" |
| Blog "Why Your UK Brand Needs…" and "What's the Real Cost…" → title | 63 and 68 characters | 60 characters or fewer, or add an SEO title |
| Global → footer `rights` | "© 2027 BirthGiver Film Productions Ltd." | "© 2026…" (dated in the future) |
| New blog posts (strongest India lever) | none | e.g. "Corporate video production cost in India", "Choosing a film production company in India", "Film production in the UK vs India: what changes" |

India office address: **to confirm.** If there is a public office address in India, add it and I will add it to the schema and contact page. Until then India appears as an area served only, never as an invented address.

## 4. Off-site actions (needs your accounts)

1. **Google Search Console:** verify the domain, submit `sitemap.xml`, and request indexing of the 10 core pages after deploy. GSC is the only source of real clicks, impressions and country split.
2. **Bing Webmaster Tools:** import from GSC and submit the sitemap. Bing feeds ChatGPT Search and Copilot.
3. **Google Business Profile:** claim or verify the London listing with the same name, address and phone (NAP) as the site. Add an India listing only if there is a real address there.
4. **Vercel domains:** make `birthgiverfilmproductions.com` redirect to `www` with a **308** (it is currently a 307).
5. **LinkedIn, Instagram and TikTok bios:** say "Film production studio · UK & India" and link to the site. Consistent entity facts are what AI answer engines cross-check.
6. **Email domain:** the contact email is `@birthgiverfilmproduction.com` (no "s") while the site is `birthgiverfilmproductions.com`. Confirm this is intentional.

## 5. Measuring the outcome after 30 days (15 Jan 2027)

**Quantitative**

| KPI | Baseline | Source | Target direction |
|---|---|---|---|
| Technical snapshot (table in 1) | as above | `python3 -I scripts/seo-check.py --out docs/seo/snapshot-2027-01-15.json` | all "after" values hold on the live site |
| Indexed pages | not measured (no GSC access) | GSC → Pages | all 15 sitemap URLs indexed |
| Impressions and clicks, UK and India separately | not measured | GSC → Performance → Countries | record day 0 at deploy; compare 28 days vs the prior 28 |
| Queries containing "India" or Indian cities | not measured | GSC → Performance → Queries | first appearances |
| Rich results detected (FAQ, Breadcrumb, Article, Organization) | 0 | GSC → Enhancements, or the Rich Results Test | detected, no errors |
| AI crawler hits (GPTBot, PerplexityBot, ClaudeBot, OAI-SearchBot) | not measured | Vercel logs | non-zero |

**Qualitative: AI answer check.** Ask each of ChatGPT, Perplexity, Gemini and Google (AI Overview) these questions, and record whether Birthgiver is mentioned or cited and whether the facts are right:

1. "Film production company in London and India"
2. "End-to-end film and video production company UK"
3. "Corporate video production company India"
4. "Who is Birthgiver Film Productions?"
5. "Video marketing agency UK and India"

Pass for the day-30 check: the entity answer (query 4) states UK and India correctly, and at least one category query cites the site.

Honest expectation: technical and schema signals show up within days of indexing. Rankings and AI citations for competitive terms usually take 2 to 3 months and depend on the Strapi content in 3 and the off-site actions in 4. A 30-day read is an early indicator, not the final result.
