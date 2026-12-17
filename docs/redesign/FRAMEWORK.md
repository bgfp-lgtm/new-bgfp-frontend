# Birthgiver website: redesign framework

**Goal.** Make the whole site feel like a film. The look should be dark and cinematic. Scrolling should feel smooth and paced, and each section should be revealed as you reach it. The model for how the site moves and is laid out is our sister studio's site.

**What stays the same:**
- every word of written content
- the service categories and the services section
- the projects section and its content
- page URLs, headings and SEO metadata
- all images and videos already on the site

**What changes:** how the site looks, how it moves and how easy it is to use.

## 1. What makes the reference site feel smooth

| Pattern | What it does | How we use it on Birthgiver |
|---|---|---|
| Framed canvas | Each page sits in a rounded, inset dark frame. The hero is one full-screen "shot" | Hero becomes a framed cinema screen with our showreel behind it |
| Floating pill nav | A small centred menu, with Services as a dropdown and one white "Get in Touch" button | Same layout. The Services dropdown lists Film / Marketing / Software |
| Inline media in headlines | A small video pill sits inside the big headline | The homepage headline gets a moving showreel pill |
| Huge two-tone type | Large white words with the second line in an accent colour ("Featured / **Projects**") | White plus BGFP red, used on every section title |
| Pinned scroll sections | Projects pin and slide past while you scroll | Our projects carousel becomes a pinned, scroll-driven reel |
| Big stat counters | Numbers count up as they come into view | Only figures you confirm (see open decisions) |
| Service list with hover reveal | A thin list of services; hovering one reveals its picture | Film / Marketing / Software list with our existing clips |
| Filter chips on Work | Chips such as "All · AI · Mobile · Websites…" filter one grid of large rounded cards | Projects page: "All · Film · Commercials · Marketing · Software" |
| Testimonial marquee | Quotes scroll past slowly in a loop | Our existing testimonials, same text |
| Contact block | "Got a minute? / We're all ears." with email, phone and location tiles | Our UK and India details in the same tile layout |
| FAQ accordion | One question open at a time, with a smooth height change | Our existing FAQs |
| Giant wordmark footer | A huge logotype across the footer with live city clocks | "Birthgiver" wordmark with London and New Delhi clocks |
| Smooth scroll | Inertial scrolling with gentle fade-up reveals | The Lenis library plus our existing animation library (Framer Motion), honouring the visitor's "reduce motion" setting |

## 2. Design system

| Element | Spec |
|---|---|
| Base | Near-black `#0a0a0a`, with cards one step lighter `#141414`. Light sections stay only where reading needs them (blog posts) |
| Accent | BGFP red, kept from the current site, as the second line of every title |
| Type | One clean geometric sans for everything. Display sizes run 64–160px; body is 16–18px |
| Shape | Rounded corners of 24–32px, with thin borders at 10% white |
| Motion | Reveals ease out over 0.6–0.9s. Nothing bounces. Video plays only while it is on screen |
| Grain | A light film-grain overlay (we already ship `noise.svg`) for the cinematic feel |

## 3. Rollout

Each phase goes out as a separate pull request with its own preview link. You approve each one before it goes live.

| Phase | Scope | Content touched |
|---|---|---|
| 1. Shell | Smooth scroll, header, footer with wordmark and clocks, page frame, film grain, motion system | None |
| 2. Homepage | Framed hero with video pill, intro, pinned projects reel, stats, services hover list, brands marquee, testimonials, contact tiles, FAQ | None |
| 3. Projects | Filter chips and a large-card grid; each project page gets the case-study layout | None |
| 4. Service pages | Film / Marketing / Software get the same skeleton. Marketing and Software also get a showcase grid of brand work with pictures (see decision A) | Additions only |
| 5. About, Careers, Blog, Contact | Apply the shell and components | None |
| 6. QA | Mobile pass, accessibility, speed, SEO regression check | None |

## 4. Guardrails (checked every phase)

- **SEO:**
  - The same H1 and H2 text on every page.
  - Metadata, JSON-LD and the sitemap stay untouched.
  - Content stays server-rendered so Google and AI search can still read it.
- **Speed:**
  - Largest Contentful Paint (LCP) under 2.5s on mobile.
  - No layout shift as the page loads.
  - Videos are lazy-loaded with poster images.
  - Smooth scroll is switched off on touch devices if it hurts performance.
- **Accessibility:**
  - Keyboard navigation works throughout.
  - Focus states are visible.
  - Reduced motion is respected.
  - Text contrast meets WCAG AA.
- **Content:** a check confirms the page text is word-for-word identical before and after each phase.

## 5. Decisions needed from you

**A. The sister studio's brands.** The sister site lists these 24 clients:
- Belmar, Good Monk, Paradyes, Shrimp AI, Threadify, Traul
- Human Systems Hub, Isdaar, Authentica, Aqualog, PMI-CP, Tej
- Valpem, Bettingator, Watchfor, Woodensure, Shiv-Liv Real Agents, Don't Tell Mama
- Pulpoffe, Fencon, Medgel, United ECM, Power Creatives, GTMReach

If Birthgiver presents them as its own clients without saying how it was involved, a reader would assume Birthgiver did that work. That could mislead clients and hurt trust. Two honest options:

1. **Recommended.** Show them on the Software and Marketing pages under a heading such as "Software & marketing work by our partner studio".
2. List them as Birthgiver clients, but **only** those where Birthgiver was genuinely involved. Tell me which ones.

**B. Stat counters.** The design has a "100+ projects" style counter row. Which numbers are true for Birthgiver (projects, brands, countries, years)? Without real figures I'll leave this row out.
