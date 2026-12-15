import type { MetadataRoute } from "next";
import { getBlogs, getProject } from "@/data/loader";
import { SITE_URL } from "@/lib/seo";

type BlogPost = {
  slug: string;
  date?: string;
  updatedAt?: string;
  image?: { url?: string } | null;
};

type Project = {
  updatedAt?: string;
  createdAt?: string;
};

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
      url: `${SITE_URL}/film-production`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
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
      ...(post.image?.url && { images: [post.image.url] }),
    }));

  return [...staticRoutes, ...blogRoutes];
}
