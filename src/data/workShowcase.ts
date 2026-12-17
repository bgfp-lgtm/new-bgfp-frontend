// Software and marketing case studies delivered with our sister studio.
// Images live in /public/work (desktop crop, plus an optional "-mobile" crop).

export type WorkCategory =
  | "AI / ML"
  | "Mobile Apps"
  | "Enterprise & SaaS"
  | "Automation"
  | "Websites"
  | "Digital Marketing"
  | "Branding";

export type WorkItem = {
  slug: string;
  name: string;
  summary: string;
  category: WorkCategory;
  status?: string;
  mobile?: boolean;
};

export const workItems: WorkItem[] = [
  {
    slug: "belmar",
    name: "Belmar",
    summary: "Brand Website",
    category: "Websites",
  },
  {
    slug: "good-monk",
    name: "Good Monk",
    summary: "Nutrition & Wellness Growth Funnel",
    category: "Digital Marketing",
    mobile: true,
  },
  {
    slug: "paradyes",
    name: "Paradyes",
    summary: "Creator-Led Growth for Hair Color",
    category: "Digital Marketing",
  },
  {
    slug: "shrimp-ai",
    name: "Shrimp AI",
    summary: "Satellite Demand-Prediction Platform",
    category: "AI / ML",
    mobile: true,
  },
  {
    slug: "threadify",
    name: "Threadify",
    summary: "Smart Luggage Tracker",
    category: "Enterprise & SaaS",
  },
  {
    slug: "traul",
    name: "Traul",
    summary: "On-Demand Mobility Suite",
    category: "Mobile Apps",
  },
  {
    slug: "human-systems-hub",
    name: "Human Systems Hub",
    summary: "HR Management Platform",
    category: "Enterprise & SaaS",
  },
  {
    slug: "isdaar",
    name: "Isdaar",
    summary: "Certificate-Issuance SaaS",
    category: "Mobile Apps",
  },
  {
    slug: "authentica",
    name: "Authentica",
    summary: "Blockchain Music-Rights MVP",
    category: "Enterprise & SaaS",
  },
  {
    slug: "aqualog",
    name: "Aqualog",
    summary: "Aquaculture ERP App",
    category: "Mobile Apps",
    mobile: true,
  },
  {
    slug: "pmi-cp",
    name: "PMI-CP",
    summary: "Project-Management Intelligence Hub",
    category: "Enterprise & SaaS",
  },
  {
    slug: "tej",
    name: "Tej",
    summary: "Devotional Super-App",
    category: "Mobile Apps",
    status: "In development",
  },
  {
    slug: "valpem",
    name: "Valpem",
    summary: "Business-Automation Software, UK",
    category: "Enterprise & SaaS",
  },
  {
    slug: "bettingator",
    name: "Bettingator",
    summary: "Betting Platform",
    category: "Mobile Apps",
  },
  {
    slug: "watchfor",
    name: "Watchfor",
    summary: "AI-Powered Social Watching App",
    category: "Mobile Apps",
    status: "In development",
  },
  {
    slug: "woodensure",
    name: "Woodensure",
    summary: "High-Ticket D2C Furniture Growth",
    category: "Digital Marketing",
  },
  {
    slug: "shiv-liv-real-agents",
    name: "Shiv-Liv Real Agents",
    summary: "Real Estate Lead Engine",
    category: "Digital Marketing",
  },
  {
    slug: "dont-tell-mama",
    name: "Don’t Tell Mama",
    summary: "Rooftop Pub Rebrand",
    category: "Branding",
  },
  {
    slug: "pulpoffe",
    name: "Pulpoffe",
    summary: "Instant Coffee Packaging",
    category: "Branding",
    mobile: true,
  },
  {
    slug: "fencon",
    name: "Fencon",
    summary: "Facade Engineering Brand Identity",
    category: "Branding",
    mobile: true,
  },
  {
    slug: "medgel",
    name: "Medgel",
    summary: "AI Calling and Voice Infrastructure",
    category: "AI / ML",
  },
  {
    slug: "united-ecm",
    name: "United ECM",
    summary: "Finance and Construction Ops Automation",
    category: "Automation",
  },
  {
    slug: "power-creatives",
    name: "Power Creatives",
    summary: "Autonomous Marketing Platform",
    category: "AI / ML",
  },
  {
    slug: "gtmreach",
    name: "GTMReach",
    summary: "AI Prospecting and Outreach Engine",
    category: "Automation",
  },
];

export const softwareCategories: WorkCategory[] = [
  "AI / ML",
  "Mobile Apps",
  "Enterprise & SaaS",
  "Automation",
  "Websites",
];
export const marketingCategories: WorkCategory[] = [
  "Digital Marketing",
  "Branding",
];
