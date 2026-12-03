import path from "node:path";
import type { NextConfig } from "next";
import { withPayload } from "@payloadcms/next/withPayload";

const modernBrowserPolyfills = path.join(process.cwd(), "src/lib/modern-browser-polyfills.js");

const allowSearchIndexing = process.env.ALLOW_SEARCH_INDEXING === "true";

const oneYearInSeconds = 60 * 60 * 24 * 365;

const staticAssetCacheControl = {
  key: "Cache-Control",
  value: `public, max-age=${oneYearInSeconds}, stale-while-revalidate=${oneYearInSeconds}`,
};

const nextConfig: NextConfig = {
  // Public page URLs end in a trailing slash to match the live site and preserve
  // legacy WordPress SEO equity. Next.js redirects `/about-us` to `/about-us/`,
  // and `absoluteUrl` applies the same policy to canonical, Open Graph, sitemap,
  // robots, and JSON-LD output. `npm run check:urls` prevents policy drift.
  trailingSlash: true,
  experimental: {
    agentUpgrade: "security",
    useTypeScriptCli: false,
    globalNotFound: true,
  },
  reactCompiler: true,
  // Next.js always bundles `polyfill-module` (Array.flat, Object.hasOwn, …)
  // into the client runtime. Those APIs are Baseline for the browserslist
  // below; keep only `URL.canParse` for Safari 16.4 / Chrome 111 / Firefox 111.
  turbopack: {
    resolveAlias: {
      "../build/polyfills/polyfill-module": "./src/lib/modern-browser-polyfills.js",
      "next/dist/build/polyfills/polyfill-module": "./src/lib/modern-browser-polyfills.js",
    },
  },
  webpack(config) {
    const polyfillAliases = {
      "../build/polyfills/polyfill-module": modernBrowserPolyfills,
      "next/dist/build/polyfills/polyfill-module": modernBrowserPolyfills,
    };
    const { alias } = config.resolve;

    config.resolve.alias = Array.isArray(alias)
      ? [...alias, polyfillAliases]
      : { ...alias, ...polyfillAliases };

    return config;
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: oneYearInSeconds,
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "media.dynamicdreamz.net",
      },
    ],
  },
  async headers() {
    const assetCacheHeaders = [
      { source: "/assets/:path*", headers: [staticAssetCacheControl] },
      // Overrides Vercel's short browser TTL on the image optimizer so
      // Lighthouse "efficient cache lifetimes" can credit repeat visits.
      { source: "/_next/image", headers: [staticAssetCacheControl] },
    ];

    if (allowSearchIndexing) return assetCacheHeaders;

    const noIndexHeader = {
      key: "X-Robots-Tag",
      value: "noindex, nofollow, noarchive, nosnippet, noimageindex",
    };

    return [
      { source: "/", headers: [noIndexHeader] },
      { source: "/:path*", headers: [noIndexHeader] },
      ...assetCacheHeaders,
    ];
  },
};

export default withPayload(nextConfig);
