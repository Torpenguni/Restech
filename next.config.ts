import type { NextConfig } from "next";

// 301s from the old Odoo site (restechexpo.com) — keep for at least 12 months after launch (PRD §13).
const odooRedirects = [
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
  ["/en", "/"],
  ["/en/:path*", "/:path*"],
] as const;

const nextConfig: NextConfig = {
  async redirects() {
    return odooRedirects.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  async headers() {
    return [{ source: "/:path*", headers: [{ key: "X-Content-Type-Options", value: "nosniff" }, { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" }] }];
  },
};

export default nextConfig;

// Lets `next dev` use Cloudflare bindings locally.
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
initOpenNextCloudflareForDev();
