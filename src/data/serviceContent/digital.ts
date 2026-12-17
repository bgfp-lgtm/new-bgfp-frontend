import type { ProcessStep, SubService } from "@/data/services";

const card = (n: string) => `/services/cards/${n}.jpg`;
const still = (n: string) => `/services/stills/${n}.jpg`;

export const digitalProcess: ProcessStep[] = [
  {
    title: "Discovery",
    text: "We learn your business, users and goals, and agree what to build.",
  },
  {
    title: "Planning",
    text: "Scope, features, technology and a clear timeline.",
  },
  {
    title: "Design",
    text: "User flows, wireframes and visual design you approve.",
  },
  {
    title: "Build",
    text: "Development in short stages, with regular demos.",
  },
  {
    title: "Testing",
    text: "Checks for bugs, speed, security and accessibility.",
  },
  {
    title: "Launch",
    text: "Deployment, analytics and a smooth go-live.",
  },
  {
    title: "Support",
    text: "Updates, fixes and improvements after launch.",
  },
];

/** Digital & Technology Solutions. Describes the work only: no invented
 * clients, stats or results. */
export const digitalSubs: SubService[] = [
  {
    slug: "website-development",
    group: "Software & Websites",
    title: "Website Development",
    short: "Website Development",
    ctaTopic: "website",
    work: ["Websites"],
    summary: "Fast, beautiful websites that turn visitors into customers.",
    heroHeading: "Websites that look good and work hard.",
    heroText:
      "Brand and business websites designed and built for speed, search and conversion, with film and content ready for launch.",
    intro: [
      "Your website is often the first place people meet your brand. We design and build sites that load fast, rank well in search and make it easy for visitors to get in touch or buy.",
      "Because we also make films, your site can launch with video and photography that make it stand out.",
    ],
    capabilities: [
      {
        title: "Brand websites",
        text: "Sites that tell your story and show your work.",
      },
      {
        title: "Business websites",
        text: "Clear sites that generate enquiries.",
      },
      {
        title: "Content management",
        text: "Edit pages, posts and images yourself.",
      },
      {
        title: "Technical SEO",
        text: "Structure, speed and markup built for search.",
      },
      {
        title: "Performance",
        text: "Fast loading on every device.",
      },
      {
        title: "Video-led design",
        text: "Film and motion built into the site.",
      },
    ],
    deliverables: [
      "Designs for key pages",
      "Responsive website",
      "Content management system",
      "Analytics and SEO set-up",
    ],
    faqs: [
      {
        question: "Can we update the website ourselves?",
        answer:
          "Yes. We build on a content management system so your team can edit pages, posts and images without a developer.",
      },
      {
        question: "Do you redesign existing websites?",
        answer:
          "Yes. We can redesign your current site, move your content across and keep your search rankings with proper redirects.",
      },
    ],
    related: ["ui-ux-design", "ecommerce", "web-applications"],
    image: card("sw-web-development"),
    seoTitle: "Website Development Company UK & India | Birthgiver",
    seoDescription:
      "Website design and development in the UK and India: fast, search-friendly brand and business websites with content management.",
  },
  {
    slug: "ecommerce",
    group: "Software & Websites",
    title: "Ecommerce Development",
    short: "Ecommerce",
    ctaTopic: "online store",
    work: ["Websites", "Digital Marketing"],
    summary: "Online shops built to sell.",
    heroHeading: "Online stores built to sell.",
    heroText:
      "Ecommerce websites with smooth checkout, product pages that convert and the integrations your business needs.",
    intro: [
      "A good online store makes buying easy. We design product pages, search and checkout around your customers, and connect the store to payments, stock and delivery.",
      "Pair the store with product films and photography from our studio for a launch that sells.",
    ],
    capabilities: [
      {
        title: "Store design and build",
        text: "Shops designed around your products and customers.",
      },
      {
        title: "Product pages",
        text: "Pages with images, video and clear details.",
      },
      {
        title: "Checkout and payments",
        text: "Simple, secure checkout with trusted payment providers.",
      },
      {
        title: "Integrations",
        text: "Stock, shipping, accounting and marketing tools.",
      },
      {
        title: "Store migration",
        text: "Moving products, customers and orders to a new platform.",
      },
      {
        title: "Product content",
        text: "Product films and photography from our studio.",
      },
    ],
    deliverables: [
      "Online store",
      "Payment and shipping set-up",
      "Admin training",
    ],
    faqs: [
      {
        question: "Which ecommerce platforms do you work with?",
        answer:
          "We recommend the platform that fits your products, budget and plans, from hosted platforms to fully custom stores.",
      },
      {
        question: "Can you sell in both the UK and India?",
        answer:
          "Yes. We can set up currencies, payments and shipping for both markets.",
      },
    ],
    related: ["website-development", "ui-ux-design", "mobile-apps"],
    image: card("sw-ecommerce"),
    seoTitle: "Ecommerce Website Development UK & India | Birthgiver",
    seoDescription:
      "Ecommerce website development: online stores with smooth checkout, payments, integrations and product content, in the UK and India.",
  },
  {
    slug: "custom-software",
    group: "Software & Websites",
    title: "Custom Software Development",
    short: "Custom Software",
    ctaTopic: "software",
    work: ["Enterprise & SaaS", "Automation", "AI / ML"],
    summary: "Software built around the way your business works.",
    heroHeading: "Software that fits your business.",
    heroText:
      "Custom systems, dashboards, integrations and automation, built around your processes instead of forcing you to change them.",
    intro: [
      "When off-the-shelf tools don't fit, custom software can. We build internal systems, dashboards and integrations that save time and remove manual work.",
      "We start by understanding how your team works today, then build in stages so you see progress early.",
    ],
    capabilities: [
      {
        title: "Business systems",
        text: "CRM, ERP and internal tools built for you.",
      },
      {
        title: "Dashboards",
        text: "Your data in one clear view.",
      },
      {
        title: "API integrations",
        text: "Your tools connected so data flows between them.",
      },
      {
        title: "Automation",
        text: "Repetitive tasks handled by software.",
      },
      {
        title: "Cloud deployment",
        text: "Secure, scalable hosting and infrastructure.",
      },
      {
        title: "Ongoing support",
        text: "Maintenance and improvements after launch.",
      },
    ],
    deliverables: [
      "Requirements and scope",
      "Working software in stages",
      "Documentation",
      "Support plan",
    ],
    faqs: [
      {
        question: "Do we own the code?",
        answer:
          "Yes. Once the project is paid for, the code and its intellectual property belong to you.",
      },
      {
        question: "Can you connect our existing tools?",
        answer:
          "Usually, yes. Most modern tools have APIs we can connect so data moves between them automatically.",
      },
    ],
    related: ["web-applications", "mobile-apps", "ui-ux-design"],
    image: card("sw-erp-crm"),
    seoTitle: "Custom Software Development UK & India | Birthgiver",
    seoDescription:
      "Custom software development: business systems, dashboards, API integrations and automation, built in the UK and India.",
  },
  {
    slug: "mobile-apps",
    group: "Software & Websites",
    title: "Mobile App Development",
    short: "Mobile Apps",
    ctaTopic: "app",
    work: ["Mobile Apps"],
    summary: "iOS and Android apps people enjoy using.",
    heroHeading: "Apps people come back to.",
    heroText:
      "iOS and Android apps designed for real users, from first idea to the app stores and beyond.",
    intro: [
      "A good app is simple, fast and useful. We design around what your users need to do, build for iOS and Android, and handle the app store launch.",
      "After launch, we keep improving the app based on how people use it.",
    ],
    capabilities: [
      {
        title: "iOS and Android",
        text: "Apps for both platforms, often from one codebase.",
      },
      {
        title: "App design",
        text: "Interfaces designed for small screens and thumbs.",
      },
      {
        title: "Backend and APIs",
        text: "Servers, databases and integrations behind the app.",
      },
      {
        title: "Push notifications",
        text: "Timely messages that bring users back.",
      },
      {
        title: "App store launch",
        text: "Listings, screenshots, preview videos and submission.",
      },
      {
        title: "Updates",
        text: "New features and fixes after launch.",
      },
    ],
    deliverables: [
      "App designs and prototype",
      "iOS and Android apps",
      "App store listings",
    ],
    faqs: [
      {
        question: "Do you build for both iPhone and Android?",
        answer:
          "Yes. We usually build both from one codebase, which keeps cost and timelines down.",
      },
      {
        question: "Can you make the app store preview video?",
        answer: "Yes. Our film team can make app previews and launch videos.",
      },
    ],
    related: ["ui-ux-design", "custom-software", "web-applications"],
    image: card("sw-mobile-app"),
    seoTitle: "Mobile App Development iOS & Android | Birthgiver",
    seoDescription:
      "Mobile app development for iOS and Android: design, build, backend and app store launch, from Birthgiver in the UK and India.",
  },
  {
    slug: "ui-ux-design",
    group: "Software & Websites",
    title: "UI/UX Design",
    short: "UI/UX Design",
    ctaTopic: "product",
    work: ["Websites", "Mobile Apps", "Enterprise & SaaS"],
    summary: "Interfaces that are clear, simple and good to look at.",
    heroHeading: "Design that makes things easy.",
    heroText:
      "User research, journeys, wireframes, prototypes and interface design for websites, apps and software.",
    intro: [
      "Good design removes friction. We study how people use your product, map the journeys that matter and design interfaces that make those journeys simple.",
      "You see clickable prototypes before anything is built, so decisions are made early and cheaply.",
    ],
    capabilities: [
      {
        title: "User research",
        text: "Understanding users, their needs and pain points.",
      },
      {
        title: "User journeys",
        text: "The key paths through your product mapped out.",
      },
      {
        title: "Wireframes",
        text: "Layouts tested before visual design.",
      },
      {
        title: "Interface design",
        text: "Visual design in your brand style.",
      },
      {
        title: "Prototypes",
        text: "Clickable prototypes to test and approve.",
      },
      {
        title: "Design systems",
        text: "Reusable components that keep products consistent.",
      },
    ],
    deliverables: [
      "User journeys",
      "Wireframes",
      "Interface designs",
      "Clickable prototype",
    ],
    faqs: [
      {
        question: "Can you redesign an existing product?",
        answer:
          "Yes. We review what works and what doesn't, then redesign the parts that matter most.",
      },
      {
        question: "Do you hand over designs to our own developers?",
        answer:
          "Yes. We provide organised design files and components your developers can build from.",
      },
    ],
    related: ["website-development", "mobile-apps", "web-applications"],
    image: card("sw-ui-ux"),
    seoTitle: "UI/UX Design Agency UK & India | Birthgiver",
    seoDescription:
      "UI and UX design for websites, apps and software: user research, journeys, wireframes, prototypes and design systems.",
  },
  {
    slug: "web-applications",
    group: "Software & Websites",
    title: "Web Application Development",
    short: "Web Applications",
    ctaTopic: "web app",
    work: ["Enterprise & SaaS", "AI / ML"],
    summary: "Powerful tools that run in the browser.",
    heroHeading: "Powerful software, in the browser.",
    heroText:
      "Portals, platforms, booking systems and SaaS products, built secure and ready to grow.",
    intro: [
      "Web applications let your customers and team do real work online: book, order, manage accounts or run a whole business process.",
      "We build them secure, fast and ready to scale, with admin tools that make them easy to run.",
    ],
    capabilities: [
      {
        title: "Customer portals",
        text: "Accounts, orders and self-service for customers.",
      },
      {
        title: "SaaS products",
        text: "Subscription software from first version to scale.",
      },
      {
        title: "Booking and scheduling",
        text: "Online booking tied to your calendar and payments.",
      },
      {
        title: "Admin dashboards",
        text: "Tools to manage users, content and data.",
      },
      {
        title: "Security",
        text: "Secure login, permissions and data protection.",
      },
      {
        title: "Scalable hosting",
        text: "Infrastructure that grows with your users.",
      },
    ],
    deliverables: [
      "Web application",
      "Admin dashboard",
      "Hosting and deployment",
      "Documentation",
    ],
    faqs: [
      {
        question:
          "What's the difference between a website and a web application?",
        answer:
          "A website mainly shares information. A web application lets people do things: log in, book, buy, manage data or use a service.",
      },
      {
        question: "Can you build a first version to test the idea?",
        answer:
          "Yes. We can build a focused first version with the core features, then add more based on what users need.",
      },
    ],
    related: ["custom-software", "ui-ux-design", "website-development"],
    image: card("sw-api-integration"),
    seoTitle: "Web Application Development UK & India | Birthgiver",
    seoDescription:
      "Web application development: customer portals, SaaS products, booking systems and dashboards, built secure and ready to scale.",
  },
  {
    slug: "ai-solutions",
    group: "AI & Automation",
    title: "AI Solutions & Integration",
    short: "AI Solutions",
    ctaTopic: "AI project",
    work: ["AI / ML"],
    summary: "Practical AI built into your products and processes.",
    heroHeading: "AI that does real work for your business.",
    heroText:
      "AI features, assistants and integrations built into your website, app or internal tools, designed around a clear business goal.",
    intro: [
      "AI is most useful when it solves a specific problem: answering customer questions, summarising documents, sorting enquiries or helping your team find information faster.",
      "We start with the problem, choose the right AI models and tools, and build them into the software you already use, with privacy and accuracy checked along the way.",
    ],
    capabilities: [
      {
        title: "AI opportunity review",
        text: "Where AI can save time or improve service in your business.",
      },
      {
        title: "AI features in products",
        text: "Search, recommendations, summaries and content tools.",
      },
      {
        title: "Model integration",
        text: "Leading AI models connected securely to your systems.",
      },
      {
        title: "Knowledge assistants",
        text: "Answers drawn from your own documents and data.",
      },
      {
        title: "Data and privacy",
        text: "Clear rules on what data is used and where it goes.",
      },
      {
        title: "Testing and monitoring",
        text: "Checks for accuracy, cost and reliability after launch.",
      },
    ],
    deliverables: [
      "AI opportunity plan",
      "Working AI features",
      "Integration with your systems",
      "Monitoring and support",
    ],
    faqs: [
      {
        question: "Where should a business start with AI?",
        answer:
          "With one clear, repetitive task that costs time today. We help you pick it, test it with a small pilot and expand once it works.",
      },
      {
        question: "Is our data safe when we use AI?",
        answer:
          "We design every integration so you control what data is shared, choose providers that don't train on your data, and keep sensitive information protected.",
      },
    ],
    related: ["ai-agents", "automation", "custom-software"],
    image: still("ai-solutions"),
    seoTitle: "AI Solutions & Integration UK & India | Birthgiver",
    seoDescription:
      "AI solutions for businesses in the UK and India: AI features, knowledge assistants and model integration built into your software.",
  },
  {
    slug: "ai-agents",
    group: "AI & Automation",
    title: "AI Agents & Chatbots",
    short: "AI Agents & Chatbots",
    ctaTopic: "AI assistant",
    work: ["AI / ML", "Automation"],
    summary: "Assistants that answer, qualify and help, day and night.",
    heroHeading: "An assistant that never clocks off.",
    heroText:
      "AI chatbots and agents for websites, WhatsApp and internal teams that answer questions, qualify leads and complete simple tasks.",
    intro: [
      "A well-built AI assistant answers customers instantly, in your brand's voice, using information you control. It can book calls, qualify enquiries and hand over to a person when needed.",
      "We build assistants for websites, messaging apps and internal teams, and connect them to your CRM, calendar and knowledge base.",
    ],
    capabilities: [
      {
        title: "Website chatbots",
        text: "Instant answers and lead capture on your site.",
      },
      {
        title: "Messaging assistants",
        text: "AI on WhatsApp and other messaging channels.",
      },
      {
        title: "Lead qualification",
        text: "Questions that sort enquiries and book calls.",
      },
      {
        title: "Internal agents",
        text: "Assistants that help your team find and do things faster.",
      },
      {
        title: "Human hand-over",
        text: "Smooth transfer to a person when it matters.",
      },
      {
        title: "Brand voice",
        text: "Answers written in the way your brand speaks.",
      },
    ],
    deliverables: [
      "Conversation design",
      "Trained assistant",
      "CRM and calendar connections",
      "Reporting dashboard",
    ],
    faqs: [
      {
        question: "Will an AI chatbot give wrong answers?",
        answer:
          "We limit the assistant to information you approve, test it thoroughly and set it to hand over to a person when it isn't sure.",
      },
      {
        question: "Can the assistant book meetings?",
        answer:
          "Yes. It can connect to your calendar and CRM to book calls and record enquiries automatically.",
      },
    ],
    related: ["ai-solutions", "automation", "web-applications"],
    image: still("ai-agents"),
    seoTitle: "AI Agents & Chatbots for Business | Birthgiver",
    seoDescription:
      "AI chatbots and agents for websites, WhatsApp and internal teams: instant answers, lead qualification and bookings, in the UK and India.",
  },
  {
    slug: "automation",
    group: "AI & Automation",
    title: "Workflow Automation",
    short: "Workflow Automation",
    ctaTopic: "workflow",
    work: ["Automation", "Enterprise & SaaS"],
    summary: "Repetitive work handled automatically, so your team can focus.",
    heroHeading: "Let the busywork run itself.",
    heroText:
      "Automated workflows that connect your tools, move data and handle routine tasks, with AI where it adds value.",
    intro: [
      "Many businesses lose hours each week copying data between tools, chasing approvals and sending the same messages. Automation handles that work reliably in the background.",
      "We map how work flows today, find the steps worth automating and build workflows that connect your apps, with AI for tasks like reading documents or drafting replies.",
    ],
    capabilities: [
      {
        title: "Process mapping",
        text: "Where time is lost and what's worth automating.",
      },
      {
        title: "App integrations",
        text: "CRM, email, forms, spreadsheets and accounting connected.",
      },
      {
        title: "AI-powered steps",
        text: "Reading documents, sorting emails and drafting replies.",
      },
      {
        title: "Marketing automation",
        text: "Lead nurturing and follow-ups that run on their own.",
      },
      {
        title: "Reporting",
        text: "Data gathered and reports produced automatically.",
      },
      {
        title: "Reliability",
        text: "Alerts and logs so nothing fails silently.",
      },
    ],
    deliverables: [
      "Process map",
      "Automated workflows",
      "Documentation",
      "Support and monitoring",
    ],
    faqs: [
      {
        question: "What kind of tasks can be automated?",
        answer:
          "Anything repetitive and rule-based: moving data between tools, sending follow-ups, creating reports, processing forms and routing enquiries.",
      },
      {
        question: "Do we need new software to automate?",
        answer:
          "Usually not. We connect the tools you already use, and only build custom software when it's the better option.",
      },
    ],
    related: ["ai-agents", "ai-solutions", "custom-software"],
    image: still("automation"),
    seoTitle: "Workflow & Business Automation UK & India | Birthgiver",
    seoDescription:
      "Workflow automation for businesses in the UK and India: connected apps, AI-powered steps, marketing automation and reporting.",
  },
];
