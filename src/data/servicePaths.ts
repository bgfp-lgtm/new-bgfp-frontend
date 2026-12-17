// Kept separate from services.ts so client components can use it without
// bundling the service page copy.

/** Old top-level service URLs (still used by some Strapi links) and their new homes. */
export const movedServicePaths: Record<string, string> = {
  "/film-production": "/services/film-video-production",
  "/software-development": "/services/digital-solutions",
  "/marketing-strategy": "/services/marketing-strategy",
};

/** Maps an old service path ("/film-production" or "film-production") to its new URL. */
export function servicePath(path: string): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  return movedServicePaths[p] ?? p;
}

/** The three main service categories, named the same everywhere. */
export const serviceTitles: Record<string, string> = {
  "/film-production": "End-to-End Film Production",
  "/marketing-strategy": "Marketing Strategy",
  "/software-development": "Software, Websites & AI",
};

/** Plain-words outline of what sits inside each main category. */
export const serviceHighlights: Record<string, string[]> = {
  "/film-production": ["Commercials", "Brand films", "Pre to post"],
  "/marketing-strategy": ["Brand strategy", "Social media", "Performance"],
  "/software-development": ["Websites & apps", "Software", "AI & automation"],
};

/** Display name for a service path; falls back to the CMS name. */
export function serviceTitle(path: string, fallback: string): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  return serviceTitles[p] ?? fallback;
}
