import { getStrapiMedia } from "@/lib/utils";

/**
 * Helpers that turn the Strapi `project` records (title, link, image) into
 * indexable project pages. Titles in Strapi follow "BRAND NAME | Category",
 * e.g. "SAMSUNG | TV Commercial".
 */

export type Project = {
  id: number;
  documentId?: string;
  title: string;
  link?: string | null;
  slug?: string | null;
  description?: string | null;
  location?: string | null;
  client?: string | null;
  createdAt?: string;
  updatedAt?: string;
  image?: { url?: string; name?: string } | null;
};

export type FilmServiceSlug =
  | "tv-commercials"
  | "corporate-video"
  | "brand-films"
  | "social-media-video"
  | "documentaries";

const UPPER = new Set(["LFW", "TV", "CNG", "S-CNG", "UK", "BGFP", "KIA"]);
const LOWER = new Set(["x", "and", "of", "the", "for"]);

/** "MARKS & SPENCER LONDON" -> "Marks & Spencer London". */
export function prettify(raw: string): string {
  return raw
    .trim()
    .replace(/\s+/g, " ")
    .split(" ")
    .map((word, index) => {
      const upper = word.toUpperCase();
      if (UPPER.has(upper)) return upper === "KIA" ? "Kia" : upper;
      const lower = word.toLowerCase();
      if (index > 0 && LOWER.has(lower)) return lower;
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(" ");
}

export function parseTitle(title: string) {
  const [name, ...rest] = title.split("|");
  const category = rest.join(" ").replace(/\s+/g, " ").trim();
  return {
    name: prettify(name.replace(/\s*:\s*/g, ": ")),
    category: category || null,
  };
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Prefers a Strapi `slug` field if one is ever added; else the title. */
export function projectSlug(project: Project) {
  return project.slug || slugify(project.title);
}

/** "Harappa Digital" + "Digital Film" -> "Harappa Digital Film". */
export function withKind(name: string, kind: string) {
  const [first, ...rest] = kind.split(" ");
  return name.toLowerCase().endsWith(first.toLowerCase())
    ? [name, ...rest].join(" ")
    : `${name} ${kind}`;
}

export function projectDisplayTitle(project: Project) {
  const { name } = parseTitle(project.title);
  return withKind(name, projectKind(project));
}

/** Best-fit film service for a project, from its title and category. */
export function projectService(project: Project): FilmServiceSlug | null {
  const t = project.title.toLowerCase();
  if (/safety film|vox pop|corporate/.test(t)) return "corporate-video";
  if (/influencer|digital/.test(t)) return "social-media-video";
  if (/marketing|metaverse/.test(t)) return "brand-films";
  if (/documentar/.test(t)) return "documentaries";
  if (/trailer/.test(t)) return null;
  return "tv-commercials";
}

export function projectKind(project: Project) {
  const { category } = parseTitle(project.title);
  if (category) return category;
  switch (projectService(project)) {
    case "corporate-video":
      return "Corporate Film";
    case "social-media-video":
      return "Digital Film";
    default:
      return "Commercial";
  }
}

export function projectImage(project: Project) {
  return getStrapiMedia(project.image?.url);
}

type VideoInfo = {
  provider: "youtube" | "vimeo" | "file";
  id: string | null;
  /** Player URL safe to put in an iframe (no autoplay). */
  embedUrl: string | null;
  /** Public watch URL. */
  watchUrl: string;
};

export function videoInfo(link: string): VideoInfo {
  const yt = link.match(
    /(?:youtube\.com\/(?:embed\/|watch\?v=|v\/|shorts\/)|youtu\.be\/)([\w-]{11})/,
  );
  if (yt) {
    return {
      provider: "youtube",
      id: yt[1],
      embedUrl: `https://www.youtube.com/embed/${yt[1]}?rel=0`,
      watchUrl: `https://www.youtube.com/watch?v=${yt[1]}`,
    };
  }
  const vimeo = link.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeo) {
    const hash = link.match(/[?&]h=([\w]+)/)?.[1];
    return {
      provider: "vimeo",
      id: vimeo[1],
      embedUrl: `https://player.vimeo.com/video/${vimeo[1]}${hash ? `?h=${hash}` : ""}`,
      watchUrl: `https://vimeo.com/${vimeo[1]}${hash ? `/${hash}` : ""}`,
    };
  }
  return { provider: "file", id: null, embedUrl: null, watchUrl: link };
}

/** One-line, factual description used for meta and VideoObject. */
export function projectSummary(project: Project) {
  if (project.description) return project.description;
  const { name, category } = parseTitle(project.title);
  const kind = (category || projectKind(project)).toLowerCase();
  return `${name}: ${/^[aeiou]/.test(kind) ? "an" : "a"} ${kind} from the portfolio of Birthgiver Film Productions, the UK and India film production studio.`;
}

/**
 * Which Film & Video sub-services a project belongs to, from its Strapi title.
 * Labelled titles ("| TV Commercial", "| Digital Commercial") are trusted as
 * they are; unlabelled brand commercials follow `projectService` above.
 * Used for "Related work" on service pages and for the Work filters.
 */
export function filmSubsForProject(project: Project): string[] {
  const t = project.title.toLowerCase();
  const { category } = parseTitle(project.title);
  const c = (category || "").toLowerCase();
  const subs = new Set<string>();
  if (c.includes("tv commercial")) subs.add("tv-commercials");
  if (c.includes("digital commercial") || /harappa digital/.test(t))
    subs.add("digital-commercials");
  if (/influencer/.test(t)) subs.add("social-media-video");
  if (/vox pop/.test(t)) {
    subs.add("corporate-films");
    subs.add("social-media-video");
  }
  if (/safety film/.test(t)) subs.add("corporate-films");
  if (/trailer|en passant/.test(t)) subs.add("short-films");
  if (/metaverse|marketing/.test(t)) subs.add("brand-films");
  if (/toothpaste|tooth paste/.test(t)) subs.add("product-films");
  if (subs.size === 0 && projectService(project) === "tv-commercials")
    subs.add("tv-commercials");
  return [...subs];
}
