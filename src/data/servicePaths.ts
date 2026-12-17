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
