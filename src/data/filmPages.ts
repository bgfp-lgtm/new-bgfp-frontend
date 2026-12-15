import type { FilmServiceSlug } from "@/lib/projects";
import type { Faq } from "@/lib/seo";

/*
 * Content for /film-production/[slug]: film service pages, country hubs and
 * city pages. Every page opens with a direct two-sentence answer (what AI
 * Overviews and answer engines lift) and makes only claims the business has
 * already published. Facts only the business can supply are listed in
 * `gaps` — internal notes, never rendered — and in docs/seo/PHASE-1.md.
 */

export type FilmPageKind = "service" | "country" | "city";

export type FilmSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type FilmPage = {
  slug: string;
  kind: FilmPageKind;
  /** <title>, kept to ~60 characters. */
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  /** Answer-first lead: the quotable two sentences. */
  answer: string;
  sections: FilmSection[];
  faqs: Faq[];
  /** Which portfolio projects to feature. */
  projectService?: FilmServiceSlug;
  /** For city pages: the parent country hub slug. */
  parent?: "uk" | "india";
  /** schema.org areaServed. */
  areaServed: { type: "Country" | "City" | "State"; name: string }[];
  serviceType: string;
  /** Internal: facts to collect from the business. Never rendered. */
  gaps?: string[];
};

const quoteFaq: Faq = {
  question: "How do I get a quote?",
  answer:
    "Send a short brief through our contact page, email bgfp@birthgiverfilmproduction.com, or call or WhatsApp +44 7776 842718. Tell us what the film is for, where it will run, your timeline and a budget range, and we will come back with questions and a proposal.",
};

/* ------------------------------------------------------------------ */
/* Film services                                                       */
/* ------------------------------------------------------------------ */

const services: FilmPage[] = [
  {
    slug: "tv-commercials",
    kind: "service",
    metaTitle: "TV Commercial & Ad Film Production UK & India | Birthgiver",
    metaDescription:
      "TV commercial and ad film production for brands in the UK and India, from script and shoot to edit and broadcast-ready delivery.",
    eyebrow: "Film Production Service",
    h1: "TV Commercial & Ad Film Production",
    answer:
      "Birthgiver Film Productions makes TV commercials and ad films for brands in the UK and India, handling the whole job from concept and script to shoot, post-production and broadcast-ready delivery. Our commercial work includes campaigns for automotive, consumer goods, drinks and technology brands.",
    sections: [
      {
        heading: "What our commercial production covers",
        paragraphs: [
          "A commercial has seconds to land one idea, so the work is front-loaded: the concept, script and storyboard decide most of the result before a camera rolls. We take the brief from your brand or agency and carry it through every stage with one team.",
        ],
        bullets: [
          "Creative concept, script and storyboard",
          "Pre-production: locations, talent, crew, schedules and permissions",
          "The shoot: direction, cinematography, lighting and sound",
          "Post-production: edit, colour grade, sound design and music",
          "Versions for TV, cinema, YouTube pre-roll and social cut-downs",
        ],
      },
      {
        heading: "TV, digital and social versions from one shoot",
        paragraphs: [
          "Most campaigns now run on broadcast and online at the same time. We plan the shoot so one production day yields the hero spot plus the shorter, vertical and square edits each platform needs, which keeps cost per asset down.",
        ],
      },
      {
        heading: "Ad films for the UK and Indian markets",
        paragraphs: [
          "We produce for both of our home markets. In India that often means ad films for national brands launching across several states; in the UK it means spots for retail, drinks and lifestyle brands. Projects that run in both countries can be planned as one production.",
        ],
      },
    ],
    faqs: [
      {
        question:
          "What is the difference between a TV commercial and an ad film?",
        answer:
          'They are the same thing under different names. "Ad film" is the usual term in India and "TV commercial" or "TVC" in the UK; both mean a short advertising film made for broadcast, cinema or online.',
      },
      {
        question: "How long does it take to produce a TV commercial?",
        answer:
          "A typical commercial takes several weeks from approved brief to final delivery: concept and pre-production first, then the shoot (often one to three days), then editing, grading and sound. Tighter timelines are possible when the creative is already signed off.",
      },
      {
        question: "Can you deliver versions for social media as well as TV?",
        answer:
          "Yes. We plan cut-downs, vertical and square versions during pre-production so they come from the same shoot as the main commercial.",
      },
      quoteFaq,
    ],
    projectService: "tv-commercials",
    areaServed: [
      { type: "Country", name: "United Kingdom" },
      { type: "Country", name: "India" },
    ],
    serviceType: "TV commercial production",
    gaps: [
      "Typical budget ranges for a TVC in the UK (GBP) and India (INR)",
      "Which commercials were shot in which city, and the agency/client roles",
    ],
  },
  {
    slug: "corporate-video",
    kind: "service",
    metaTitle: "Corporate Video Production UK & India | Birthgiver",
    metaDescription:
      "Corporate video production in the UK and India: company films, safety and training films, vox pops and event videos, produced end to end.",
    eyebrow: "Film Production Service",
    h1: "Corporate Video Production",
    answer:
      "Birthgiver Film Productions produces corporate videos for businesses in the UK and India, including company profile films, safety and training films, vox pops and internal communications. We handle the full production, from planning and scripting to filming and editing, so your team only has to review and approve.",
    sections: [
      {
        heading: "Types of corporate video we make",
        bullets: [
          "Company and brand profile films",
          "Safety, training and induction films",
          "Vox pops and customer or employee testimonials",
          "Leadership messages and internal communications",
          "Event, conference and launch coverage",
          "Recruitment and employer-brand films",
        ],
      },
      {
        heading: "How a corporate shoot works",
        paragraphs: [
          "We start with what the video has to achieve and who will watch it, then write a script or interview plan, schedule the shoot around your people and premises, film with a compact crew to keep disruption low, and deliver an edit for your review with clear rounds of changes.",
        ],
      },
      {
        heading: "Safety and training films",
        paragraphs: [
          "Safety and training films have to be clear before they are clever. We have produced vehicle safety films on topics such as speeding and airbags, and we apply the same approach to workplace safety: one message per scene, plain language and visuals that show exactly what to do.",
        ],
      },
    ],
    faqs: [
      {
        question: "How long should a corporate video be?",
        answer:
          "Most corporate videos work best at one to three minutes. Training and safety films can run longer when they cover a procedure step by step, and social cut-downs are usually under a minute.",
      },
      {
        question: "Can you film at our offices or sites?",
        answer:
          "Yes. Most corporate videos are filmed on location at your offices, factories or sites, and we plan the schedule so the shoot fits around normal work.",
      },
      quoteFaq,
    ],
    projectService: "corporate-video",
    areaServed: [
      { type: "Country", name: "United Kingdom" },
      { type: "Country", name: "India" },
    ],
    serviceType: "Corporate video production",
    gaps: ["Named corporate clients you are happy to list"],
  },
  {
    slug: "brand-films",
    kind: "service",
    metaTitle: "Brand Film Production UK & India | Birthgiver",
    metaDescription:
      "Cinematic brand films and brand storytelling for companies in the UK and India, from fashion and lifestyle to education and technology.",
    eyebrow: "Film Production Service",
    h1: "Brand Film Production",
    answer:
      "A brand film tells the story of what a company stands for rather than selling a single product, and Birthgiver Film Productions makes them for brands in the UK and India. We combine cinematic production with marketing strategy so the film has a clear place in your campaign.",
    sections: [
      {
        heading: "When a brand film is the right choice",
        bullets: [
          "Launching or repositioning a brand",
          "Explaining a mission, story or founder vision",
          "Fashion, lifestyle and culture campaigns",
          "Recruitment and employer branding",
          "Hero content for a website or campaign launch",
        ],
      },
      {
        heading: "Story first, then style",
        paragraphs: [
          "We build the film around one emotional idea the audience should leave with, then choose the visual style, casting and music to serve it. Because we also offer marketing strategy, we plan where the film will live and how it will be cut for each channel before the shoot.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the difference between a brand film and an advert?",
        answer:
          "An advert usually sells a specific product or offer within a set slot length. A brand film builds understanding of and affinity with the brand itself, is often longer, and is used across a website, social media and events as well as paid media.",
      },
      quoteFaq,
    ],
    projectService: "brand-films",
    areaServed: [
      { type: "Country", name: "United Kingdom" },
      { type: "Country", name: "India" },
    ],
    serviceType: "Brand film production",
  },
  {
    slug: "social-media-video",
    kind: "service",
    metaTitle: "Social Media & Digital Video Production UK & India",
    metaDescription:
      "Social media and digital video production for brands in the UK and India: influencer collaborations, digital commercials, reels and short-form ads.",
    eyebrow: "Film Production Service",
    h1: "Social Media & Digital Video Production",
    answer:
      "Birthgiver Film Productions produces digital commercials, influencer collaborations and short-form social video for brands in the UK and India. Each piece is made for the platform it runs on: vertical where it needs to be, captioned for sound-off viewing, and hooked in the first seconds.",
    sections: [
      {
        heading: "Digital and social formats",
        bullets: [
          "Digital commercials and pre-roll ads",
          "Influencer and creator collaborations",
          "Instagram Reels, YouTube Shorts and TikTok content",
          "Product, launch and teaser films",
          "Cut-downs from a main TV or brand shoot",
        ],
      },
      {
        heading: "Made to perform, not just to look good",
        paragraphs: [
          "Short-form video is judged in the first few seconds, so we plan hooks, on-screen text and pacing for each platform. Because our marketing team plans distribution, the content is shaped by where it will run and how success will be measured.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can you produce a batch of social videos from one shoot?",
        answer:
          "Yes. Planning a single shoot day to capture a series of short videos is the most cost-effective way to keep a social calendar full, and we script the series together so it feels consistent.",
      },
      quoteFaq,
    ],
    projectService: "social-media-video",
    areaServed: [
      { type: "Country", name: "United Kingdom" },
      { type: "Country", name: "India" },
    ],
    serviceType: "Social media video production",
  },
  {
    slug: "documentaries",
    kind: "service",
    metaTitle: "Documentary Production Company UK & India | Birthgiver",
    metaDescription:
      "Documentary and factual film production in the UK and India: branded documentaries, short documentaries and factual storytelling from research to final cut.",
    eyebrow: "Film Production Service",
    h1: "Documentary Production",
    answer:
      "Birthgiver Film Productions produces documentaries and factual films in the UK and India, from short branded documentaries to longer independent projects. We handle research, interviews, filming and the edit, where most of a documentary's story is found.",
    sections: [
      {
        heading: "Documentary formats we produce",
        bullets: [
          "Branded documentaries for companies and causes",
          "Short documentaries for festivals and online release",
          "Interview-led factual films",
          "Behind-the-scenes and making-of films",
        ],
      },
      {
        heading: "From research to final cut",
        paragraphs: [
          "Documentaries reward preparation. We research the subject, find and brief contributors, plan interviews and observational filming, and then shape the story in the edit, keeping you involved at each review point.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is a branded documentary?",
        answer:
          "A branded documentary is a factual film funded by a company or organisation that tells a true story connected to its work or values, rather than advertising a product directly.",
      },
      quoteFaq,
    ],
    projectService: "documentaries",
    areaServed: [
      { type: "Country", name: "United Kingdom" },
      { type: "Country", name: "India" },
    ],
    serviceType: "Documentary production",
    gaps: ["Any documentary projects to add to the portfolio"],
  },
];

/* ------------------------------------------------------------------ */
/* Country hubs                                                        */
/* ------------------------------------------------------------------ */

const countries: FilmPage[] = [
  {
    slug: "uk",
    kind: "country",
    metaTitle: "Film & Video Production Company UK | Birthgiver",
    metaDescription:
      "End-to-end film and video production across the UK from our London studio: commercials, corporate video and brand films in London, Manchester, Birmingham and Leeds.",
    eyebrow: "Film Production · United Kingdom",
    h1: "Film & Video Production in the UK",
    answer:
      "Birthgiver Film Productions is a film and video production company with a studio in London, producing commercials, corporate videos and brand films for businesses across the UK. We take on shoots in London, Manchester, Birmingham, Leeds and elsewhere in the country.",
    sections: [
      {
        heading: "End-to-end production from London",
        paragraphs: [
          "Our UK studio is on Seymour Road in north London (N8 0BH). From there we run productions across the country with one team handling concept, pre-production, the shoot and post-production, so clients deal with a single point of contact instead of separate writers, crews and editors.",
        ],
      },
      {
        heading: "Where we film in the UK",
        paragraphs: [
          "London is our base, and we travel for shoots wherever a project needs to be. Manchester and Salford are home to MediaCityUK and a large creative sector; Leeds hosts Channel 4's national headquarters; and Birmingham anchors the Midlands' manufacturing and corporate base. We plan crew, kit and locations for each.",
        ],
        bullets: ["London", "Manchester", "Birmingham", "Leeds"],
      },
      {
        heading: "UK services",
        bullets: [
          "TV commercials and digital ads",
          "Corporate and training videos",
          "Brand films and documentaries",
          "Social media video content",
        ],
      },
    ],
    faqs: [
      {
        question: "Where is Birthgiver's UK studio?",
        answer:
          "Our UK studio is on Seymour Road, London N8 0BH. We produce work across the UK from there.",
      },
      {
        question: "Do you film outside London?",
        answer:
          "Yes. We take on shoots across the UK, including Manchester, Birmingham and Leeds, and plan travel, crew and locations as part of pre-production.",
      },
      quoteFaq,
    ],
    areaServed: [{ type: "Country", name: "United Kingdom" }],
    serviceType: "Film production",
  },
  {
    slug: "india",
    kind: "country",
    metaTitle: "Film & Ad Film Production Company India | Birthgiver",
    metaDescription:
      "End-to-end film and ad film production in India for national brands: TV commercials, corporate films and brand films in Mumbai, Delhi NCR, Bangalore and beyond.",
    eyebrow: "Film Production · India",
    h1: "Film & Ad Film Production in India",
    answer:
      "Birthgiver Film Productions produces ad films, TV commercials, corporate films and brand films for businesses across India. Our Indian portfolio includes commercials for automotive, consumer goods and drinks brands, and we take on productions in Mumbai, Delhi NCR, Bangalore, Hyderabad, Chennai and other cities.",
    sections: [
      {
        heading: "Ad films for national brands",
        paragraphs: [
          "Our commercial work in India spans car launches, two-wheelers, oral care and drinks brands, the kind of campaigns that run nationally on TV and digital at the same time. We plan these as one production that delivers the hero film plus every regional, digital and social version the campaign needs.",
        ],
      },
      {
        heading: "Where film is made in India",
        paragraphs: [
          "India's production industry is spread across several states, each with its own film industry, crews and facilities. We plan each project around the city and state that suits the story, the locations and the audience.",
        ],
        bullets: [
          "Maharashtra: Mumbai, centre of Hindi cinema and India's advertising industry",
          "Delhi NCR: Delhi, Gurugram and Noida, home to many corporate headquarters",
          "Karnataka: Bangalore, India's technology hub",
          "Telangana: Hyderabad, home of Ramoji Film City and the Telugu film industry",
          "Tamil Nadu: Chennai, centre of the Tamil film industry",
          "Kerala and West Bengal: the Malayalam and Bengali film industries",
        ],
      },
      {
        heading: "India and UK together",
        paragraphs: [
          "Because we work in both countries, brands launching in India and the UK can brief one team and get a campaign that is consistent across both markets, with versions adapted for each audience.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do you produce ad films in India?",
        answer:
          "Yes. India is one of our two home markets, and our portfolio includes TV commercials and digital ads for national automotive, consumer goods and drinks brands.",
      },
      {
        question: "Which Indian cities do you work in?",
        answer:
          "We take on productions across India, including Mumbai, Delhi NCR, Bangalore, Hyderabad and Chennai, and plan crew and locations for each project.",
      },
      quoteFaq,
    ],
    projectService: "tv-commercials",
    areaServed: [{ type: "Country", name: "India" }],
    serviceType: "Ad film production",
    gaps: [
      "India office or studio address, if any (unlocks Google Maps in India)",
      "Which Indian commercials were shot in which city",
      "Typical ad film budget ranges in INR",
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Cities                                                              */
/* ------------------------------------------------------------------ */

const cities: FilmPage[] = [
  {
    slug: "london",
    kind: "city",
    parent: "uk",
    metaTitle: "Film & Video Production Company London | Birthgiver",
    metaDescription:
      "Film and video production company in London: commercials, corporate video and brand films from our north London studio, with filming permissions handled for you.",
    eyebrow: "Film Production · London",
    h1: "Film & Video Production in London",
    answer:
      "Birthgiver Film Productions is a London film and video production company with its studio in north London, producing commercials, corporate videos and brand films for businesses across the city. We manage the whole production, including locations and filming permissions.",
    sections: [
      {
        heading: "A London studio, end to end",
        paragraphs: [
          "Our studio is on Seymour Road, London N8 0BH. Being based in the city means faster recces, simpler logistics and crews who know how London shoots run, from tight central locations to larger outdoor set-ups.",
        ],
      },
      {
        heading: "Filming in London: what we handle",
        paragraphs: [
          "Filming in public places in London usually needs permission from the relevant borough, and many borough filming services are coordinated through Film London. We plan this in pre-production along with location agreements, parking, insurance and timing, so the shoot day runs to schedule.",
        ],
      },
      {
        heading: "London production services",
        bullets: [
          "TV commercials and digital ads for London brands and agencies",
          "Corporate videos filmed at your London offices",
          "Brand films, fashion and lifestyle content",
          "Event and launch coverage across London venues",
        ],
      },
    ],
    faqs: [
      {
        question: "Do I need a permit to film in London?",
        answer:
          "Filming in public places in London generally needs permission from the borough where you are filming, and private locations need the owner's agreement. We arrange these as part of pre-production.",
      },
      {
        question: "Where is your London studio?",
        answer:
          "Our studio is on Seymour Road, London N8 0BH, in north London.",
      },
      quoteFaq,
    ],
    projectService: "tv-commercials",
    areaServed: [{ type: "City", name: "London" }],
    serviceType: "Video production",
    gaps: [
      "London projects beyond the Marks & Spencer commercial",
      "London price ranges",
      "Google Business Profile for the London studio",
    ],
  },
  {
    slug: "mumbai",
    kind: "city",
    parent: "india",
    metaTitle: "Ad Film Production House Mumbai | Birthgiver",
    metaDescription:
      "Ad film and TV commercial production in Mumbai for national brands: concept, shoot and post-production, from Film City sets to on-location shoots.",
    eyebrow: "Film Production · Mumbai",
    h1: "Ad Film & Video Production in Mumbai",
    answer:
      "Birthgiver Film Productions produces ad films, TV commercials and brand films in Mumbai, the centre of India's advertising and Hindi film industries. We handle concept, pre-production, the shoot and post-production for brands launching campaigns across India.",
    sections: [
      {
        heading: "Why Mumbai for ad films",
        paragraphs: [
          "Mumbai is where much of India's advertising is made: agencies, casting, studios and specialist crews are concentrated in the city. Studio facilities such as Film City in Goregaon sit alongside a huge range of real locations, from sea-front and heritage streets to modern business districts.",
        ],
      },
      {
        heading: "What we produce in Mumbai",
        bullets: [
          "TV commercials and ad films for national launches",
          "Digital and social campaigns, including influencer films",
          "Brand films and corporate profiles",
          "Cut-downs and regional versions from one shoot",
        ],
      },
      {
        heading: "Planning a Mumbai shoot",
        paragraphs: [
          "Mumbai shoots are shaped by traffic, monsoon season and location permissions, so we build these into the schedule early. We plan studio days and location days together to keep the shoot efficient and on budget.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do you produce ad films in Mumbai?",
        answer:
          "Yes. We produce ad films, TV commercials and brand films in Mumbai for brands running campaigns across India.",
      },
      {
        question: "When is the best time to shoot outdoors in Mumbai?",
        answer:
          "The dry months outside the June to September monsoon are the most reliable for outdoor shoots. Monsoon shoots are possible but need weather cover and more flexible scheduling.",
      },
      quoteFaq,
    ],
    projectService: "tv-commercials",
    areaServed: [
      { type: "City", name: "Mumbai" },
      { type: "State", name: "Maharashtra" },
    ],
    serviceType: "Ad film production",
    gaps: [
      "Mumbai projects (which commercials were shot here)",
      "Mumbai crew or office details",
      "Ad film price ranges in INR",
    ],
  },
  {
    slug: "delhi",
    kind: "city",
    parent: "india",
    metaTitle: "Corporate Video & Ad Film Production Delhi NCR | Birthgiver",
    metaDescription:
      "Corporate video, ad film and brand film production in Delhi NCR, including Gurugram and Noida: end-to-end production for companies and brands.",
    eyebrow: "Film Production · Delhi NCR",
    h1: "Corporate Video & Ad Film Production in Delhi NCR",
    answer:
      "Birthgiver Film Productions produces corporate videos, ad films and brand films in Delhi NCR, including Delhi, Gurugram and Noida. We work with companies headquartered in the region on everything from leadership and training films to national advertising campaigns.",
    sections: [
      {
        heading: "Corporate video for NCR companies",
        paragraphs: [
          "Delhi NCR is home to the headquarters of many of India's largest companies, especially around Gurugram and Noida. That makes corporate film a core need: company profiles, leadership messages, training and safety films, and recruitment videos filmed at offices, plants and campuses.",
        ],
        bullets: [
          "Company profile and leadership films",
          "Safety, training and induction films",
          "Event, conference and launch coverage",
          "Ad films and digital commercials",
        ],
      },
      {
        heading: "Planning a Delhi NCR shoot",
        paragraphs: [
          "Shoots in the region often combine office interiors with outdoor locations across Delhi's heritage sites and modern business districts. We plan location permissions, travel time between sites and the seasons, avoiding the peak summer heat and winter smog for outdoor work where we can.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do you make corporate videos in Gurugram and Noida?",
        answer:
          "Yes. We produce corporate videos across Delhi NCR, including Gurugram and Noida, usually filming on location at your offices or sites.",
      },
      {
        question: "Can you produce safety and training films?",
        answer:
          "Yes. We have produced vehicle safety films and apply the same clear, step-by-step approach to workplace safety and training films.",
      },
      quoteFaq,
    ],
    projectService: "corporate-video",
    areaServed: [
      { type: "City", name: "New Delhi" },
      { type: "City", name: "Gurugram" },
      { type: "City", name: "Noida" },
    ],
    serviceType: "Corporate video production",
    gaps: [
      "Delhi NCR projects and clients",
      "Delhi NCR crew or office details",
    ],
  },
  {
    slug: "bangalore",
    kind: "city",
    parent: "india",
    metaTitle: "Corporate & Product Video Production Bangalore | Birthgiver",
    metaDescription:
      "Corporate, product and explainer video production in Bangalore (Bengaluru) for technology companies and startups, from script to final edit.",
    eyebrow: "Film Production · Bangalore",
    h1: "Corporate & Product Video Production in Bangalore",
    answer:
      "Birthgiver Film Productions produces corporate, product and brand videos in Bangalore (Bengaluru), India's technology capital. We help technology companies and startups explain what they do, launch products and recruit talent with clear, well-produced film.",
    sections: [
      {
        heading: "Video for technology companies",
        paragraphs: [
          "Bangalore's companies often sell complex products, so the job of a video is to make them simple. We combine interviews, product footage and on-screen graphics, and because we also build software and websites, we understand the products we are filming.",
        ],
        bullets: [
          "Product launch and demo videos",
          "Explainer and customer story videos",
          "Employer-brand and recruitment films",
          "Founder and leadership films",
        ],
      },
      {
        heading: "Startups to enterprises",
        paragraphs: [
          "Early-stage teams usually need a launch film and a set of social cut-downs from one shoot; larger companies need a consistent library across products and teams. We scope the production to match.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do you make explainer and product videos in Bangalore?",
        answer:
          "Yes. We produce product, explainer and customer story videos for technology companies and startups in Bangalore.",
      },
      quoteFaq,
    ],
    projectService: "brand-films",
    areaServed: [
      { type: "City", name: "Bengaluru" },
      { type: "State", name: "Karnataka" },
    ],
    serviceType: "Corporate video production",
    gaps: ["Bangalore clients or projects", "Bangalore crew or office details"],
  },
];

export const filmServices = services;
export const filmCountries = countries;
export const filmCities = cities;
export const filmPages: FilmPage[] = [...services, ...countries, ...cities];

export function getFilmPage(slug: string) {
  return filmPages.find((page) => page.slug === slug);
}

/** Cities planned for later phases, named on hubs but not yet pages. */
export const plannedCities = {
  uk: ["Manchester", "Birmingham", "Leeds"],
  india: ["Hyderabad", "Chennai"],
};
