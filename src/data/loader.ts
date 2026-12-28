import qs from "qs";
import { localPosts } from "@/data/localPosts";
import { localPostsBatch2 } from "@/data/localPostsBatch2";
import { localPostsBatch3 } from "@/data/localPostsBatch3";
import { localPostsBatch4 } from "@/data/localPostsBatch4";
import { SITE_URL } from "@/lib/seo";
import { fetchAPI } from "@/utils/fetch-api";
import { getStrapiURL } from "@/utils/get-strapi-url";

const allBlogsQuery = () =>
  qs.stringify(
    {
      populate: {
        image: {
          fields: ["url", "name"],
        },
      },
    },
    {
      encodeValuesOnly: true,
    },
  );

/** Code-published posts, in the same shape as Strapi entries. */
const localBlogPosts = () =>
  [
    ...localPostsBatch4,
    ...localPostsBatch3,
    ...localPostsBatch2,
    ...localPosts,
  ].map((post) => ({
    ...post,
    image: { ...post.image, absoluteUrl: `${SITE_URL}${post.image.url}` },
  }));

/**
 * Colour cover images for older Strapi posts whose CMS covers are black and
 * white or dark. Keyed by slug; overrides the Strapi image in lists and on
 * the post page (including the social share image).
 */
const strapiCoverOverrides: Record<string, string> = {
  "why-your-uk-brand-needs-a-full-service-film-production-partner":
    "/blog/full-service-production-set.jpg",
  "getting-your-short-film-seen-a-uk-filmmaker-s-guide":
    "/blog/bgfp-clapperboard-london.jpg",
  "marketing-strategy": "/blog/hotel-brand-film-arrival.jpg",
  "software-and-website-development":
    "/blog/website-on-laptop-tablet-phone.jpg",
  "what-s-the-real-cost-of-a-corporate-video-in-the-uk-2025-insights":
    "/blog/corporate-interview-shoot.jpg",
};

/** Drops everything up to and including the nth "---" rule. */
const afterRule = (content: string, n: number) => {
  const parts = content.split(/\n\s*---\s*\n/);
  return parts.length > n ? parts.slice(n).join("\n\n---\n\n") : content;
};

/**
 * Older Strapi posts with weak or over-long titles, short descriptions, or a
 * body that repeats the title and intro. Fixed here because the CMS is not
 * edited from this codebase. Keyed by slug.
 */
const strapiPostOverrides: Record<
  string,
  {
    title?: string;
    metaTitle?: string;
    subtitle?: string;
    content?: (content: string) => string;
  }
> = {
  "marketing-strategy": {
    title: "5 Ways a Smart Video Strategy Can Boost Your UK Business Revenue",
    metaTitle: "5 Ways Video Strategy Boosts UK Business Revenue",
    subtitle:
      "See how a tailored video marketing strategy can help your UK business grow, with five practical ways to turn video content into measurable income.",
    content: (c) => afterRule(c, 2),
  },
  "software-and-website-development": {
    title:
      "How Software & Website Development Can Transform Your Business Growth",
    metaTitle: "How Software & Websites Transform Business Growth",
    subtitle:
      "How custom software, websites, automation and video integration help UK businesses reach the right audience and turn visitors into customers.",
    content: (c) => afterRule(c, 2),
  },
  "why-your-uk-brand-needs-a-full-service-film-production-partner": {
    title: "Why Your UK Brand Needs a Full-Service Film Production Partner",
    metaTitle: "Why UK Brands Need a Full-Service Film Production Partner",
    content: (c) => afterRule(c, 1),
  },
  "what-s-the-real-cost-of-a-corporate-video-in-the-uk-2025-insights": {
    metaTitle: "Corporate Video Cost in the UK: Real Price Ranges",
    // The CMS body is plain text: restore its section headings.
    content: (c) =>
      c
        .split("\n")
        .slice(3)
        .map((line) =>
          [
            "Why Your Business Can't Afford to Ignore Video",
            "What Can You Expect to Pay? A Realistic Price Range",
            "What Actually Drives the Price Up or Down?",
            "Remember, the Lowest Price Can Be the Biggest Risk",
            "A Glimpse at a Project in Action",
            "The Takeaway",
          ].includes(line.trim())
            ? `## ${line.trim()}`
            : line,
        )
        // Single line breaks would merge every paragraph into one.
        .join("\n\n"),
  },
};

// biome-ignore lint/suspicious/noExplicitAny: Strapi entry shape
const withCoverOverride = (post: any) => {
  const url = post?.slug && strapiCoverOverrides[post.slug];
  const fix = post?.slug ? strapiPostOverrides[post.slug] : undefined;
  return {
    ...post,
    ...(url && {
      image: { ...post.image, url, absoluteUrl: `${SITE_URL}${url}` },
    }),
    ...(fix?.title && { title: fix.title }),
    ...(fix?.metaTitle && { metaTitle: fix.metaTitle }),
    ...(fix?.subtitle && { subtitle: fix.subtitle }),
    ...(fix?.content &&
      typeof post?.content === "string" && {
        content: fix.content(post.content),
      }),
  };
};

const byNewest = (a: { date?: string }, b: { date?: string }) =>
  new Date(b.date || 0).getTime() - new Date(a.date || 0).getTime();

export async function getBlogs() {
  const path = "/api/blogs";
  const BASE_URL = getStrapiURL();
  const url = new URL(path, BASE_URL);

  url.search = allBlogsQuery();
  // Strapi posts plus posts published from src/data/localPosts.ts, newest first.
  // A CMS outage still leaves the local posts listed.
  const response = await fetchAPI(url.href, { method: "GET" }).catch(
    () => null,
  );
  const cmsPosts = Array.isArray(response?.data)
    ? response.data.map(withCoverOverride)
    : [];
  const slugs = new Set(cmsPosts.map((post: { slug?: string }) => post.slug));
  const merged = [
    ...cmsPosts,
    ...localBlogPosts().filter((post) => !slugs.has(post.slug)),
  ].sort(byNewest);
  return { ...(response || {}), data: merged };
}

const blogBySlugQuery = (slug: string) =>
  qs.stringify(
    {
      filters: { slug: { $eq: slug } },
      populate: {
        image: {
          fields: ["url", "name"],
        },
      },
      pagination: { pageSize: 1 },
    },
    { encodeValuesOnly: true },
  );

export async function getBlogBySlug(slug: string) {
  const local = localBlogPosts().find((post) => post.slug === slug);
  if (local) return { data: [local] };
  const path = "/api/blogs";
  const BASE_URL = getStrapiURL();
  const url = new URL(path, BASE_URL);

  url.search = blogBySlugQuery(slug);
  const response = await fetchAPI(url.href, {
    method: "GET",
    next: { revalidate: 3600 },
  });
  return Array.isArray(response?.data)
    ? { ...response, data: response.data.map(withCoverOverride) }
    : response;
}

const projectQuery = () =>
  qs.stringify({
    sort: ["createdAt:desc"],
    populate: {
      image: {
        fields: ["url", "name"],
      },
    },
    // Default page size is 25; project pages are built from this list.
    pagination: { pageSize: 100 },
  });

export async function getProject() {
  const path = "/api/projects";
  const BASE_URL = getStrapiURL();
  const url = new URL(path, BASE_URL);

  url.search = projectQuery();

  return await fetchAPI(url.href, {
    method: "GET",
    next: { revalidate: 3600 },
  });
}

const homepageQuery = () =>
  qs.stringify({
    populate: {
      seo: {
        populate: {
          socialNetwork: {
            populate: {
              image: {
                fields: ["url", "name"],
              },
            },
          },
        },
      },
      blocks: {
        on: {
          "blocks.hero-section": {
            populate: {
              video: {
                fields: ["url", "name"],
              },
            },
          },
          "homepage.spectrum": {
            populate: {
              link: true,
              right_block: true,
            },
          },
          "homepage.service": {
            populate: {
              cards: {
                populate: {
                  seo: { populate: "*" },
                  image: {
                    fields: ["url", "name"],
                  },
                  link: true,
                },
              },
            },
          },
          "homepage.other-services": {
            populate: {
              link: true,
              cards: {
                populate: {
                  link: true,
                },
              },
            },
          },
          "homepage.ready-to-get-started": {
            populate: {
              quote: true,
              call: true,
            },
          },
          "homepage.testimonials": {
            populate: {
              testimonials: {
                populate: {
                  image: {
                    fields: ["url", "name"],
                  },
                },
              },
            },
          },
          "homepage.collaborations": {
            populate: {
              numbers: true,
              brands: {
                fields: ["url", "name"],
              },
            },
          },
        },
      },
    },
  });

export async function getHomepageQuery() {
  const path = "/api/homepage";
  const BASE_URL = getStrapiURL();
  const url = new URL(path, BASE_URL);

  url.search = homepageQuery();
  return await fetchAPI(url.href, { method: "GET" });
}

const globalQuery = qs.stringify({
  populate: {
    header: {
      populate: {
        logo: {
          fields: ["url", "name"],
        },
        link: true,
        cta: true,
      },
    },
    cta: {
      populate: {
        card: true,
      },
    },
    footer: {
      populate: {
        socials: true,
        services: true,
        company: true,
        workWith: true,
        loop: true,
      },
    },
  },
});

export async function getGlobalData() {
  const path = "/api/global";
  const BASE_URL = getStrapiURL();
  const url = new URL(path, BASE_URL);

  url.search = globalQuery;
  return await fetchAPI(url.href, { method: "GET" });
}

const pageBySlugQuery = (slug: string) =>
  qs.stringify({
    filters: {
      slug: {
        $eq: `${slug}`,
      },
    },
    populate: {
      seo: {
        populate: {
          metaImage: {
            fields: ["url", "name"],
          },
          socialNetwork: {
            populate: {
              image: {
                fields: ["url", "name"],
              },
            },
          },
        },
      },
      blocks: {
        on: {
          "blocks.service": {
            populate: {
              services: {
                populate: {
                  seo: {
                    populate: "*",
                  },
                  image: {
                    fields: ["url", "name"],
                  },
                  subServices: {
                    populate: {
                      image: {
                        fields: ["url", "name"],
                      },
                    },
                  },
                },
              },
              herosection: {
                populate: {
                  video: {
                    fields: ["url", "name"],
                  },
                },
              },
            },
          },
          "blocks.about-us": {
            populate: {
              herosection: {
                populate: {
                  video: {
                    fields: ["url", "name"],
                  },
                },
              },
              mission: true,
              vision: true,
              ourStory: true,
              highlights: {
                populate: {
                  image: {
                    fields: ["url", "name"],
                  },
                },
              },
              features: {
                populate: {
                  cards: {
                    populate: {
                      image: {
                        fields: ["url", "name"],
                      },
                    },
                  },
                },
              },
              members: {
                populate: {
                  image: {
                    fields: ["url", "name"],
                  },
                  skills: true,
                },
              },
            },
          },
          "blocks.careers": {
            populate: {
              herosection: {
                populate: {
                  video: {
                    fields: ["url", "name"],
                  },
                  tags: true,
                },
              },
              culture: {
                populate: {
                  cards: {
                    populate: {
                      image: {
                        fields: ["url", "name"],
                      },
                    },
                  },
                },
              },
              internship: {
                populate: {
                  jobs: {
                    populate: {
                      tags: true,
                    },
                  },
                },
              },
              gain: {
                populate: {
                  cards: {
                    populate: {
                      image: {
                        fields: ["url", "name"],
                      },
                    },
                  },
                },
              },
              apply: {
                populate: {
                  cards: {
                    populate: {
                      image: {
                        fields: ["url", "name"],
                      },
                    },
                  },
                },
              },
            },
          },
          "blocks.film": {
            populate: {
              herosection: {
                populate: {
                  video: {
                    fields: ["url", "name"],
                  },
                },
              },
              services: {
                populate: {
                  image: {
                    fields: ["url", "name"],
                  },
                },
              },
            },
          },
        },
      },
    },
  });

export async function getPageBySlug(slug: string) {
  const path = "/api/pages";
  const BASE_URL = getStrapiURL();
  const url = new URL(path, BASE_URL);
  url.search = pageBySlugQuery(slug);
  return await fetchAPI(url.href, {
    method: "GET",
    next: { revalidate: 3600 },
  });
}

/** All projects as an array; never throws (a CMS outage yields []). */
export async function getProjectList() {
  try {
    const response = await getProject();
    return Array.isArray(response?.data) ? response.data : [];
  } catch {
    return [];
  }
}
