import "server-only";
import { marked } from "marked";
import { getSupabase } from "./supabase";

// Media hub (/insights). Articles are written and approved in the back office (PenguinX Event);
// only rows with status = 'published' and published_at <= now() are shown.

export type Pillar = { slug: string; name: string; nameTh: string; intro: string; schemaType: "NewsArticle" | "Article" };

export const pillars: Pillar[] = [
  { slug: "news", name: "News", nameTh: "ข่าววัตถุดิบ อุปกรณ์ และเทคโนโลยี", intro: "New products, ingredients, equipment and technology for restaurant businesses.", schemaType: "NewsArticle" },
  { slug: "guides", name: "Buyer's Guides", nameTh: "คู่มือเลือกซื้อ", intro: "How to choose POS, kitchen equipment, packaging and more — compared side by side.", schemaType: "Article" },
  { slug: "case-studies", name: "Case Studies", nameTh: "เคสร้านอาหาร", intro: "How restaurant owners use technology and new suppliers to grow.", schemaType: "Article" },
  { slug: "reports", name: "Market Reports", nameTh: "รายงานตลาด", intro: "Data on Thailand's restaurant industry, including Restech visitor surveys.", schemaType: "Article" },
];
export const pillarBySlug = (slug: string) => pillars.find((p) => p.slug === slug);

export type ArticleSummary = {
  slug: string;
  pillar: string;
  title: string;
  excerpt: string | null;
  cover_url: string | null;
  published_at: string;
  sponsor_name: string | null;
};

export type Article = ArticleSummary & {
  body_md: string;
  html: string;
  updated_at: string;
  author: { name: string; slug: string } | null;
  faq: { q: string; a: string }[];
  sources: { title: string; url: string }[];
  related_category_slugs: string[];
};

const SUMMARY = "slug,pillar,title,excerpt,cover_url,published_at,sponsor_name";

export async function listArticles(opts: { pillar?: string; category?: string; limit?: number } = {}): Promise<ArticleSummary[]> {
  const db = getSupabase();
  if (!db) return [];
  let q = db
    .from("articles")
    .select(SUMMARY)
    .eq("status", "published")
    .lte("published_at", new Date().toISOString())
    .order("published_at", { ascending: false })
    .limit(opts.limit ?? 30);
  if (opts.pillar) q = q.eq("pillar", opts.pillar);
  if (opts.category) q = q.contains("related_category_slugs", [opts.category]);
  const { data, error } = await q;
  if (error) {
    console.error("[insights] listArticles", error);
    return [];
  }
  return data as ArticleSummary[];
}

export async function getArticle(pillar: string, slug: string): Promise<Article | null> {
  const db = getSupabase();
  if (!db) return null;
  const { data, error } = await db
    .from("articles")
    .select(`${SUMMARY},body_md,updated_at,faq,sources,related_category_slugs,authors(name,slug)`)
    .eq("pillar", pillar)
    .eq("slug", slug)
    .eq("status", "published")
    .lte("published_at", new Date().toISOString())
    .maybeSingle();
  if (error || !data) return null;
  const { authors, ...row } = data as unknown as Omit<Article, "html" | "author"> & { authors: { name: string; slug: string } | null };
  return { ...row, author: authors, faq: row.faq ?? [], sources: row.sources ?? [], html: await marked.parse(row.body_md ?? "") };
}

export async function articleSlugs(): Promise<{ pillar: string; slug: string; updated_at: string }[]> {
  const db = getSupabase();
  if (!db) return [];
  const { data } = await db.from("articles").select("pillar,slug,updated_at").eq("status", "published").lte("published_at", new Date().toISOString());
  return data ?? [];
}
