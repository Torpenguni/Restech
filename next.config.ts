import type { NextConfig } from "next";
import { categories } from "./src/lib/categories";

// ── Routing ──────────────────────────────────────────────────────────────────────────────────────────────
// Every page lives in src/app/[lang]/…  Thai is served at the root ("/why-visit" → internally "/th/why-visit"),
// English under "/en". "/th/…" is never a public URL: it 301s to the root so each page has exactly one Thai URL.
// The rewrite skips /en, /th, /api, Next internals and files (public/, robots.txt, sitemap.xml, llms.txt).
const ROOT_TO_THAI = "/:path((?!en(?:/|$)|th(?:/|$)|api(?:/|$)|_next/|images/|favicon|robots\\.txt|sitemap\\.xml|llms\\.txt|.*\\.[a-z0-9]+$).*)";

// 301s from the old Odoo site (restechexpo.com) — keep for at least 12 months after launch (PRD §13).
// Odoo served English under /en, so each rule is also added with the /en prefix.
const odooPaths: [string, string][] = [
  ["/about-us", "/about-restech"],
  ["/why-exhibit", "/exhibit-with-us"],
  ["/book-your-stand", "/book-a-stand"],
  ["/exibitor-profile", "/exhibitors"],
  ["/exhibitor-list", "/exhibitors"],
  ["/photo-gallery", "/media-gallery"],
  ["/contactus", "/contact-us"],
  ["/sitemap", "/site-map"],
  ["/blog", "/insights"],
  ["/restech-insider", "/insights"],
  // Old blog posts were mostly DAMN Expo / TRC. TODO: point each post to its new home on the DAMN / TRC site.
  ["/blog/:path*", "/insights"],
  ["/event/:path*", "/visitor-registration"],
  ["/shop/:path*", "/"],
  ["/web/login", "/"],
  ["/en/website/:path*", "/"],
];

// The old /segments/* pages were merged into the category hubs (one URL per topic).
const segmentToCategory: [string, string][] = [
  ["management-technology", "pos"],
  ["marketing", "marketing-technology"],
  ["financial-systems", "fintech-banking"],
  ["kitchen-equipment", "equipment"],
  ["suppliers", "food-supplier"],
  ["franchise", "franchise"],
];
const segmentRedirects: [string, string][] = [
  ...segmentToCategory.map(([seg, cat]): [string, string] => [`/segments/${seg}`, `/exhibitors/category/${cat}`]),
  ["/segments/future-restaurant-models", "/restaurant-of-the-future"],
  ["/segments", "/show-segments"],
];

const withEn = (pairs: [string, string][]) =>
  pairs.flatMap(([s, d]) => (s.startsWith("/en/") ? [[s, d]] : [[s, d], [`/en${s}`, d === "/" ? "/en" : `/en${d}`]])) as [string, string][];

// Sanity check at build time: every redirect target category must exist.
for (const [, cat] of segmentToCategory) if (!categories.some((c) => c.slug === cat)) throw new Error(`Unknown category in redirects: ${cat}`);

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/th", destination: "/", permanent: true },
      { source: "/th/:path*", destination: "/:path*", permanent: true },
      ...withEn([...odooPaths, ...segmentRedirects]).map(([source, destination]) => ({ source, destination, permanent: true })),
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [
        { source: "/", destination: "/th" },
        { source: ROOT_TO_THAI, destination: "/th/:path" },
      ],
      fallback: [],
    };
  },
  async headers() {
    return [{ source: "/:path*", headers: [{ key: "X-Content-Type-Options", value: "nosniff" }, { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" }] }];
  },
};

export default nextConfig;

// Lets `next dev` use Cloudflare bindings locally.
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
initOpenNextCloudflareForDev();
