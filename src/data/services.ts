/**
 * Service architecture for the site: 6 parent categories, each with its own
 * sub-service pages. The mega-menu, service pages, breadcrumbs, sitemap and
 * related-service links are all built from this file, so adding a category or
 * sub-service here adds its page and its menu entry.
 *
 * Copy rules: describe what we do, never invent clients, awards, numbers or
 * results. Portfolio links come from the real projects in Strapi.
 */

import type { Faq } from "@/lib/seo";
import { marketingFaqs, softwareFaqs } from "./faqs";
import { creativeSubs } from "./serviceContent/creative";
import { digitalProcess, digitalSubs } from "./serviceContent/digital";
import { marketingProcess, marketingSubs } from "./serviceContent/marketing";
import { postProcess, postSubs } from "./serviceContent/post";
import { productionSubs } from "./serviceContent/production";
import {
  marketingCategories,
  softwareCategories,
  type WorkCategory,
} from "./workShowcase";

export type Capability = { title: string; text: string };
export type ProcessStep = { title: string; text: string };

export type SubService = {
  slug: string;
  title: string;
  /** Short label for menus and cards. */
  short: string;
  /** One line for cards and meta descriptions. */
  summary: string;
  heroHeading: string;
  heroText: string;
  intro: string[];
  capabilities: Capability[];
  deliverables: string[];
  process?: ProcessStep[];
  faqs: Faq[];
  related: string[];
  /** Hero still, 16:9, in /public. */
  image: string;
  /** Slug of the old /film-production/<slug> page this page replaced. Its
   * long-form copy and FAQs are shown here and the old URL 301-redirects. */
  legacy?: string;
  /** Short looping clip of our own footage behind the page hero. */
  heroVideo?: string;
  /** Menu group within the category, e.g. "AI & Automation". */
  group?: string;
  /** Ends the page CTA: "Let's talk about your <ctaTopic>." */
  ctaTopic?: string;
  /** Sister-studio case studies to show (digital and marketing pages). */
  work?: WorkCategory[];
  seoTitle: string;
  seoDescription: string;
};

export type ServiceCategory = {
  slug: string;
  title: string;
  short: string;
  summary: string;
  heroHeading: string;
  heroText: string;
  intro: string[];
  /** Live page for this category. Until a category's own pages are built,
   * this points at the existing page that covers it, so menus never dead-end. */
  href: string;
  built: boolean;
  image: string;
  heroVideo?: string;
  subs: SubService[];
  /** Sub-service names shown in the menu while the category is not built. */
  plannedSubs?: string[];
  why?: Capability[];
  faqs?: Faq[];
  /** Set for sections that live inside another category (e.g. Production inside Film). */
  parent?: string;
  /** Page wording; film wording is the default. */
  introTitle?: string;
  gridEyebrow?: string;
  gridTitle?: string;
  process?: ProcessStep[];
  processHeading?: [string, string];
  whyHeading?: string;
  ctaTopic?: string;
  /** "film": our Strapi film projects. "showcase": sister-studio case studies. */
  workKind?: "film" | "showcase";
  showcase?: WorkCategory[];
  seoTitle?: string;
  seoDescription?: string;
};

/* ------------------------------------------------------------------ */
/* Shared pieces                                                       */
/* ------------------------------------------------------------------ */

export const filmProcess: ProcessStep[] = [
  {
    title: "Discovery",
    text: "We learn your business, audience and goal, and agree what the film has to achieve.",
  },
  {
    title: "Creative strategy",
    text: "We decide where the film will live, who it speaks to and the single idea it must land.",
  },
  {
    title: "Concept",
    text: "Treatments, scripts and references, refined with you until the idea is right.",
  },
  {
    title: "Pre-production",
    text: "Storyboards, casting, locations, crew, schedule and budget, all locked before the shoot.",
  },
  {
    title: "Production",
    text: "Our director and crew film it, in a studio or on location in the UK, India or wherever the story is.",
  },
  {
    title: "Post-production",
    text: "Edit, colour grade, sound design, music, graphics and VFX.",
  },
  {
    title: "Delivery",
    text: "Final masters and cut-downs in every format you need, ready for broadcast, web and social.",
  },
];

export const studioWhy: Capability[] = [
  {
    title: "One team, start to finish",
    text: "Idea, script, shoot, edit and delivery stay with one team, so nothing is lost between suppliers.",
  },
  {
    title: "UK and India",
    text: "Studios in London and New Delhi let us produce in both markets and bring the right crew to each shoot.",
  },
  {
    title: "Film that works for marketing",
    text: "Our marketing and digital teams sit alongside production, so every film is planned for where it will run.",
  },
  {
    title: "Proven with known brands",
    text: "Our directors and crew have made commercials and brand films for household names. See the work for yourself.",
  },
];

const img = (n: string) => `/services/film-video/${n}.jpg`;
const card = (n: string) => `/services/cards/${n}.jpg`;
const still = (n: string) => `/services/stills/${n}.jpg`;

/* ------------------------------------------------------------------ */
/* Film & Video Production                                             */
/* ------------------------------------------------------------------ */

const filmVideoSubs: SubService[] = [
  {
    slug: "tv-commercials",
    title: "TV Commercial Production",
    short: "TV Commercials",
    summary:
      "Broadcast commercials built around one strong idea and made to cut through.",
    heroHeading: "Commercials that make brands impossible to ignore.",
    heroText:
      "From the first idea to the final broadcast master, we write, shoot and finish TV commercials for brands in the UK and India.",
    intro: [
      "A TV commercial has seconds to earn attention and a single chance to be remembered. We build every spot around one clear idea, then cast, shoot and finish it to broadcast standard.",
      "We handle the whole job: concept and script, storyboards, casting, locations, the shoot itself, editing, colour, sound and clearance-ready delivery for each channel.",
    ],
    capabilities: [
      {
        title: "Concept and scripting",
        text: "Ideas and scripts written for 10, 20, 30 and 60-second formats.",
      },
      {
        title: "Direction",
        text: "Directors who know how to tell a story fast and make products look their best.",
      },
      {
        title: "Casting and talent",
        text: "Actors, presenters and real people, cast for the role and the market.",
      },
      {
        title: "Studio and location shoots",
        text: "Crewed shoots in studio or on location, with cinema cameras and lighting.",
      },
      {
        title: "Finishing",
        text: "Editing, colour grading, sound mix, music and on-screen graphics.",
      },
      {
        title: "Broadcast delivery",
        text: "Masters to broadcaster specification, plus versions for online and social.",
      },
    ],
    deliverables: [
      "Broadcast master in the lengths you need",
      "Cut-downs for 6, 10, 15 and 20-second slots",
      "Online and social versions in 16:9, 1:1 and 9:16",
      "Subtitled and clean versions",
      "Stills and behind-the-scenes content on request",
    ],
    faqs: [
      {
        question: "How long does a TV commercial take to make?",
        answer:
          "Most commercials take four to eight weeks from brief to delivery: about two weeks for concept and pre-production, one to three shoot days, and two to three weeks for post-production. Faster turnarounds are possible when the idea is agreed early.",
      },
      {
        question: "Do you handle broadcast clearance and delivery?",
        answer:
          "We deliver masters to the technical specification of each broadcaster and prepare the scripts and supporting material needed for clearance. We'll tell you early if anything in the script may need changes.",
      },
      {
        question: "Can one shoot give us both a TV ad and social content?",
        answer:
          "Yes. We plan the shoot so the same days produce the commercial, its cut-downs and vertical versions for social, which saves budget.",
      },
      {
        question: "Do you produce commercials in both the UK and India?",
        answer:
          "Yes. We have studios in London and New Delhi and produce commercials in both markets.",
      },
    ],
    related: ["digital-commercials", "brand-films", "product-films"],
    image: img("tv-commercials"),
    legacy: "tv-commercials",
    seoTitle: "TV Commercial Production UK & India | Birthgiver",
    seoDescription:
      "TV commercial production in the UK and India: concept, script, casting, shoot, edit, colour and broadcast delivery from one team.",
  },
  {
    slug: "digital-commercials",
    title: "Digital Commercial Production",
    short: "Digital Commercials",
    summary:
      "Ads made for YouTube, social and streaming, built to stop the scroll.",
    heroHeading: "Ads made for the screens people actually watch.",
    heroText:
      "Digital commercials for YouTube, social, streaming and the web, planned for each platform from the first frame.",
    intro: [
      "Online, people decide in the first second whether to keep watching. We write and cut digital commercials so the hook comes first, the brand is clear early and the message works with or without sound.",
      "We plan every shoot for the platforms it will run on, so you get a hero film and a full set of formats from the same production.",
    ],
    capabilities: [
      {
        title: "Platform-first scripts",
        text: "Hooks, pacing and structure written for YouTube, Instagram, TikTok and LinkedIn.",
      },
      {
        title: "Multi-format shooting",
        text: "Framed so every scene works in 16:9, 1:1, 4:5 and 9:16.",
      },
      {
        title: "Performance variations",
        text: "Alternative hooks, lengths and calls to action, ready for testing.",
      },
      {
        title: "Motion graphics",
        text: "Animated text, product callouts and captions for sound-off viewing.",
      },
      {
        title: "Fast turnaround",
        text: "Lean crews and quick edits when a campaign can't wait.",
      },
      {
        title: "Campaign support",
        text: "Our marketing team can plan where and how the ads run.",
      },
    ],
    deliverables: [
      "Hero digital ad",
      "6, 15 and 30-second versions",
      "16:9, 1:1, 4:5 and 9:16 formats",
      "Captioned versions for sound-off viewing",
      "Alternative hooks and end cards for testing",
    ],
    faqs: [
      {
        question:
          "What's the difference between a TV and a digital commercial?",
        answer:
          "A digital commercial is written and edited for how people watch online: a faster hook, brand early, captions for sound-off viewing and versions for each platform's shape. TV ads follow broadcast lengths and technical specifications.",
      },
      {
        question: "Can you make several versions for A/B testing?",
        answer:
          "Yes. We plan alternative openings, lengths and calls to action into the shoot so you can test which performs best.",
      },
      {
        question: "Do you also run the ads?",
        answer:
          "Our marketing team can plan and manage the campaign, or we can deliver files ready for your media agency.",
      },
    ],
    related: ["social-media-video", "tv-commercials", "product-films"],
    image: img("digital-commercials"),
    seoTitle: "Digital Commercial & Online Ad Production | Birthgiver",
    seoDescription:
      "Digital commercials for YouTube, social and streaming, shot once and delivered in every format, from Birthgiver's UK and India studios.",
  },
  {
    slug: "ai-video-production",
    title: "AI Video Production",
    short: "AI Video Production",
    summary:
      "AI-assisted ads and brand videos: AI where it saves time and money, real filming where it earns trust.",
    heroHeading: "AI video, made by filmmakers.",
    heroText:
      "AI-assisted commercials, brand films and social video for the UK and India, with the creative, production and compliance judgement of a film company.",
    intro: [
      "AI video tools can now create environments, previsualise a whole commercial, version one ad into many languages and formats, and generate shots that would be too costly to film. What they can't do on their own is decide what the idea should be, which shots must be real, or whether the ad will mislead anyone.",
      "We use AI where it adds speed, scale or something impossible to film, and we film real people, products and places where trust matters. Every project is planned as one production, so AI shots and live-action footage match in look, sound and story.",
      "Because the rules are tightening, we also plan for disclosure from the start. In India, ASCI's guidelines on synthetically generated content in ads apply from late December 2026, and in the UK every ad must still meet the CAP and BCAP codes. We flag which shots may need a label before anything is made.",
    ],
    capabilities: [
      {
        title: "AI previsualisation",
        text: "Animatics and moving storyboards generated from the script, so you can see the ad before you commit to a shoot.",
      },
      {
        title: "Hybrid AI and live action",
        text: "Real talent and real products filmed for the moments that need trust, with AI-generated environments, transitions or effects around them.",
      },
      {
        title: "AI-generated scenes",
        text: "Settings, worlds and visual effects created with AI tools where filming would be impossible or too expensive.",
      },
      {
        title: "Versioning at scale",
        text: "One master ad adapted into lengths, formats, cut-downs and languages for each market and platform.",
      },
      {
        title: "Voice and localisation",
        text: "Translation, subtitles and voice versions, with consent in place for any voice or likeness that is replicated.",
      },
      {
        title: "Disclosure and rights checks",
        text: "Each AI shot reviewed for labelling under ASCI and UK ad rules, and for the rights in the tools and assets used.",
      },
    ],
    deliverables: [
      "Creative concept and script",
      "AI animatic or previsualisation",
      "Hero AI or hybrid commercial",
      "Cut-downs in 16:9, 1:1, 4:5 and 9:16",
      "Language and market versions",
      "Shot list of AI content, with labelling notes",
    ],
    faqs: [
      {
        question: "What is AI video production?",
        answer:
          "It is making video with generative AI tools for some or all of the images, sound or voice, alongside the usual stages of idea, script, edit and delivery. In practice most strong AI ads are hybrid: AI for scenes, effects and versions, with real filming for people and products.",
      },
      {
        question: "Can you make a fully AI-generated TV commercial?",
        answer:
          "Yes, where the idea suits it, for example stylised, fantastical or concept-led ads. Where an ad depends on a real person, a real product demonstration or a testimonial, we recommend filming those moments for real, because audiences trust them more and the ad rules are stricter.",
      },
      {
        question: "Do AI-generated ads need to be labelled?",
        answer:
          "In India, ASCI's guidelines require a label when synthetic content could materially influence a consumer's decision, such as AI influencers, digital replicas of real people or products that don't exist yet. Routine edits, decorative backgrounds and obvious fantasy don't need one. In the UK, ads must not mislead under the CAP and BCAP codes, whatever tools are used. This is not legal advice; we flag shots for your legal team to review.",
      },
      {
        question: "Is AI video cheaper than a traditional shoot?",
        answer:
          "It can be, especially for previsualisation, environments that would be costly to build or travel to, and versioning one ad into many. It does not remove the need for creative, direction, editing, sound and approvals, and fully AI ads can take many rounds to reach broadcast quality. We'll recommend the mix that gives the best result for your budget.",
      },
      {
        question: "Who owns AI-generated footage?",
        answer:
          "Ownership depends on the tools used, their licence terms and the law where the ad runs. We agree the tools and the rights position with you before production and avoid using real people's likeness, voices or copyrighted material without permission.",
      },
      {
        question: "Do you make AI videos for brands in India and the UK?",
        answer:
          "Yes. We work from London and across India, so one team can create the idea, produce the AI and live-action elements and deliver versions for both markets.",
      },
    ],
    related: ["tv-commercials", "digital-commercials", "social-media-video"],
    image: "/services/video/visual-effects.jpg",
    heroVideo: "/services/video/visual-effects.mp4",
    ctaTopic: "AI video",
    seoTitle: "AI Video Production Company UK & India | Birthgiver",
    seoDescription:
      "AI video production for brands in the UK and India: AI-assisted and hybrid commercials, AI previsualisation, versioning and labelling checks.",
  },
  {
    slug: "brand-films",
    title: "Brand Film Production",
    short: "Brand Films",
    summary: "Films that show who a brand is and why people should care.",
    heroHeading: "Films that give your brand a story worth sharing.",
    heroText:
      "Brand films that capture what you stand for, made with the craft of a feature and the focus of a campaign.",
    intro: [
      "A brand film isn't an advert for one product. It shows what your company believes, how it works and why it matters, so customers, partners and future staff feel it.",
      "We find the story in your business, then film it with real people, real places and cinematic care.",
    ],
    capabilities: [
      {
        title: "Story development",
        text: "Workshops and interviews to find the story only your brand can tell.",
      },
      {
        title: "Documentary-style filming",
        text: "Real people and real moments, shot with a cinematic eye.",
      },
      {
        title: "Scripted brand stories",
        text: "Written, cast and directed narratives when the idea needs it.",
      },
      {
        title: "Interviews",
        text: "Founders, teams and customers, lit and framed to look their best.",
      },
      {
        title: "Music and sound",
        text: "Licensed or original music, mixed to carry the emotion.",
      },
      {
        title: "Cut-downs",
        text: "Shorter edits for your website, events, recruitment and social.",
      },
    ],
    deliverables: [
      "Hero brand film",
      "Short versions for web and social",
      "Interview and b-roll selects",
      "Stills from the shoot",
      "Subtitled versions",
    ],
    faqs: [
      {
        question: "How long should a brand film be?",
        answer:
          "Usually one to three minutes for the hero film, with 15 to 60-second versions for social. We'll recommend a length based on where it will be shown.",
      },
      {
        question: "Do we need a script?",
        answer:
          "Not always. Many brand films are built from interviews and real moments. We plan the questions and the shots so the story comes together in the edit.",
      },
      {
        question: "Can a brand film be used for recruitment?",
        answer:
          "Yes. We often cut a separate version focused on culture and people for careers pages and recruitment campaigns.",
      },
    ],
    related: ["corporate-films", "documentaries", "social-media-video"],
    image: img("brand-films"),
    legacy: "brand-films",
    seoTitle: "Brand Film Production UK & India | Birthgiver",
    seoDescription:
      "Brand films that show what your company stands for: story development, filming, interviews, music and edits for web, events and social.",
  },
  {
    slug: "corporate-films",
    title: "Corporate Film Production",
    short: "Corporate Films",
    summary:
      "Clear, professional films for training, internal comms, safety and investors.",
    heroHeading: "Corporate films people actually watch to the end.",
    heroText:
      "Training, safety, internal communications and investor films that explain clearly and look professional.",
    intro: [
      "Corporate films have a job to do: explain a process, keep people safe, share news or win support. We make them clear, accurate and engaging enough that people pay attention.",
      "We work with your subject experts to get the facts right, then script, film and edit to a standard that reflects well on your organisation.",
    ],
    capabilities: [
      {
        title: "Training and how-to",
        text: "Step-by-step films that make processes easy to follow.",
      },
      {
        title: "Health and safety",
        text: "Safety films that are memorable and clear about the risks.",
      },
      {
        title: "Internal communications",
        text: "Leadership messages, change programmes and company updates.",
      },
      {
        title: "Investor and annual films",
        text: "Results, strategy and milestones told with confidence.",
      },
      {
        title: "Vox pops and interviews",
        text: "Staff and customer voices filmed quickly and naturally.",
      },
      {
        title: "Graphics and animation",
        text: "Data, diagrams and processes made visual.",
      },
    ],
    deliverables: [
      "Final film and chaptered versions",
      "Subtitles and translated versions",
      "Formats for intranet, LMS and events",
      "Short clips for internal channels",
    ],
    faqs: [
      {
        question: "Can you film at our offices or sites?",
        answer:
          "Yes. We regularly film at offices, factories and other working sites, and we follow your site safety rules.",
      },
      {
        question: "Can you make versions in different languages?",
        answer:
          "Yes. We can add subtitles or voice-overs in other languages, including English and Hindi.",
      },
      {
        question:
          "We need a film approved by several teams. How do you handle reviews?",
        answer:
          "We agree the review stages up front and share drafts online for comments, so legal, HR and leadership can sign off without delays.",
      },
    ],
    related: ["brand-films", "event-films", "documentaries"],
    image: img("corporate-films"),
    legacy: "corporate-video",
    seoTitle: "Corporate Video Production UK & India | Birthgiver",
    seoDescription:
      "Corporate films for training, safety, internal comms and investors, scripted, filmed and edited by Birthgiver in the UK and India.",
  },
  {
    slug: "product-films",
    title: "Product Film Production",
    short: "Product Films",
    summary: "Products filmed so people can see, feel and want them.",
    heroHeading: "Make your product the hero of every frame.",
    heroText:
      "Product films, demos and launch videos that show off design, detail and what the product does for people.",
    intro: [
      "A great product film makes people want to hold the thing. We use lighting, macro detail, motion and real-life use to show how a product looks and why it's better.",
      "We film in studio for controlled hero shots and on location to show the product in real life.",
    ],
    capabilities: [
      {
        title: "Studio hero shots",
        text: "Controlled lighting, macro detail and motion-control style moves.",
      },
      {
        title: "Lifestyle filming",
        text: "The product in use, with real people in real settings.",
      },
      {
        title: "Demos and explainers",
        text: "Features and benefits shown clearly, step by step.",
      },
      {
        title: "Launch films",
        text: "Reveal films for launches, events and pre-orders.",
      },
      {
        title: "3D and motion graphics",
        text: "Animated callouts and visuals for features cameras can't show.",
      },
      {
        title: "Ecommerce video",
        text: "Short loops and clips for product pages and marketplaces.",
      },
    ],
    deliverables: [
      "Hero product film",
      "Feature and demo clips",
      "Product-page loops",
      "Social versions in every shape",
      "Stills from the shoot",
    ],
    faqs: [
      {
        question: "Do you need the final product to film it?",
        answer:
          "Ideally yes, for close-ups. If it isn't ready, we can film prototypes and use 3D or motion graphics for details.",
      },
      {
        question: "Can you make videos for our ecommerce listings?",
        answer:
          "Yes. We deliver short clips and loops sized for your own site and for marketplace product pages.",
      },
    ],
    related: ["tv-commercials", "digital-commercials", "social-media-video"],
    image: img("product-films"),
    seoTitle: "Product Video Production UK & India | Birthgiver",
    seoDescription:
      "Product films, demos and launch videos with studio hero shots and lifestyle filming, from Birthgiver's UK and India studios.",
  },
  {
    slug: "documentaries",
    title: "Documentary Production",
    short: "Documentaries",
    summary: "True stories told with patience, access and cinematic craft.",
    heroHeading: "True stories, told with care.",
    heroText:
      "Documentaries and branded documentary series, from research and access to filming, edit and delivery.",
    intro: [
      "Documentary is about earning trust and finding the story as it happens. We research carefully, build relationships with contributors and film with patience.",
      "We make documentaries for brands, organisations and broadcasters, from short web films to longer pieces.",
    ],
    capabilities: [
      {
        title: "Research and development",
        text: "Finding the story, the contributors and the angle.",
      },
      {
        title: "Access and contributors",
        text: "Building trust with the people at the heart of the film.",
      },
      {
        title: "Observational filming",
        text: "Small, unobtrusive crews that capture real moments.",
      },
      {
        title: "Interviews",
        text: "Thoughtful, well-lit interviews that let people speak openly.",
      },
      {
        title: "Archive and graphics",
        text: "Archive footage, maps and data woven into the story.",
      },
      {
        title: "Story-led editing",
        text: "Editors who shape hours of footage into a gripping film.",
      },
    ],
    deliverables: [
      "Finished documentary or series",
      "Trailer and teasers",
      "Social clips",
      "Subtitled versions",
    ],
    faqs: [
      {
        question: "How long does a documentary take?",
        answer:
          "It depends on the story. A short branded documentary can take six to ten weeks; longer projects are planned in stages.",
      },
      {
        question: "Do you make branded documentaries?",
        answer:
          "Yes. A branded documentary tells a true story connected to your brand without feeling like an advert.",
      },
    ],
    related: ["brand-films", "short-films", "corporate-films"],
    image: img("documentaries"),
    legacy: "documentaries",
    seoTitle: "Documentary Production UK & India | Birthgiver",
    seoDescription:
      "Documentary and branded documentary production: research, access, filming, interviews and story-led editing from Birthgiver.",
  },
  {
    slug: "music-videos",
    title: "Music Video Production",
    short: "Music Videos",
    summary: "Music videos with a strong visual idea and the craft to match.",
    heroHeading: "Visuals as bold as the track.",
    heroText:
      "Music videos for artists and labels, from treatment and styling to performance shoots, narrative and finishing.",
    intro: [
      "A music video lives or dies on its idea. We start with the track and the artist, write a treatment with a clear look, then shoot and grade it to stand out.",
      "We cover performance, narrative and concept videos, plus the vertical edits artists need for release.",
    ],
    capabilities: [
      {
        title: "Treatments",
        text: "A clear visual idea, references and look before anything is booked.",
      },
      {
        title: "Performance shoots",
        text: "Artists and bands filmed with energy and rhythm.",
      },
      {
        title: "Narrative videos",
        text: "Short stories cast, directed and shot to the track.",
      },
      {
        title: "Styling and art direction",
        text: "Wardrobe, sets and colour that build the look.",
      },
      {
        title: "Grading and effects",
        text: "A distinctive grade and VFX where the idea needs it.",
      },
      {
        title: "Release content",
        text: "Vertical edits, teasers and lyric clips for launch.",
      },
    ],
    deliverables: [
      "Final music video",
      "Teasers and trailers",
      "Vertical edits for social",
      "Stills and behind-the-scenes",
    ],
    faqs: [
      {
        question: "Can you work to a small budget?",
        answer:
          "Yes. A strong idea matters more than a big budget. We'll shape the treatment to what's achievable.",
      },
      {
        question: "Do you shoot release content too?",
        answer:
          "Yes. We plan vertical edits, teasers and behind-the-scenes clips into the same shoot.",
      },
    ],
    related: ["short-films", "social-media-video", "event-films"],
    image: img("music-videos"),
    seoTitle: "Music Video Production UK & India | Birthgiver",
    seoDescription:
      "Music video production for artists and labels: treatments, performance and narrative shoots, grading and release content.",
  },
  {
    slug: "short-films",
    title: "Short Film Production",
    short: "Short Films",
    summary: "Short films with big ambition, from script to festival.",
    heroHeading: "Short films with something to say.",
    heroText:
      "We develop and produce short films, from script and casting to shoot, post-production and festival delivery.",
    intro: [
      "Short films are where new voices and ideas get noticed. We help writers, directors and brands turn a strong script into a finished film that's ready for festivals and audiences.",
      "Our team covers development, production and post, and our marketing team can help with festival strategy and release.",
    ],
    capabilities: [
      {
        title: "Script development",
        text: "Notes, rewrites and polish until the story is tight.",
      },
      {
        title: "Producing",
        text: "Budgets, schedules, crew and locations handled for you.",
      },
      {
        title: "Casting",
        text: "Actors cast for the role, with auditions and chemistry reads.",
      },
      {
        title: "Production",
        text: "Cinema cameras, lighting and an experienced crew.",
      },
      {
        title: "Post-production",
        text: "Edit, colour, sound design, mix and music.",
      },
      {
        title: "Festival delivery",
        text: "Festival masters, subtitles, trailers and posters.",
      },
    ],
    deliverables: [
      "Finished short film",
      "Festival DCP and screener files",
      "Trailer and teaser",
      "Poster and key art",
      "Subtitled versions",
    ],
    faqs: [
      {
        question: "Do you produce other people's scripts?",
        answer:
          "Yes. We work with writers and directors to produce their films, as well as developing our own.",
      },
      {
        question: "Can you help with festivals?",
        answer:
          "Yes. We prepare festival deliverables and our marketing team can help plan your festival strategy.",
      },
    ],
    related: ["feature-films", "music-videos", "documentaries"],
    image: img("short-films"),
    seoTitle: "Short Film Production UK & India | Birthgiver",
    seoDescription:
      "Short film production from script development and casting to shoot, post and festival delivery, with Birthgiver in the UK and India.",
  },
  {
    slug: "feature-films",
    title: "Feature Film Production",
    short: "Feature Films",
    summary: "Feature film development and production support.",
    heroHeading: "Stories big enough for the big screen.",
    heroText:
      "Development, production and post-production support for feature films in the UK and India.",
    intro: [
      "Feature films need careful development, solid planning and a team that can hold a long production together. We support projects from development through to post.",
      "Whether you need a full production partner or specific services such as crew, post or VFX, we'll shape our involvement around your film.",
    ],
    capabilities: [
      {
        title: "Development",
        text: "Script development, lookbooks and pitch materials.",
      },
      {
        title: "Production planning",
        text: "Breakdowns, schedules and budgets.",
      },
      {
        title: "Crew and equipment",
        text: "Experienced crews and cinema camera packages.",
      },
      {
        title: "Locations in the UK and India",
        text: "Scouting and permits in both countries.",
      },
      {
        title: "Post-production",
        text: "Edit, grade, sound and VFX.",
      },
      {
        title: "Marketing materials",
        text: "Trailers, key art and festival strategy.",
      },
    ],
    deliverables: [
      "Development materials",
      "Production services",
      "Post-production and VFX",
      "Trailers and key art",
    ],
    faqs: [
      {
        question: "Do you co-produce or provide services?",
        answer:
          "Both. Tell us about your film and we'll suggest the right way to work together.",
      },
      {
        question: "Can you help with shooting in India?",
        answer:
          "Yes. With a studio in New Delhi, we can help with locations, crew and logistics in India.",
      },
    ],
    related: ["short-films", "documentaries", "music-videos"],
    image: img("feature-films"),
    seoTitle: "Feature Film Production Support UK & India | Birthgiver",
    seoDescription:
      "Feature film development, production and post-production support in the UK and India from Birthgiver Film Productions.",
  },
  {
    slug: "event-films",
    title: "Event Film Production",
    short: "Event Films",
    summary: "Events captured so the people who missed them wish they hadn't.",
    heroHeading: "Make your event last longer than the night.",
    heroText:
      "Event films, highlight reels and live content for launches, conferences, screenings and brand experiences.",
    intro: [
      "An event is over in hours, but a great film keeps it working for months. We capture the atmosphere, the speakers and the people, then cut films for sponsors, social and next year's ticket sales.",
      "We can also turn around same-day clips so you can post while the event is still happening.",
    ],
    capabilities: [
      {
        title: "Highlight films",
        text: "The energy of the day in a short, shareable film.",
      },
      {
        title: "Multi-camera coverage",
        text: "Talks, panels and performances filmed from several angles.",
      },
      {
        title: "Interviews on the day",
        text: "Guests, speakers and partners on camera.",
      },
      {
        title: "Same-day edits",
        text: "Quick clips for social while the event is live.",
      },
      {
        title: "Photography",
        text: "Event stills alongside the film.",
      },
      {
        title: "Sponsor content",
        text: "Cuts that show partners what they got.",
      },
    ],
    deliverables: [
      "Highlight film",
      "Full talk and session recordings",
      "Same-day social clips",
      "Interview clips",
      "Event photography",
    ],
    faqs: [
      {
        question: "Can you deliver clips during the event?",
        answer:
          "Yes. With an editor on site we can deliver short clips for social within hours.",
      },
      {
        question: "Do you film events outside London and Delhi?",
        answer:
          "Yes. We travel across the UK and India, and further when needed.",
      },
    ],
    related: ["corporate-films", "social-media-video", "brand-films"],
    image: img("event-films"),
    seoTitle: "Event Videography & Event Films UK & India | Birthgiver",
    seoDescription:
      "Event films, highlight reels, multi-camera coverage and same-day social clips for launches, conferences and brand experiences.",
  },
  {
    slug: "social-media-video",
    title: "Social Media Video Production",
    short: "Social Media Video",
    summary: "Vertical-first content made for how people scroll.",
    heroHeading: "Content made for the scroll.",
    heroText:
      "Vertical-first video for Instagram, TikTok, YouTube Shorts and LinkedIn: series, creator content and campaign assets.",
    intro: [
      "Social video has its own rules: vertical, fast, native to each platform and made in volume. We plan content series and shoot days that produce weeks of posts.",
      "Our marketing team can plan the calendar and track what works, so each round of content gets better.",
    ],
    capabilities: [
      {
        title: "Content series",
        text: "Repeatable formats your audience comes back for.",
      },
      {
        title: "Batch shoot days",
        text: "Many posts filmed in one efficient day.",
      },
      {
        title: "Creator and influencer content",
        text: "Shot with creators, or in a natural creator style.",
      },
      {
        title: "Vertical editing",
        text: "Hooks, captions, sound and pacing for each platform.",
      },
      {
        title: "Vox pops and street interviews",
        text: "Quick, real reactions that feel native to social.",
      },
      {
        title: "Strategy and reporting",
        text: "Planning and analysis with our marketing team.",
      },
    ],
    deliverables: [
      "Reels, Shorts and TikToks",
      "Captioned versions",
      "Thumbnails and covers",
      "Content calendar on request",
    ],
    faqs: [
      {
        question: "How many videos can you make in a shoot day?",
        answer:
          "It depends on the formats, but a well-planned day usually produces several weeks of posts.",
      },
      {
        question: "Can you manage our social channels?",
        answer:
          "Our marketing team can plan, post and report on your channels. See Marketing & Brand Growth.",
      },
    ],
    related: ["digital-commercials", "event-films", "product-films"],
    image: img("social-media-video"),
    legacy: "social-media-video",
    seoTitle: "Social Media Video Production UK & India | Birthgiver",
    seoDescription:
      "Vertical-first social video for Instagram, TikTok, YouTube Shorts and LinkedIn: series, creator content, vox pops and campaign assets.",
  },
];

/* ------------------------------------------------------------------ */
/* Categories                                                          */
/* ------------------------------------------------------------------ */

export const serviceCategories: ServiceCategory[] = [
  {
    slug: "film-video-production",
    title: "End-to-End Film Production",
    short: "Film Production",
    summary:
      "Commercials, brand films and social video, from first idea and pre-production to shoot, post and delivery.",
    heroHeading: "Films that move people and grow brands.",
    heroText:
      "Commercials, brand and corporate films, documentaries, music videos and social content, produced end to end from our studios in London and New Delhi.",
    intro: [
      "Every film starts with a reason to exist: something to sell, explain or make people feel. We find that reason first, then bring the craft to tell it well.",
      "Choose the kind of film you need below, or talk to us and we'll recommend the right approach.",
    ],
    href: "/services/film-video-production",
    built: true,
    image: img("category"),
    heroVideo: "/services/film-production-hero.mp4",
    subs: filmVideoSubs,
    why: studioWhy,
    faqs: [
      {
        question: "What kinds of films do you make?",
        answer:
          "TV and digital commercials, brand and corporate films, product films, documentaries, music videos, short and feature films, event films and social media content.",
      },
      {
        question: "Where do you film?",
        answer:
          "We have studios in London and New Delhi and film on location across the UK, India and beyond.",
      },
      {
        question: "How much does a film cost?",
        answer:
          "It depends on length, crew, locations, cast and post-production. Tell us your goal and budget and we'll show you what's possible.",
      },
    ],
    seoTitle: "Film & Video Production Company UK & India | Birthgiver",
    seoDescription:
      "Film and video production in the UK and India: TV and digital commercials, brand, corporate and product films, documentaries and social video.",
  },
  {
    slug: "creative-development",
    title: "Creative Development & Pre-Production",
    short: "Creative & Pre-Production",
    summary: "Concepts, scripts, storyboards, casting and planning.",
    heroHeading: "Great films are made before the cameras roll.",
    heroText:
      "Concepts, scripts, storyboards, casting, locations and production planning, so every shoot day is ready to go.",
    intro: [
      "Most of a film's quality is decided in pre-production. A clear idea, a tight script and a solid plan are what make the shoot run well and the final film land.",
      "We can take on the whole of pre-production for a film we're making, or help with one stage, such as a script or a casting, for your own production.",
    ],
    href: "/services/creative-development",
    built: true,
    heroVideo: "/services/video/creative-development.mp4",
    parent: "film-video-production",
    image: card("principal-photography"),
    subs: creativeSubs,
    why: studioWhy,
    introTitle: "Get the idea and the plan right first.",
    gridEyebrow: "What we do",
    gridTitle: "Pre-production services",
    process: filmProcess,
    ctaTopic: "next film",
    workKind: "film",
    faqs: [
      {
        question: "What does pre-production include?",
        answer:
          "Concept development, scriptwriting, storyboards, casting, location scouting, budgets, schedules and crew planning: everything that happens before the shoot.",
      },
      {
        question: "Can you help with just one part of pre-production?",
        answer:
          "Yes. We can write a script, run a casting or scout locations for your own production, without making the whole film.",
      },
      {
        question: "How long does pre-production take?",
        answer:
          "For a commercial it's often two to four weeks. Longer films need more time. We'll give you a schedule at the start.",
      },
    ],
    seoTitle: "Creative & Pre-Production Services UK & India | Birthgiver",
    seoDescription:
      "Creative development and pre-production for film and video: concepts, scripts, storyboards, casting, locations and production planning.",
  },
  {
    slug: "production-services",
    title: "Production Services",
    short: "Production Services",
    summary: "Direction, cinematography, crew, studio and location filming.",
    heroHeading: "Everything you need on the shoot day.",
    heroText:
      "Directors, cinematographers, crews, studios and location shoots across the UK and India, for our films or yours.",
    intro: [
      "Production is where the plan becomes footage. We bring the director, camera, lighting, sound, art and production teams, and run the shoot so it stays on time and on budget.",
      "We produce our own films end to end, and we also provide crew and production services to agencies and production companies filming in the UK and India.",
    ],
    href: "/services/production-services",
    built: true,
    heroVideo: "/services/video/production-services.mp4",
    parent: "film-video-production",
    image: still("production-parent"),
    subs: productionSubs,
    why: studioWhy,
    introTitle: "The right team, in the right place.",
    gridEyebrow: "What we do",
    gridTitle: "Production services",
    process: filmProcess,
    ctaTopic: "shoot",
    workKind: "film",
    faqs: [
      {
        question: "Do you provide production services for other companies?",
        answer:
          "Yes. We provide crew, studios, locations and full production management for agencies and production companies in the UK and India.",
      },
      {
        question: "Where do you film?",
        answer:
          "We have studios in London and New Delhi and film on location across the UK and India, and further afield when a project needs it.",
      },
      {
        question:
          "Can you film in a studio and on location in the same project?",
        answer:
          "Yes. Many projects combine both, and we plan the schedule so the crew moves efficiently between them.",
      },
    ],
    seoTitle: "Film Production Services & Crew UK & India | Birthgiver",
    seoDescription:
      "Production services in the UK and India: directors, cinematography, camera and lighting, crews, studio, green screen and location filming.",
  },
  {
    slug: "post-production",
    title: "Post-Production & VFX",
    short: "Post-Production & VFX",
    summary: "Editing, colour, sound, VFX, motion graphics and animation.",
    heroHeading: "Where footage becomes a finished film.",
    heroText:
      "Editing, colour grading, sound, visual effects, motion graphics, animation and delivery, all under one roof.",
    intro: [
      "Post-production shapes how a film feels. The edit sets the rhythm, colour sets the mood, sound brings it to life and graphics and effects add what couldn't be filmed.",
      "We finish films we've shot and footage you bring to us, and deliver every version you need for broadcast, cinema, web and social.",
    ],
    href: "/services/post-production",
    built: true,
    heroVideo: "/services/video/post-production.mp4",
    parent: "film-video-production",
    image: card("festival-strategy"),
    subs: postSubs,
    why: studioWhy,
    introTitle: "The finishing touches that make the film.",
    gridEyebrow: "What we do",
    gridTitle: "Post-production services",
    process: postProcess,
    processHeading: ["From footage to", "final master."],
    ctaTopic: "edit",
    workKind: "film",
    faqs: [
      {
        question: "Can you finish footage shot by another team?",
        answer:
          "Yes. Send us the footage and we can edit, grade, mix and deliver it, or just handle one stage such as the grade or the sound.",
      },
      {
        question: "How long does post-production take?",
        answer:
          "A short commercial can take one to three weeks; longer films take more. It depends on the edit, effects and number of versions.",
      },
      {
        question: "Do you create versions for social media?",
        answer:
          "Yes. We deliver cut-downs in vertical, square and widescreen formats, with subtitles for sound-off viewing.",
      },
    ],
    seoTitle: "Post-Production & VFX Studio UK & India | Birthgiver",
    seoDescription:
      "Post-production in the UK and India: editing, colour grading, sound design, visual effects, motion graphics, animation and delivery.",
  },
  {
    slug: "digital-solutions",
    title: "Software, Websites & AI",
    short: "Software & AI",
    summary: "Websites, ecommerce, apps, custom software, AI and automation.",
    heroHeading: "Websites, apps and software that work as hard as you do.",
    heroText:
      "Websites, ecommerce, mobile apps, web applications and custom software, designed and built for performance, security and growth.",
    intro: [
      "We design and build digital products that help businesses sell, serve customers and run more smoothly, from brand websites to complex web applications.",
      "Working alongside our film and marketing teams, we can launch your product with the video, content and campaigns to match.",
    ],
    href: "/services/digital-solutions",
    built: true,
    image: "/services/software-development-hero.jpg",
    heroVideo: "/services/software-development-hero.mp4",
    subs: digitalSubs,
    why: [
      {
        title: "Design and build in one team",
        text: "Designers and developers work together from the first sketch to launch, so nothing gets lost in hand-over.",
      },
      {
        title: "Built for performance",
        text: "Fast, secure and accessible by default, with search and analytics set up from day one.",
      },
      {
        title: "Content ready for launch",
        text: "Our film and marketing teams can make the video, photography and campaigns your launch needs.",
      },
      {
        title: "UK and India",
        text: "Teams in London and New Delhi, working with businesses in both markets.",
      },
    ],
    introTitle: "Digital products built around your business.",
    gridEyebrow: "What we build",
    gridTitle: "Software, websites & AI",
    process: digitalProcess,
    processHeading: ["From idea to", "launch and beyond."],
    whyHeading: "A technology partner, not a supplier.",
    ctaTopic: "project",
    workKind: "showcase",
    showcase: softwareCategories,
    faqs: [
      ...softwareFaqs,
      {
        question: "Do you provide support after launch?",
        answer:
          "Yes. We offer maintenance, updates and improvements after launch, on a plan that suits you.",
      },
    ],
    seoTitle: "Website, App & Software Development UK & India | Birthgiver",
    seoDescription:
      "Websites, ecommerce, mobile apps, web applications, custom software and UI/UX design for businesses in the UK and India.",
  },
  {
    slug: "marketing-strategy",
    title: "Marketing Strategy",
    short: "Marketing Strategy",
    summary: "Brand strategy, social, content, performance and campaigns.",
    heroHeading: "Marketing that turns attention into growth.",
    heroText:
      "Brand strategy, digital and social marketing, content, performance campaigns and influencer marketing, powered by our own film studio.",
    intro: [
      "Good marketing needs a clear strategy and content people want to watch. We have both under one roof: strategists and marketers working next to directors, editors and designers.",
      "We plan where your brand should show up, make the content and run the campaigns, then measure what works and improve it.",
    ],
    href: "/services/marketing-strategy",
    built: true,
    image: "/services/marketing-strategy-hero.jpg",
    heroVideo: "/services/marketing-strategy-hero.mp4",
    subs: marketingSubs,
    why: [
      {
        title: "Strategy and production together",
        text: "The people who plan your marketing sit next to the people who make the content, so ideas move fast.",
      },
      {
        title: "Video-led",
        text: "Our own film studio makes the ads, social video and content that campaigns run on.",
      },
      {
        title: "Measured",
        text: "Clear goals and honest reports, so you know what your budget is doing.",
      },
      {
        title: "UK and India",
        text: "Campaigns for audiences in both markets, planned by teams who know them.",
      },
    ],
    introTitle: "Strategy and content, under one roof.",
    gridEyebrow: "What we do",
    gridTitle: "Marketing services",
    process: marketingProcess,
    processHeading: ["From strategy to", "results."],
    whyHeading: "A growth partner, not a supplier.",
    ctaTopic: "brand",
    workKind: "showcase",
    showcase: marketingCategories,
    faqs: [
      ...marketingFaqs,
      {
        question: "Do you make the content for campaigns?",
        answer:
          "Yes. Our film studio, designers and writers make the videos, visuals and copy, so strategy and content stay connected.",
      },
    ],
    seoTitle: "Marketing & Brand Growth Agency UK & India | Birthgiver",
    seoDescription:
      "Brand strategy, digital marketing, social media, content, performance marketing and influencer campaigns in the UK and India.",
  },
];

export const builtCategories = () => serviceCategories.filter((c) => c.built);

export function getCategory(slug: string) {
  return serviceCategories.find((c) => c.slug === slug && c.built);
}

export function getSub(categorySlug: string, subSlug: string) {
  const category = getCategory(categorySlug);
  const sub = category?.subs.find((s) => s.slug === subSlug);
  return category && sub ? { category, sub } : null;
}

export const subHref = (categorySlug: string, subSlug: string) =>
  `/services/${categorySlug}/${subSlug}`;

/** New URL for an old /film-production/<slug> service page, if it moved. */
export function movedFilmService(oldSlug: string): string | null {
  for (const c of builtCategories()) {
    const sub = c.subs.find((s) => s.legacy === oldSlug);
    if (sub) return subHref(c.slug, sub.slug);
  }
  return null;
}

/** All permanent redirects from the old service URLs (used by next.config). */
export function serviceRedirects() {
  const out = [
    // Common guesses at page addresses, so visitors and old links land well.
    ...[
      ["/about", "/about-us"],
      ["/team", "/about-us"],
      ["/our-story", "/about-us"],
      ["/portfolio", "/projects"],
      ["/work", "/projects"],
      ["/our-work", "/projects"],
      ["/showreel", "/projects"],
      ["/contact-us", "/contact"],
      ["/journal", "/blog"],
      ["/career", "/careers"],
      ["/jobs", "/careers"],
    ].map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    })),
    {
      source: "/film-production",
      destination: "/services/film-video-production",
      permanent: true,
    },
    {
      source: "/software-development",
      destination: "/services/digital-solutions",
      permanent: true,
    },
    {
      source: "/marketing-strategy",
      destination: "/services/marketing-strategy",
      permanent: true,
    },
  ];
  for (const c of builtCategories())
    for (const s of c.subs)
      if (s.legacy)
        out.push({
          source: `/film-production/${s.legacy}`,
          destination: subHref(c.slug, s.slug),
          permanent: true,
        });
  return out;
}

/** Lightweight menu data for the header (keeps page copy out of the bundle). */
export type ServiceNavLink = { name: string; href: string };
export type ServiceNavItem = {
  slug: string;
  title: string;
  summary: string;
  href: string;
  image: string;
  groups: { title: string; href?: string; links: ServiceNavLink[] }[];
};

/** The three main categories, the way the menu shows them. */
export const topCategories = () =>
  serviceCategories.filter((c) => c.built && !c.parent);

/** Sections that sit inside a main category (Film's pre-production etc.). */
export const childCategories = (slug: string) =>
  serviceCategories.filter((c) => c.built && c.parent === slug);

export function serviceNav(): ServiceNavItem[] {
  return topCategories().map((c) => {
    const subLinks = (subs: SubService[]) =>
      subs.map((s) => ({ name: s.short, href: subHref(c.slug, s.slug) }));
    const byGroup = new Map<string, SubService[]>();
    for (const s of c.subs) {
      const g = s.group ?? c.gridTitle ?? "Films we make";
      byGroup.set(g, [...(byGroup.get(g) ?? []), s]);
    }
    const groups = [...byGroup].map(([title, subs]) => ({
      title,
      links: subLinks(subs),
    }));
    const children = childCategories(c.slug);
    if (children.length)
      groups.push({
        title: "Every stage, in-house",
        links: children.map((k) => ({ name: k.short, href: k.href })),
      });
    return {
      slug: c.slug,
      title: c.title,
      summary: c.summary,
      href: c.href,
      image: c.image,
      groups,
    };
  });
}

/** Sub-pages with a hero clip cut from our own films (public/services/video). */
const subVideos = new Set([
  "tv-commercials",
  "digital-commercials",
  "brand-films",
  "product-films",
  "music-videos",
  "social-media-video",
  "animation",
  "motion-graphics",
  "visual-effects",
]);
for (const c of serviceCategories)
  for (const s of c.subs)
    if (!s.heroVideo && subVideos.has(s.slug))
      s.heroVideo = `/services/video/${s.slug}.mp4`;
