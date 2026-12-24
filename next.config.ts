import type { NextConfig } from "next";
import { serviceRedirects } from "./src/data/services";

const nextConfig: NextConfig = {
  output: "standalone",
  experimental: {
    // Put the styles inside each page. As a separate file they shared a slow
    // phone connection with the scripts, and nothing shows until they arrive.
    inlineCss: true,
  },
  images: {
    // Vercel resizes and converts images to WebP per screen size. Cached for
    // 31 days so each size is only made once a month.
    formats: ["image/webp"],
    minimumCacheTTL: 2678400,
    // 60 is for the large cover at the top of the Journal; 75 is the default.
    qualities: [60, 75],
    deviceSizes: [640, 828, 1080, 1280, 1920],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "plus.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "delightful-trust-ed829e5176.media.strapiapp.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "delightful-trust-ed829e5176.strapiapp.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "i.pravatar.cc",
        pathname: "/**",
      },
      // ADDED: Google Cloud Storage for your Strapi CMS images
      {
        protocol: "https",
        hostname: "storage.googleapis.com",
        pathname: "/**",
      },
    ],
  },

  // Old service URLs moved under /services/...: permanent redirects keep
  // links and search rankings.
  async redirects() {
    return serviceRedirects();
  },

  /* other config options here */
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "Content-Security-Policy",
            value:
              "default-src 'self'; " +
              "script-src 'self' 'unsafe-eval' 'unsafe-inline' https://*; " +
              "style-src 'self' 'unsafe-inline' https://*; " +
              "img-src 'self' data: blob: https://*; " + // Added blob: to img-src
              "font-src 'self' data: https://*; " +
              "connect-src 'self' https://*; " +
              "media-src 'self' https://* data: blob:; " +
              // google.com is needed for the Maps embed on /contact, which
              // this policy previously blocked.
              "frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com https://player.vimeo.com https://www.google.com; " +
              "upgrade-insecure-requests;",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
