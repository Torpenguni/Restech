import type { MetadataRoute } from "next";
import { hubs } from "@/content/hubs";
import { categories } from "@/lib/categories";
import { directorySlugs, listExhibitors } from "@/lib/directory";
import { articleSlugs, pillars } from "@/lib/insights";
import { langs, localePath, type Lang } from "@/lib/locale";
import { infoSlugs, isIndexable } from "@/lib/pages";
import { abs } from "@/lib/schema";

export const revalidate = 3600;

type Entry = MetadataRoute.Sitemap[number];

/** One entry per language version, each listing all versions as hreflang alternates. */
function pair(path: string, opts: { in?: Lang[]; priority?: number; changeFrequency?: Entry["changeFrequency"]; lastModified?: Date } = {}): Entry[] {
  const available = opts.in ?? [...langs];
  const languages = available.length > 1 ? Object.fromEntries([...available.map((l) => [l, abs(localePath(l, path))]), ["x-default", abs(localePath("th", path))]]) : undefined;
  return available.map((l) => ({
    url: abs(localePath(l, path)),
    lastModified: opts.lastModified ?? new Date(),
    changeFrequency: opts.changeFrequency ?? "weekly",
    priority: (opts.priority ?? 0.6) * (l === "th" ? 1 : 0.8),
    ...(languages && { alternates: { languages } }),
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [dir, arts, exhibitors] = await Promise.all([directorySlugs(), articleSlugs(), listExhibitors()]);
  const usedCats = new Set(exhibitors.flatMap((e) => e.category_slugs));
  const core = ["/", "/why-visit", "/visitor-registration", "/exhibit-with-us", "/book-a-stand", "/japan-pavilion", "/show-segments", "/faqs", "/contact-us", "/join-mailing-list", "/exhibitors", "/food-trade-shows-thailand-2027", "/thaifex-vs-restech"];
  return [
    ...core.flatMap((p) => pair(p, { priority: p === "/" ? 1 : 0.8 })),
    // Info pages: only the language versions with enough written content
    ...infoSlugs.flatMap((slug) => {
      const ok = langs.filter((l) => isIndexable(slug, l));
      return ok.length ? pair(`/${slug}`, { in: ok, priority: 0.5, changeFrequency: "monthly" }) : [];
    }),
    // Category hubs: a language version is listed when it has hub copy or exhibitors
    ...categories.flatMap((c) => {
      const ok = langs.filter((l) => hubs[c.slug]?.[l] || usedCats.has(c.slug));
      return ok.length ? pair(`/exhibitors/category/${c.slug}`, { in: ok, priority: 0.8 }) : [];
    }),
    // Insights: listing pages only once they have articles in that language
    ...(["th", "en"] as Lang[]).flatMap((l) => {
      const mine = arts.filter((a) => a.lang === l);
      if (!mine.length) return [];
      const usedPillars = new Set(mine.map((a) => a.pillar));
      return [
        ...pair("/insights", { in: [l], changeFrequency: "daily" }),
        ...pillars.filter((p) => usedPillars.has(p.slug)).flatMap((p) => pair(`/insights/${p.slug}`, { in: [l], changeFrequency: "daily" })),
      ];
    }),
    ...dir.exhibitors.flatMap((s) => pair(`/exhibitors/${s}`)),
    ...dir.products.flatMap((s) => pair(`/products/${s}`, { priority: 0.5 })),
    ...arts.flatMap((a) => pair(`/insights/${a.pillar}/${a.slug}`, { in: [a.lang], priority: 0.7, lastModified: new Date(a.updated_at) })),
  ];
}
