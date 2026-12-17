import type { ProcessStep, SubService } from "@/data/services";

const card = (n: string) => `/services/cards/${n}.jpg`;
const still = (n: string) => `/services/stills/${n}.jpg`;

export const marketingProcess: ProcessStep[] = [
  {
    title: "Discovery",
    text: "Your business, audience, competitors and goals.",
  },
  {
    title: "Strategy",
    text: "Positioning, channels, budget and how we'll measure success.",
  },
  {
    title: "Creative",
    text: "Campaign ideas, messages and content plans.",
  },
  {
    title: "Production",
    text: "Films, photos, graphics and copy made in-house.",
  },
  {
    title: "Launch",
    text: "Campaigns live across the right channels.",
  },
  {
    title: "Optimise",
    text: "We watch the numbers and improve what's running.",
  },
  {
    title: "Report",
    text: "Clear reports on what worked and what's next.",
  },
];

/** Marketing & Brand Growth. Describes the work only: no invented
 * clients, results or numbers. */
export const marketingSubs: SubService[] = [
  {
    slug: "brand-strategy",
    title: "Brand Strategy",
    short: "Brand Strategy",
    ctaTopic: "brand",
    work: ["Branding"],
    summary: "A clear position, a strong story and a voice people remember.",
    heroHeading: "Know who you are. Show it everywhere.",
    heroText:
      "Positioning, messaging and brand stories that give every film, post and campaign a clear direction.",
    intro: [
      "A strong brand makes every piece of marketing work harder. We define who you're for, what makes you different and how you should sound, then turn it into guidelines your team can use.",
      "Because we make films, we also show how your brand should look and feel in motion.",
    ],
    capabilities: [
      {
        title: "Audience research",
        text: "Who your customers are and what they care about.",
      },
      {
        title: "Positioning",
        text: "What makes you different, in one clear idea.",
      },
      {
        title: "Messaging",
        text: "Key messages and a voice for every channel.",
      },
      {
        title: "Brand story",
        text: "The story behind the brand, ready to film and share.",
      },
      {
        title: "Visual identity",
        text: "Logo, colours and type, or a refresh of what you have.",
      },
      {
        title: "Brand in motion",
        text: "How your brand looks and moves on screen.",
      },
    ],
    deliverables: [
      "Brand strategy document",
      "Messaging guide",
      "Brand guidelines",
    ],
    faqs: [
      {
        question: "Do we need brand strategy before making a film?",
        answer:
          "It helps. A clear brand strategy means every film says the right thing in the right way. We can do a short version as part of a film project.",
      },
      {
        question: "Can you refresh our brand rather than start again?",
        answer:
          "Yes. Often a refresh of messaging and visuals is all a brand needs.",
      },
    ],
    related: [
      "content-marketing",
      "advertising-campaigns",
      "digital-marketing",
    ],
    image: still("brand-strategy"),
    seoTitle: "Brand Strategy Agency UK & India | Birthgiver",
    seoDescription:
      "Brand strategy in the UK and India: audience research, positioning, messaging, brand stories and guidelines, from Birthgiver.",
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing & SEO",
    short: "Digital Marketing",
    ctaTopic: "growth",
    work: ["Digital Marketing"],
    summary: "Get found online and turn visits into enquiries.",
    heroHeading: "Be found by the people looking for you.",
    heroText:
      "SEO, video SEO, email and conversion improvements that grow traffic and enquiries from your website.",
    intro: [
      "Digital marketing brings the right people to your website and gives them a reason to act. We improve how you rank in search, how your videos are found, and how well your pages convert.",
      "We plan everything around clear goals and report on progress in plain language.",
    ],
    capabilities: [
      {
        title: "Search engine optimisation",
        text: "Technical fixes, content and links that lift rankings.",
      },
      {
        title: "Video SEO",
        text: "Films optimised to be found on search and YouTube.",
      },
      {
        title: "Local SEO",
        text: "Visibility in the UK and Indian cities you serve.",
      },
      {
        title: "Email marketing",
        text: "Campaigns and automated journeys that nurture leads.",
      },
      {
        title: "Conversion optimisation",
        text: "Pages tested and improved to win more enquiries.",
      },
      {
        title: "Analytics",
        text: "Tracking set up so you know what's working.",
      },
    ],
    deliverables: ["SEO audit and plan", "Monthly reports", "Analytics set-up"],
    faqs: [
      {
        question: "How long does SEO take to work?",
        answer:
          "SEO builds over months, not days. Technical fixes can help quickly; content and links grow results over time.",
      },
      {
        question: "Can you help our films rank on YouTube?",
        answer:
          "Yes. We optimise titles, descriptions, thumbnails, chapters and captions so your films can be found.",
      },
    ],
    related: [
      "content-marketing",
      "performance-marketing",
      "social-media-marketing",
    ],
    image: card("sw-cloud-deployment"),
    seoTitle: "Digital Marketing & SEO Agency UK & India | Birthgiver",
    seoDescription:
      "Digital marketing and SEO in the UK and India: search, video SEO, local SEO, email and conversion optimisation, from Birthgiver.",
  },
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    short: "Social Media Marketing",
    ctaTopic: "socials",
    work: ["Digital Marketing"],
    summary: "Social channels that grow an audience and a community.",
    heroHeading: "Show up where your audience scrolls.",
    heroText:
      "Social strategy, content and community management for Instagram, YouTube, LinkedIn, TikTok and more.",
    intro: [
      "Social media works when it's consistent and native to each platform. We plan what to post, make the content in our studio and manage your channels day to day.",
      "Our film team makes short-form video that's built for social from the start, not cut down as an afterthought.",
    ],
    capabilities: [
      {
        title: "Social strategy",
        text: "Which platforms, what to post and why.",
      },
      {
        title: "Content calendars",
        text: "A clear plan for every week and month.",
      },
      {
        title: "Short-form video",
        text: "Reels, Shorts and stories made in our studio.",
      },
      {
        title: "Community management",
        text: "Replying, engaging and growing your audience.",
      },
      {
        title: "Paid social",
        text: "Ads that reach new audiences on social platforms.",
      },
      {
        title: "Reporting",
        text: "Monthly insight into what's growing.",
      },
    ],
    deliverables: [
      "Social strategy",
      "Content calendar",
      "Posts and short-form videos",
      "Monthly report",
    ],
    faqs: [
      {
        question: "Which social platforms do you manage?",
        answer:
          "We work across Instagram, YouTube, LinkedIn, TikTok, Facebook and X, and focus on the ones that matter for your audience.",
      },
      {
        question: "Do you make the content as well as post it?",
        answer:
          "Yes. We film, design and write the content, then schedule and manage it.",
      },
    ],
    related: [
      "influencer-campaigns",
      "content-marketing",
      "performance-marketing",
    ],
    image: still("social-media-marketing"),
    seoTitle: "Social Media Marketing Agency UK & India | Birthgiver",
    seoDescription:
      "Social media marketing in the UK and India: strategy, content calendars, short-form video, community management and paid social.",
  },
  {
    slug: "content-marketing",
    title: "Content Marketing & Production",
    short: "Content Marketing",
    ctaTopic: "content",
    work: ["Digital Marketing", "Branding"],
    summary: "Useful, engaging content that builds trust over time.",
    heroHeading: "Content worth watching, reading and sharing.",
    heroText:
      "Content strategy and production: video series, articles, interviews, photography and podcasts made in-house.",
    intro: [
      "Content marketing builds trust by being useful or entertaining before you ask for anything. We plan content around what your audience wants to know, then produce it in our studio.",
      "One shoot can become a hero film, a video series, social clips, photos and articles, so your budget goes further.",
    ],
    capabilities: [
      {
        title: "Content strategy",
        text: "Topics, formats and channels planned around your audience.",
      },
      {
        title: "Video series",
        text: "Episodic content that brings people back.",
      },
      {
        title: "Interviews and testimonials",
        text: "Real voices that build credibility.",
      },
      {
        title: "Articles and blogs",
        text: "Written content that ranks and informs.",
      },
      {
        title: "Photography",
        text: "Stills from shoots and dedicated photo sessions.",
      },
      {
        title: "Content repurposing",
        text: "One shoot turned into many pieces of content.",
      },
    ],
    deliverables: [
      "Content strategy",
      "Videos, photos and articles",
      "Publishing plan",
    ],
    faqs: [
      {
        question: "How do you make content go further?",
        answer:
          "We plan shoots so one day of filming produces a hero film, cut-downs, social clips, photos and quotes for articles.",
      },
      {
        question: "Can you write blog articles as well?",
        answer:
          "Yes. We write articles planned around search and your expertise.",
      },
    ],
    related: ["social-media-marketing", "digital-marketing", "brand-strategy"],
    image: still("content-marketing"),
    seoTitle: "Content Marketing & Production UK & India | Birthgiver",
    seoDescription:
      "Content marketing and production: strategy, video series, interviews, articles and photography made in-house in the UK and India.",
  },
  {
    slug: "performance-marketing",
    title: "Performance Marketing",
    short: "Performance Marketing",
    ctaTopic: "campaigns",
    work: ["Digital Marketing"],
    summary: "Paid campaigns measured by results.",
    heroHeading: "Ads that pay their way.",
    heroText:
      "Paid search, paid social and video ads, planned around your targets and improved week by week.",
    intro: [
      "Performance marketing is about measurable results: leads, sales and sign-ups. We set clear targets, track every step and move budget to what works.",
      "We make the ads too, so we can test new creative quickly instead of waiting on another team.",
    ],
    capabilities: [
      {
        title: "Paid search",
        text: "Google and Bing ads for people ready to buy.",
      },
      {
        title: "Paid social",
        text: "Meta, LinkedIn, TikTok and YouTube ads.",
      },
      {
        title: "Video ads",
        text: "Ad creative made in our studio and tested often.",
      },
      {
        title: "Conversion tracking",
        text: "Every lead and sale tracked back to its source.",
      },
      {
        title: "Landing pages",
        text: "Pages designed to turn clicks into customers.",
      },
      {
        title: "Testing and optimisation",
        text: "Budgets, audiences and creative improved over time.",
      },
    ],
    deliverables: [
      "Campaign plan and targets",
      "Ad creative",
      "Tracking set-up",
      "Weekly or monthly reports",
    ],
    faqs: [
      {
        question: "What budget do we need for paid ads?",
        answer:
          "It depends on your market and goals. We'll recommend a starting budget and scale it as results come in.",
      },
      {
        question: "Do you make the ad creative?",
        answer:
          "Yes. Our studio makes the videos and graphics, so we can test new ideas quickly.",
      },
    ],
    related: [
      "digital-marketing",
      "advertising-campaigns",
      "social-media-marketing",
    ],
    image: card("seo-video"),
    seoTitle: "Performance Marketing & Paid Ads UK & India | Birthgiver",
    seoDescription:
      "Performance marketing in the UK and India: paid search, paid social and video ads with tracking, landing pages and testing.",
  },
  {
    slug: "advertising-campaigns",
    title: "Advertising & Creative Campaigns",
    short: "Advertising Campaigns",
    ctaTopic: "campaign",
    work: ["Branding", "Digital Marketing"],
    summary: "Big ideas, made and launched across every channel.",
    heroHeading: "One idea. Every screen.",
    heroText:
      "Campaign ideas and advertising across TV, digital, social, outdoor and print, created and produced in-house.",
    intro: [
      "A great campaign starts with one strong idea that works everywhere. We develop the idea, make the films, photos and design, and plan where it runs.",
      "Having strategy, creative and production in one team means the idea stays intact from the first pitch to the final ad.",
    ],
    capabilities: [
      {
        title: "Campaign ideas",
        text: "Creative concepts built on a clear insight.",
      },
      {
        title: "TV and digital ads",
        text: "Commercials made by our film team.",
      },
      {
        title: "Key visuals",
        text: "Posters, key art and campaign photography.",
      },
      {
        title: "Outdoor and print",
        text: "Billboards, print ads and point of sale.",
      },
      {
        title: "Media planning",
        text: "The right channels for your audience and budget.",
      },
      {
        title: "Launch campaigns",
        text: "Product, brand and film launches.",
      },
    ],
    deliverables: [
      "Campaign concept",
      "Films, visuals and copy",
      "Media plan",
      "Assets for every channel",
    ],
    faqs: [
      {
        question: "Can you run a campaign from idea to launch?",
        answer:
          "Yes. We develop the idea, produce every asset and plan the launch, all in one team.",
      },
      {
        question: "Do you work with brands' existing agencies?",
        answer:
          "Yes. We can produce campaigns created by your agency, or create alongside them.",
      },
    ],
    related: [
      "brand-strategy",
      "performance-marketing",
      "influencer-campaigns",
    ],
    image: card("brand-campaign"),
    seoTitle: "Advertising & Creative Campaigns UK & India | Birthgiver",
    seoDescription:
      "Advertising and creative campaigns across TV, digital, social, outdoor and print, created and produced in-house by Birthgiver.",
  },
  {
    slug: "influencer-campaigns",
    title: "Influencer Campaigns",
    short: "Influencer Campaigns",
    ctaTopic: "campaign",
    work: ["Digital Marketing"],
    summary: "Creators who bring your brand to their audience.",
    heroHeading: "Let trusted voices tell your story.",
    heroText:
      "Influencer and creator campaigns in the UK and India: finding the right creators, briefing them and measuring the results.",
    intro: [
      "People trust people. Influencer campaigns put your brand in front of engaged audiences through creators they already follow.",
      "We find creators who fit your brand, manage briefs and approvals, and can film with them in our studio for higher-quality content.",
    ],
    capabilities: [
      {
        title: "Creator search",
        text: "Creators whose audience matches yours.",
      },
      {
        title: "Campaign planning",
        text: "Goals, briefs, timelines and budgets.",
      },
      {
        title: "Contracts and usage",
        text: "Clear agreements on content and rights.",
      },
      {
        title: "Studio content",
        text: "Creators filmed by our crew for a polished result.",
      },
      {
        title: "Paid amplification",
        text: "The best creator content boosted with ads.",
      },
      {
        title: "Reporting",
        text: "Reach, engagement and results tracked.",
      },
    ],
    deliverables: [
      "Creator shortlist",
      "Campaign briefs",
      "Creator content",
      "Campaign report",
    ],
    faqs: [
      {
        question: "How do you choose influencers?",
        answer:
          "We look at audience fit, engagement and content quality, not just follower numbers, and share a shortlist for you to approve.",
      },
      {
        question: "Can you run influencer campaigns in India and the UK?",
        answer: "Yes. We work with creators in both markets.",
      },
    ],
    related: [
      "social-media-marketing",
      "advertising-campaigns",
      "content-marketing",
    ],
    image: card("social-media"),
    seoTitle: "Influencer Marketing Campaigns UK & India | Birthgiver",
    seoDescription:
      "Influencer and creator campaigns in the UK and India: creator search, briefs, studio content, amplification and reporting.",
  },
];
