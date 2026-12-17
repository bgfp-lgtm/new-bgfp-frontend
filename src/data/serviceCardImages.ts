// Card images for the sub-services on /film-production, /marketing-strategy
// and /software-development, keyed by the card title in Strapi. Set here so
// they override the Strapi images. Most are stills from Birthgiver's own
// footage and event photos; the casting portrait was supplied by the owner;
// where nothing fitted, a photoreal image was made with Higgsfield (script,
// storyboard, budgeting, grading, SEO, and the mobile, ERP/CRM, API, cloud,
// e-commerce, automation and UI/UX cards).
const c = (name: string) => `/services/cards/${name}.jpg`;

export const serviceCardImages: Record<string, string> = {
  // Film production
  "Script & Screenplay Development": c("script-screenplay"),
  "Storyboarding & Shot Planning": c("storyboarding"),
  "Casting & Talent Selection": c("casting-talent"),
  "Location Scouting & Set Design": c("location-set-design"),
  "Budgeting & Production Scheduling": c("budgeting-scheduling"),
  "Principal Photography / Filming": c("principal-photography"),
  "Direction & Creative Oversight": c("direction-oversight"),
  "Cinematography & Visual Storytelling": c("cinematography"),
  "Post-Production: Editing & VFX": c("post-production-vfx"),
  "Color Grading & Sound Design": c("color-sound"),
  // Marketing & strategy
  "Film Branding & Identity Design": c("film-branding"),
  "Brand Campaign & Video Editing": c("brand-campaign"),
  "Poster & Key Art Design": c("poster-key-art"),
  "Press Kits & Media Outreach": c("press-media"),
  "Festival Submission Strategy": c("festival-strategy"),
  "PR & Influencer Partnerships": c("pr-influencer"),
  "SEO for Films & Video": c("seo-video"),
  "Social Media Campaigns & Community Engagement": c("social-media"),
  // Software & development
  "Web Development": c("sw-web-development"),
  "Mobile App Development": c("sw-mobile-app"),
  "ERP & CRM Solutions": c("sw-erp-crm"),
  "API Development & Integration": c("sw-api-integration"),
  "Cloud Solutions & Deployment": c("sw-cloud-deployment"),
  "E-Commerce Platforms": c("sw-ecommerce"),
  "Automation & Workflow Tools": c("sw-automation"),
  "UI/UX Design & Prototyping": c("sw-ui-ux"),
};

export function cardImageFor(title: string | undefined): string | undefined {
  return title ? serviceCardImages[title.trim()] : undefined;
}

// Display order for the Film Production cards: bright, engaging pictures
// with faces first, darker ones further down. Cards not listed keep their
// Strapi order after these.
const filmCardOrder = [
  "Casting & Talent Selection",
  "Cinematography & Visual Storytelling",
  "Post-Production: Editing & VFX",
  "Location Scouting & Set Design",
  "Principal Photography / Filming",
  "Storyboarding & Shot Planning",
  "Direction & Creative Oversight",
  "Budgeting & Production Scheduling",
  "Script & Screenplay Development",
  "Color Grading & Sound Design",
];

// Display order for the Marketing & Strategy cards, same idea.
const marketingCardOrder = [
  "Social Media Campaigns & Community Engagement",
  "PR & Influencer Partnerships",
  "Film Branding & Identity Design",
  "Poster & Key Art Design",
  "Brand Campaign & Video Editing",
  "Press Kits & Media Outreach",
  "SEO for Films & Video",
  "Festival Submission Strategy",
];

function sortByOrder<T extends { title?: string }>(
  cards: T[],
  order: string[],
): T[] {
  const rank = (t?: string) => {
    const i = t ? order.indexOf(t.trim()) : -1;
    return i === -1 ? order.length : i;
  };
  return [...cards].sort((a, b) => rank(a.title) - rank(b.title));
}

export const sortFilmCards = <T extends { title?: string }>(cards: T[]) =>
  sortByOrder(cards, filmCardOrder);
export const sortMarketingCards = <T extends { title?: string }>(cards: T[]) =>
  sortByOrder(cards, marketingCardOrder);
