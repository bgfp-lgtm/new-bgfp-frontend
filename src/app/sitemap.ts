import type { MetadataRoute } from "next";
import { filmPages } from "@/data/filmPages";
import { builtCategories, movedFilmService, subHref } from "@/data/services";
import { getBlogs, getProject } from "@/data/loader";
import {
  type Project as CmsProject,
  projectDisplayTitle,
  projectImage,
  projectSlug,
  projectSummary,
  videoInfo,
} from "@/lib/projects";
import { SITE_URL } from "@/lib/seo";

type BlogPost = {
  slug: string;
  date?: string;
  updatedAt?: string;
  image?: { url?: string; absoluteUrl?: string } | null;
};

type Project = CmsProject;

/** Returns the newest of the given dates, or undefined. */
const newest = (dates: (string | undefined)[]) => {
  const times = dates
    .filter(Boolean)
    .map((d) => new Date(d as string).getTime())
    .filter((t) => !Number.isNaN(t));
  return times.length ? new Date(Math.max(...times)) : undefined;
};

/** A CMS outage must not take the sitemap down with it. */
async function safe<T>(load: () => Promise<{ data?: T[] }>): Promise<T[]> {
  try {
    const { data } = await load();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, projects] = await Promise.all([
    safe<BlogPost>(getBlogs),
    safe<Project>(getProject),
  ]);

  const latestPost = newest(posts.map((p) => p.updatedAt || p.date));
  const latestProject = newest(projects.map((p) => p.updatedAt || p.createdAt));

  // Static pages carry no lastModified: a "now" timestamp on every request
  // teaches Google to ignore the field. Dated pages use real CMS dates.
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/services`, changeFrequency: "monthly", priority: 0.9 },
    {
      url: `${SITE_URL}/marketing-strategy`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/software-development`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/projects`,
      lastModified: latestProject,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    { url: `${SITE_URL}/about-us`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/contact`, changeFrequency: "yearly", priority: 0.7 },
    { url: `${SITE_URL}/careers`, changeFrequency: "monthly", priority: 0.5 },
    {
      url: `${SITE_URL}/blog`,
      lastModified: latestPost,
      changeFrequency: "weekly",
      priority: 0.7,
    },
  ];

  const blogRoutes: MetadataRoute.Sitemap = posts
    .filter((post) => post.slug)
    .map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: newest([post.updatedAt, post.date]),
      changeFrequency: "monthly",
      priority: 0.6,
      ...((post.image?.absoluteUrl || post.image?.url) && {
        images: [(post.image?.absoluteUrl || post.image?.url) as string],
      }),
    }));

  // New service architecture: category and sub-service pages.
  const serviceRoutes: MetadataRoute.Sitemap = builtCategories().flatMap(
    (c) => [
      {
        url: `${SITE_URL}/services/${c.slug}`,
        changeFrequency: "monthly" as const,
        priority: 0.9,
      },
      ...c.subs.map((s) => ({
        url: `${SITE_URL}${subHref(c.slug, s.slug)}`,
        changeFrequency: "monthly" as const,
        priority: 0.85,
      })),
    ],
  );

  // Old film service pages now redirect, so only country and city pages.
  const filmRoutes: MetadataRoute.Sitemap = filmPages
    .filter((page) => !movedFilmService(page.slug))
    .map((page) => ({
    url: `${SITE_URL}/film-production/${page.slug}`,
    changeFrequency: "monthly",
    priority: page.kind === "city" ? 0.8 : 0.85,
  }));

  // Project watch pages, with video entries for Google's video index.
  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => {
    const image = projectImage(project);
    const video = project.link ? videoInfo(project.link) : null;
    return {
      url: `${SITE_URL}/projects/${projectSlug(project)}`,
      lastModified: newest([project.updatedAt, project.createdAt]),
      changeFrequency: "yearly",
      priority: 0.6,
      ...(image && { images: [image] }),
      ...(image &&
        video?.embedUrl && {
          videos: [
            {
              title: projectDisplayTitle(project),
              thumbnail_loc: image,
              description: projectSummary(project),
              player_loc: video.embedUrl,
            },
          ],
        }),
    };
  });

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...filmRoutes, ...projectRoutes, ...blogRoutes];
}
