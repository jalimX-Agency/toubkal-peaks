import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // The API host's firewall blocks an IP that sends a burst of requests: prerender with one
  // worker and few pages at a time so the build reads the API gently (see lib/api.ts).
  experimental: {
    cpus: 1,
    staticGenerationMaxConcurrency: 2,
    // team photos (up to 2 MB) go through a server action on their way to the API
    serverActions: { bodySizeLimit: "3mb" },
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    // Local escape hatch for slow connections to the CDN (the optimizer times out); never set on Vercel.
    unoptimized: process.env.NEXT_IMAGE_UNOPTIMIZED === "1",
    // Free-plan quotas count every image x size x format: WebP only, a few widths, kept a month.
    formats: ["image/webp"],
    deviceSizes: [640, 828, 1200, 1920],
    imageSizes: [96, 256, 384],
    minimumCacheTTL: 2_678_400,
    qualities: [75],
    remotePatterns: [
      { protocol: "https", hostname: "cdn.toubkal-peaks.com" },
    ],
  },
  // Locale routing as static rules (no function runs for a page view; see proxy.ts for the admin only):
  //   /en/...  -> permanent redirect to the same page without the prefix
  //   /treks   -> served by app/[lang] with lang = "en" (rewrite, URL unchanged)
  async redirects() {
    return [
      { source: "/en", destination: "/", permanent: true },
      // start pages of the old website, still visited by search engines
      { source: "/:file(index\\.php|index\\.html)", destination: "/", permanent: true },
      { source: "/en/:path*", destination: "/:path*", permanent: true },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [],
      // after the file system (public files, robots, sitemap, icons): only pages reach these
      afterFiles: [
        { source: "/", destination: "/en" },
        { source: "/:path((?!fr/|es/|de/|it/|pl/|sv/|no/|da/|admin|api/|_next/|fr$|es$|de$|it$|pl$|sv$|no$|da$)[^.]*)", destination: "/en/:path" },
      ],
      fallback: [],
    };
  },
};

export default nextConfig;
