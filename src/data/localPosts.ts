/*
 * Blog posts published from the codebase, alongside the posts in Strapi.
 * Same shape as a Strapi blog entry, so the blog list, post page and sitemap
 * treat them identically. Images are frames from Birthgiver's own shoots,
 * stored in /public/blog.
 *
 * Figures quoted from third parties are linked to their source and dated;
 * re-check them when updating a post.
 */

export type LocalPost = {
  id: string;
  slug: string;
  title: string;
  /** Shorter <title> for search results (about 50 characters). */
  metaTitle?: string;
  /** Shown under the title and used as the meta description. */
  subtitle: string;
  by: string;
  category: string;
  date: string;
  updatedAt: string;
  image: { url: string; alt: string };
  content: string;
};

const BY = "Birthgiver Film Productions";

export const localPosts: LocalPost[] = [
  /* ---------------------------------------------------------------- */
  {
    id: "local-ad-film-cost-india",
    slug: "ad-film-production-cost-india-mumbai-delhi",
    metaTitle: "Ad Film Production Cost India 2027: Mumbai vs Delhi",
    title:
      "Ad Film Production Cost in India (2027): Mumbai vs Delhi Budget Guide",
    subtitle:
      "What a TV commercial, digital ad film or corporate video really costs in Mumbai and Delhi NCR, what drives the price, and how to brief a production house so your quote is accurate.",
    by: BY,
    category: "Budgets & Pricing",
    date: "2026-12-15T09:00:00.000Z",
    updatedAt: "2026-12-15T09:00:00.000Z",
    image: {
      url: "/blog/ad-film-commercial-set.jpg",
      alt: "Talent on the set of a product commercial",
    },
    content: `**Short answer:** in India, a simple digital ad film starts at roughly ₹50,000–₹75,000, a polished brand or digital campaign film usually lands between ₹4 lakh and ₹25 lakh, and a national TV commercial with celebrity talent can run well past ₹50 lakh. Corporate videos are typically quoted at ₹20,000–₹1.5 lakh per finished minute. Where your project sits in those ranges depends on five things: shoot days, crew size, talent, locations and post-production.

The figures below are published ranges from Indian production houses in 2026 (sources linked at the end). Treat them as a planning guide, not a quote.

## Typical price ranges in India

- **Basic digital ad (single location, lean crew):** around ₹60,000–₹75,000 in Delhi NCR for a first digital ad film.
- **Digital ad films and social campaigns:** ₹50,000 to ₹20 lakh, depending on scale.
- **Brand or campaign-level production in Mumbai:** ₹4 lakh to ₹25 lakh and above.
- **Premium TV commercials (TVCs):** ₹20 lakh to ₹75 lakh, before media buying.
- **Corporate video, per finished minute:** ₹20,000–₹50,000 (basic), ₹60,000–₹1.5 lakh (mid-range), and ₹2 lakh to ₹10 lakh+ for high-end industrial or brand films.

## Mumbai vs Delhi NCR: where should you shoot?

**Mumbai** is the centre of India's advertising and Hindi film industries. You get the deepest pool of directors, casting agents, specialist crew and studio floors, including Film City in Goregaon. That depth is why big TVCs and celebrity shoots gravitate there, and why studio days are expensive: published Mumbai studio-day rates run from about ₹40,000 to ₹1.5 lakh.

**Delhi NCR** (Delhi, Gurugram and Noida) is home to many corporate headquarters, so it is strong for corporate films, leadership interviews, factory and campus shoots, and digital ads with real locations. Sources disagree on whether NCR crews are cheaper than Mumbai's, so compare like-for-like quotes rather than assuming a city discount.

**Rule of thumb:** shoot where your locations and talent are. Flying a Mumbai crew to Delhi for a two-day corporate shoot usually costs more than hiring a strong local team, and the reverse is true for a celebrity TVC.

## The five things that move your budget

1. **Shoot days.** The single biggest lever. One well-planned day that captures your hero film plus social cut-downs is far cheaper than two loosely planned ones.
2. **Talent.** Real employees cost nothing; professional models cost a day rate plus usage rights; celebrities change the whole budget. Always ask how long and where the talent's usage rights run (digital only, TV, outdoor, India only, global).
3. **Locations and permissions.** Private homes, offices and cafés are simpler than public or heritage sites, which need permissions and lead time. See our guide to [film shooting permission in Delhi and Mumbai](/blog/film-shooting-permission-delhi-mumbai).
4. **Crew and equipment.** A cinema camera, lighting and a full crew cost more than a lean documentary-style unit. Match the kit to where the film will be watched: a TVC needs more than a LinkedIn clip.
5. **Post-production.** Editing, colour grading, sound design, music licensing, VFX and subtitles in several languages. Regional language versions are a smart, often cheaper way to reach more of India than shooting again.

## How to get an accurate quote (and avoid surprise costs)

Send every production house the same one-page brief:

- **Objective:** what the film must make people do (buy, sign up, apply, trust you).
- **Where it will run:** TV, YouTube pre-roll, Instagram Reels, LinkedIn, website, events.
- **Deliverables:** for example, one 30-second hero film, one 15-second cut, three vertical 9:16 versions, and Hindi plus English subtitles.
- **Talent:** real people, models or a celebrity, and the usage period.
- **Locations:** your premises, a studio, or outdoor/public places.
- **Deadline and budget band:** sharing a range does not weaken your position; it lets a producer design the best film for that money.

Ask each quote to separate **pre-production, shoot, post-production, talent and usage, and permissions**. If one quote is much lower, it is usually missing a line, not cheaper.

## Where budgets go wrong

- **Too many deliverables decided too late.** Vertical versions planned on set are cheap; reframing a horizontal film afterwards often is not.
- **Unclear approval rounds.** Agree two rounds of edit changes up front.
- **Music licensing.** Commercial tracks can cost more than the shoot. Use original or properly licensed music.
- **Ignoring AI where it helps.** AI is useful for storyboards, previsualisation and some backgrounds. Read our view on [AI vs live-action ad films](/blog/ai-vs-live-action-ad-films) before you decide.

## Producing for India and the UK at the same time

Birthgiver Film Productions works across the UK and India. If your brand is launching in both markets, one production can deliver both: the same campaign idea, shot once, with versions adapted for each audience, language and platform. See our [ad film production in India](/film-production/india) and [TV commercial production](/services/film-video-production/tv-commercials) pages, or [send us a brief](/contact) for a quote.

---

**Sources (published ranges, 2026):** [Content Cabinet – video production cost in India](https://www.contentcabinet.in/insights/video-production-cost-india); [Cybertize Media – ad film cost in Delhi](https://cybertizemedia.com/blog/ad-film-cost-in-delhi/); [Filmgoi – corporate video cost in India](https://filmgoi.com/what-is-the-real-price-range-for-corporate-videos-in-india/); [SmartAds – commercial video production in India 2026](https://smartads.in/blogs/the-complete-guide-to-commercial-video-production-in-india-for-2026-what-every-brand-needs-to-know-before-calling-a-production-company).`,
  },

  /* ---------------------------------------------------------------- */
  {
    id: "local-filming-permit-london",
    slug: "filming-permit-london-guide-for-brands",
    metaTitle: "Filming Permit London 2027: Fees & Rules for Brands",
    title: "Do You Need a Filming Permit in London? A Guide for Brands (2027)",
    subtitle:
      "When you need permission to film in London, what the borough film offices charge, how much notice to give, and the simple rules that keep a small crew legal.",
    by: BY,
    category: "Production Guides",
    date: "2026-12-15T08:00:00.000Z",
    updatedAt: "2026-12-15T09:00:00.000Z",
    image: {
      url: "/blog/london-street-fashion-shoot.jpg",
      alt: "Fashion brand film being shot on a London street",
    },
    content: `**Short answer:** a small handheld crew (five people or fewer, including cast) that doesn't block the pavement can usually film on London's public highway without a licence. As soon as you add a tripod in some boroughs, lighting, a larger crew, parking, or anything that could obstruct people, you need permission from the borough's film office, and on red routes from Transport for London (TfL). Fees are set borough by borough and typically start from under £100 for a small-crew notice.

## How filming permission works in London

London has no single permit. Each of the 33 local authorities runs its own film service with its own fees, notice periods and rules, and [Film London](https://filmlondon.org.uk/resource/working-with-boroughs) coordinates the system. What you need depends on three questions: how many people, what equipment, and whose land.

## Small crews: what you can do without a permit

Film London defines a **small crew as five or fewer people, including participants and actors**. Its guidance says a small crew filming handheld on the public highway, without causing an obstruction, is not legally required to get permission. Even so, Film London strongly recommends telling the relevant borough film service, and we always do. It costs little and protects the shoot if someone complains.

Watch out for:

- **Tripods.** Westminster and the City of London require a Notice of No Objection for tripods, even for a small crew.
- **Notices of No Objection** are informal letters, not blanket approval. Some boroughs charge £25–£100 and some are free. Police can still ask you to move if you cause an obstruction.
- **Red routes.** Roads with red lines are managed by TfL, not the borough. You need TfL's permission and at least two weeks' notice.

![Small crew filming a vertical interview on a London street](/blog/london-small-crew-street-interview.jpg)

*A small-crew vertical interview on a London street. Handheld setups like this are the easiest to clear.*

## What London filming permits cost: a real example

Fees vary, so check the borough you're filming in. As a benchmark, **Lambeth's 2026/27 schedule** (excluding VAT) lists:

- **Street filming admin fee:** £86 for a small crew (1–5), £201 for a medium crew (6–15).
- **Filming on council locations:** a £184 admin fee plus a location fee from £190 an hour, or £750–£2,000 for a full day for a small crew.
- **Parking for unit vehicles:** £50 per vehicle per day on yellow lines.
- **Road controls:** a short traffic hold is £575 (half day); a full road closure (TTRO) is £3,875 for the first day and needs six weeks' notice.

## How much notice to give

- **Small crews:** at least 3 working days in many boroughs (Lambeth asks for 3, medium shoots 5).
- **Richmond:** a minimum of two weeks for all filming applications.
- **TfL red routes:** at least two weeks.
- **Road closures:** six weeks or more.

Build these into your schedule from day one. Most "permit problems" are really planning problems.

## Private locations: offices, shops, homes and hotels

On private property you need the **owner's written permission** (a location agreement), not a council permit, unless your vehicles, kit or crew spill onto the street. Confirm in writing: dates, times, access, power, noise, who appears on camera, and whether the location's name can be shown.

## A checklist before any London shoot

1. Count everyone on set, including cast and contributors, to know your crew size.
2. Identify the borough (or TfL, for red routes) for every location.
3. Decide on equipment: handheld, tripods, lights, cables, dolly.
4. Apply through the borough film office with enough notice, and pay before the shoot.
5. Arrange parking or a unit base for vehicles.
6. Carry public liability insurance (most boroughs ask for it) and keep the permit with you on set.
7. Get release forms from everyone who is identifiable on camera.

## Filming in London with Birthgiver

We're a [London film and video production company](/film-production/london) based in north London (N8), and we handle permits, locations, parking and insurance as part of every production, so you only have to approve the film. Planning a shoot? [Send us your brief](/contact).

---

**Sources:** [Film London – advice for small crews](https://filmlondon.org.uk/resource/advice-for-small-crews); [Film London – working with boroughs](https://filmlondon.org.uk/resource/working-with-boroughs); [Lambeth – filming fees and lead-in times 2026/27](https://film.lambeth.gov.uk/images/Docs/Final%20Fees%20and%20Lead%20in%20times%202026-27.pdf); [Richmond – before you film](https://richmond.gov.uk/before_you_film).`,
  },

  /* ---------------------------------------------------------------- */
  {
    id: "local-shooting-permission-delhi-mumbai",
    slug: "film-shooting-permission-delhi-mumbai",
    metaTitle: "Film Shooting Permission in Delhi & Mumbai (2027)",
    title:
      "How to Get Film Shooting Permission in Delhi and Mumbai (2027 Guide)",
    subtitle:
      "A practical guide to shooting permissions in Delhi and Mumbai for ad films, corporate videos and brand films: which portal to use, how long it takes, and the approvals people forget.",
    by: BY,
    category: "Production Guides",
    date: "2026-12-15T07:00:00.000Z",
    updatedAt: "2026-12-15T09:00:00.000Z",
    image: {
      url: "/blog/crew-setting-up-office-shoot.jpg",
      alt: "A small crew setting up a camera for an office shoot",
    },
    content: `**Short answer:** in Delhi, apply on Delhi Tourism's **e-Film Clearance** portal, which brings together the agencies that approve shoots and targets approval within 15 days. In Mumbai and the rest of Maharashtra, government-controlled locations are booked through the **Maharashtra Film Cell** single-window system, run from Film City, Goregaon. For private locations in either city you mainly need a signed location agreement. Monuments, metro, railways and defence areas need their own approvals, so start early.

Rules and portals change, so confirm the current process on the official sites linked below before you apply.

## Shooting permission in Delhi

**Where to apply:** [Delhi Tourism's e-Film Clearance system](https://www.delhitourism.gov.in/dt/efilm/index.html). Under the Delhi Film Policy 2022, Delhi Tourism (DTTDC) is the nodal agency, and the portal connects the Government of India and Delhi government departments that own or control locations.

**How it works:**

1. Register on the portal (no registration fee, according to the policy's operational guidelines).
2. Create a project profile: production house, type of film, crew size, director.
3. Add each location with exact dates and times. Permissions are date- and location-specific.
4. Pay the fees set by each location-owning agency and track approvals online.

**Timeline:** the policy targets approvals within 15 days. Allow more for monuments and sensitive areas.

**Approvals people forget in Delhi:**

- **ASI monuments** (such as Qutub Minar and Humayun's Tomb) need Archaeological Survey of India permission.
- **Lutyens' Delhi** comes under the New Delhi Municipal Council.
- **Delhi Metro, railways and airports** each have their own process.
- **Drones** need separate clearance and are restricted across much of central Delhi.

**Private locations** (offices, homes, cafés, factories) need a location agreement with the owner, with intimation to DTTDC. This is why most corporate films in Gurugram and Noida are quick to arrange.

**Season matters:** outdoor shoots are easiest from October to March, but plan around winter smog in November and December. In summer, schedule outdoor work for early morning.

## Shooting permission in Mumbai and Maharashtra

**Government locations:** the Maharashtra Film, Stage and Cultural Development Corporation, based at Film City in Goregaon, runs an online single-window system for shoots at government and semi-government locations. Its stated timeline is permission within 15 working days, and it covers feature films, commercials, TV, documentaries and corporate films. In 2026 the state revived plans to extend single-window clearance to private locations too, so check the latest status.

**Municipal permissions:** Mumbai's municipal corporation (BMC) has a ward-level one-window process. A 2019 circular aimed to grant ward permission within 48 hours where no temporary structure is involved.

**Plan around:**

- **Monsoon (June–September):** shoot indoors or build in weather days.
- **Traffic:** schedule unit moves outside peak hours and keep locations close together.
- **Police intimation:** for public roads and crowd scenes, coordinate with the local police station.

## Foreign crews and international brands

If your production company is outside India (for example, a UK brand shooting in India), apply through the **Film Facilitation Office (FFO)** on the [India Cine Hub](https://indiacinehub.gov.in/permission/step-by-step-guide/international-projects) portal. You'll need the right visa and permits for each location. FFO guidance says permission normally takes no more than three weeks. India Cine Hub also accepts optional applications from domestic producers and passes them to integrated states.

## A permission checklist for Indian shoots

1. List every location, then sort them into private, municipal, state and central (ASI, railways, defence).
2. Start central-government approvals first. They are the slowest.
3. Apply on the right portal: e-Film Clearance (Delhi), Film Cell (Maharashtra), or India Cine Hub.
4. Sign location agreements for private premises, with dates, timings, power and parking.
5. Get talent and contributor release forms, and for minors, guardian consent.
6. Keep all permission letters on set. Inspectors and police will ask.

## Let us handle permissions

Birthgiver Film Productions produces ad films and corporate videos across India, including [Delhi NCR](/film-production/delhi) and [Mumbai](/film-production/mumbai), and in the UK. Permissions are part of our pre-production, so your team can focus on the creative. Want a realistic budget too? Read our [ad film production cost guide](/blog/ad-film-production-cost-india-mumbai-delhi), or [get in touch](/contact).

---

**Sources:** [Delhi Tourism – e-Film Clearance](https://www.delhitourism.gov.in/dt/efilm/index.html); [Delhi Film Policy 2022 operational guidelines](https://delhitourism.gov.in/dt/efilm/docs/OPERATIONAL_GUIDELINES_DFP_2022_260224.pdf); [India Cine Hub – step-by-step guide](https://indiacinehub.gov.in/permission/step-by-step-guide/domestic-projects); [ThePrint – Maharashtra single-window clearance](https://theprint.in/india/governance/single-window-clearance-likely-for-film-shoots-in-maharashtra-as-shinde-govt-revives-8-yr-old-plan/1640163); [MCGM film shooting policy](https://portal.mcgm.gov.in/irj/go/km/docs/documents/Business/FilmShootingPolicy.pdf).`,
  },

  /* ---------------------------------------------------------------- */
  {
    id: "local-vertical-video-b2b",
    slug: "vertical-video-for-b2b-brands-one-shoot",
    metaTitle: "Vertical Video for B2B: 20 Videos From One Shoot",
    title:
      "Vertical Video for B2B Brands: How to Get 20 Videos From One Shoot Day",
    subtitle:
      "Short-form vertical video now drives B2B attention on LinkedIn, YouTube Shorts and Instagram. Here is how to plan one shoot day that keeps your channels full for a month, in the UK or India.",
    by: BY,
    category: "Video Marketing",
    date: "2026-12-15T06:00:00.000Z",
    updatedAt: "2026-12-15T09:00:00.000Z",
    image: {
      url: "/blog/presenter-showing-mobile-app.jpg",
      alt: "Presenter showing a mobile app to camera during a brand film shoot",
    },
    content: `**Short answer:** B2B buyers now watch short, vertical, face-to-camera video on LinkedIn, YouTube Shorts and Instagram. LinkedIn's own research found face-to-camera ads earned 34% higher engagement, and vertical formats 34% longer dwell time. The efficient way to produce it is not one video at a time. Plan one shoot day around 15–20 short answers to your customers' real questions, film them vertically, and release them over four to six weeks.

## Why vertical video matters for B2B now

- **LinkedIn added a vertical video feed** on mobile in 2024 and on web in early 2025, and introduced full-screen vertical ad formats.
- **People over polish.** LinkedIn's Creative Labs analysed more than 13,000 B2B video ads: face-to-camera videos had 34% higher engagement, and vertical formats 34% longer dwell time than square video ([Search Engine Land](https://searchengineland.com/linkedin-study-b2b-video-ads-engagement-lift-458873), [PPC Land](https://ppc.land/linkedin-creative-labs-reveals-what-makes-b2b-video-content-successful/)).
- **Short feeds long.** Industry reports for 2026 agree that short-form works best when it points to longer explainers, case studies and demos, not when it replaces them.

A caution: most of these figures come from platforms and vendors. Test on your own audience and keep a horizontal version for your website and YouTube.

## The one-day shoot plan

### 1. Start with questions, not ideas

Collect the 20 questions your sales team hears most. "How long does onboarding take?" "How is this different from X?" "What does it cost?" Each becomes a 30–60 second video. This also fuels search: the same questions are what people type into Google and ask AI assistants.

### 2. Pick two or three on-camera people

Founders, product leads and customer-facing staff outperform actors for B2B trust. Brief them on the questions, not a script. Bullet points produce natural answers.

### 3. Choose two looks

One controlled set (office, studio or meeting room) and one real-world location: your factory floor, your shop, or a recognisable street. In London that might be a canal path or a City plaza, which works for a small handheld crew without a permit. See our [London filming permit guide](/blog/filming-permit-london-guide-for-brands).

![Presenter filmed vertically by a London canal](/blog/vertical-presenter-canal-london.jpg)

*A vertical presenter piece filmed by a London canal: one location, one presenter, several short videos.*

### 4. Shoot for both shapes

Frame for 9:16 vertical with room to crop to 1:1 and 16:9, or run a second camera. Deciding this before the shoot is what makes 20 videos from one day affordable.

### 5. Edit as a series

Burn in captions (most feeds play muted), hook in the first two seconds, keep one idea per video, and end each with a single next step.

## What one shoot day can produce

- 15–20 vertical answer videos (30–60 seconds each)
- 3–5 short testimonial or customer-story clips
- One 60–90 second horizontal brand film for your website and YouTube
- Stills and thumbnails pulled from the footage

## Measuring what works

Track **3-second and 50% view rates**, **average watch time**, **profile visits and website clicks**, and **inbound leads that mention a video**. After four weeks, re-shoot the topics that performed and drop the rest.

## UK and India, one plan

We run these content days for brands in [London](/film-production/london) and across [India](/film-production/india), often filming the same question set in both countries with local presenters and languages. See our [social media video production](/services/film-video-production/social-media-video) service, or [book a content day](/contact).

---

**Sources:** [Search Engine Land – LinkedIn B2B video ad study](https://searchengineland.com/linkedin-study-b2b-video-ads-engagement-lift-458873); [TechCrunch – LinkedIn vertical video](https://techcrunch.com/2025/02/04/linkedin-amps-up-vertical-video-tools-as-uploads-jump-36); [LinkedIn – new video ad formats](https://news.linkedin.com/2025/lms-introduces-new-ad-formats-and-more-collaborations); [Dropbox – 2026 video trends](https://www.dropbox.com/resources/video-marketing-trends-2026).`,
  },

  /* ---------------------------------------------------------------- */
  {
    id: "local-ai-vs-live-action",
    slug: "ai-vs-live-action-ad-films",
    metaTitle: "AI vs Live-Action Ad Films: What Brands Should Use",
    title: "AI vs Live-Action Ad Films: What Brands Should Use in 2027",
    subtitle:
      "AI video is cheaper and faster, but research shows audiences trust AI-made ads less. Here is when AI helps, when real filming wins, and how a hybrid approach gets the best of both.",
    by: BY,
    category: "Video Marketing",
    date: "2026-12-15T05:00:00.000Z",
    updatedAt: "2026-12-15T09:00:00.000Z",
    image: {
      url: "/blog/actors-real-performance.jpg",
      alt: "Actors performing a scene during a live-action brand film shoot",
    },
    content: `**Short answer:** use AI where the audience never sees it, or where nobody expects reality: scripts, storyboards, previsualisation, versioning, translation and some backgrounds. Film real people, products and places for anything that has to earn trust. Studies in 2026 found that ads people believe are AI-made score lower on trust and purchase intent, and that hybrid ads soften the penalty without removing it.

## What the research says

- **Trust penalty.** A TBWA and Ideally study (February 2026) found AI-only ads scored lower than human-made ads on trust, purchase intent and recognition. Hybrid ads reduced the gap but did not close it ([Mi3](https://www.mi-3.com.au/03-02-2026/machine-made-ads-for-trigger-big-trust-penalties)).
- **Suspicion is enough.** In a 2026 Harris Poll for the 4As, 73% of respondents said they would be less likely to trust an ad they suspected was AI-made, and 63% said they'd be less likely to buy from a brand using AI-generated ads ([Marketing Brew](https://www.marketingbrew.com/stories/harris-poll-ai-fatigue-less-trust-ai-generated-ads-cannes-lions)).
- **It isn't universal.** Other research found only a minority dislike an ad once told it is AI-made, and some AI ads achieved higher click-through rates in testing ([Digiday](https://digiday.com/marketing/with-ai-backlash-building-marketers-reconsider-their-approach/)).

**The takeaway:** AI can win clicks, but trust is built on real faces, real products and real places. For most brands, trust is what turns a click into a customer.

## The cost difference

In India, published 2026 rates put a 30-second AI ad film at roughly ₹75,000–₹1.5 lakh, against about ₹5 lakh for a basic traditional 30-second TVC ([1st December](https://1stdecember.com/blog/ai-ad-film-cost-india)). The gap is real, but it narrows once you add the human direction, voice, music and revisions a good AI film still needs. For full live-action pricing, see our [ad film production cost guide](/blog/ad-film-production-cost-india-mumbai-delhi).

## When to use AI

- **Pre-production:** script drafts, mood boards, storyboards and animatics, so you approve the idea before paying for a shoot day.
- **Versioning:** resizing, cut-downs, subtitles and translated voice-overs for different markets. This is ideal for brands selling in both the UK and India.
- **Impossible or unsafe shots:** concept visuals, abstract product worlds and some environments.
- **Rapid tests:** low-cost concepts to test messages before investing in production.

## When to film for real

- **Your people and customers:** testimonials, founder stories and recruitment films only work if they're real.
- **Your product:** buyers need to see the actual thing in real light and real hands. AI renders invite doubt and, in some sectors, regulatory risk.
- **Food, fashion, beauty and property:** texture and truth sell. These categories suffer most when something looks synthetic.
- **Anything claiming to show a real result,** such as before-and-after, in-use or performance claims. Advertising rules in both the UK and India expect these to be genuine.

## The hybrid model we recommend

1. **Develop with AI.** Explore concepts, storyboard and previsualise fast.
2. **Shoot the truth.** Real talent, product and location, filmed efficiently.
3. **Finish with AI where it helps.** Clean-ups, extended backgrounds, versions, captions and translations.
4. **Be honest.** Don't present generated scenes as real events, places or customers.

This keeps budgets lean without paying the trust penalty. It's how we approach [TV commercials](/services/film-video-production/tv-commercials) and [brand films](/services/film-video-production/brand-films) for clients in the UK and India.

## Questions to ask any production company

- Which parts of this film will be AI-generated, and which filmed?
- Who owns the rights to AI-generated elements, and which tools were used?
- How will real people and products appear, and are releases in place?
- Can we see the storyboard or animatic before the shoot?

Want to discuss the right mix for your campaign? [Talk to our team](/contact).

---

**Sources:** [Mi3 – TBWA/Ideally study on AI ads and trust](https://www.mi-3.com.au/03-02-2026/machine-made-ads-for-trigger-big-trust-penalties); [Marketing Brew – Harris Poll on AI ads](https://www.marketingbrew.com/stories/harris-poll-ai-fatigue-less-trust-ai-generated-ads-cannes-lions); [Digiday – marketers reconsider AI](https://digiday.com/marketing/with-ai-backlash-building-marketers-reconsider-their-approach/); [1st December – AI ad film cost in India](https://1stdecember.com/blog/ai-ad-film-cost-india).`,
  },
];
