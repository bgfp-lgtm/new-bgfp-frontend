import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

/**
 * Previously /robots.txt fell through to the app and returned an HTML page.
 *
 * Search engines and AI search/answer crawlers are explicitly welcome: being
 * fetchable by them is a precondition for appearing in AI Overviews,
 * ChatGPT Search, Perplexity, Gemini and Copilot answers.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      {
        userAgent: [
          "Googlebot",
          "Bingbot",
          "Google-Extended",
          "OAI-SearchBot",
          "ChatGPT-User",
          "GPTBot",
          "PerplexityBot",
          "Perplexity-User",
          "ClaudeBot",
          "Claude-SearchBot",
          "Claude-User",
          "Applebot",
          "Applebot-Extended",
        ],
        allow: "/",
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
