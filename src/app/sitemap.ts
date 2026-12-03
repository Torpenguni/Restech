import type { MetadataRoute } from "next";
import { categories, directorySlugs } from "@/lib/directory";
import { articleSlugs, pillars } from "@/lib/insights";
import { infoPages } from "@/lib/pages";
import { abs } from "@/lib/schema";
import { segments } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const staticPaths = ["/", "/why-visit", "/visitor-registration", "/exhibit-with-us", "/book-a-stand", "/japan-pavilion", "/show-segments", "/faqs", "/contact-us", "/join-mailing-list", "/exhibitors", "/insights"];
  const [dir, arts] = await Promise.all([directorySlugs(), articleSlugs()]);
  return [
    ...staticPaths.map((p) => ({ url: abs(p), lastModified: now, changeFrequency: "weekly" as const, priority: p === "/" ? 1 : 0.8 })),
    ...Object.keys(infoPages).map((slug) => ({ url: abs(`/${slug}`), lastModified: now, changeFrequency: "monthly" as const, priority: 0.5 })),
    ...segments.map((s) => ({ url: abs(`/segments/${s.slug}`), lastModified: now, priority: 0.6 })),
    ...categories.map((c) => ({ url: abs(`/exhibitors/category/${c.slug}`), lastModified: now, changeFrequency: "weekly" as const, priority: 0.7 })),
    ...pillars.map((p) => ({ url: abs(`/insights/${p.slug}`), lastModified: now, changeFrequency: "daily" as const, priority: 0.6 })),
    ...dir.exhibitors.map((s) => ({ url: abs(`/exhibitors/${s}`), lastModified: now, priority: 0.6 })),
    ...dir.products.map((s) => ({ url: abs(`/products/${s}`), lastModified: now, priority: 0.5 })),
    ...arts.map((a) => ({ url: abs(`/insights/${a.pillar}/${a.slug}`), lastModified: new Date(a.updated_at), priority: 0.7 })),
  ];
}
