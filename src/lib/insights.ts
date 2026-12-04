import "server-only";
import { marked } from "marked";
import type { Lang, Tx } from "./locale";
import { getSupabase } from "./supabase";

// Media hub (/insights). Articles are written and approved in the back office (PenguinX Event);
// only rows with status = 'published' and published_at <= now() are shown. Each article has one language
// (articles.lang, default 'th'); Thai articles live at /insights/..., English ones at /en/insights/....

export type Pillar = { slug: string; name: Tx; intro: Tx; schemaType: "NewsArticle" | "Article" };

export const pillars: Pillar[] = [
  { slug: "news", name: { th: "ข่าว", en: "News" }, intro: { th: "ข่าววัตถุดิบ อุปกรณ์ และเทคโนโลยีใหม่สำหรับธุรกิจร้านอาหาร", en: "New products, ingredients, equipment and technology for restaurant businesses." }, schemaType: "NewsArticle" },
  { slug: "guides", name: { th: "คู่มือเลือกซื้อ", en: "Buyer's Guides" }, intro: { th: "วิธีเลือก POS อุปกรณ์ครัว บรรจุภัณฑ์ และอื่น ๆ แบบเทียบให้เห็น", en: "How to choose POS, kitchen equipment, packaging and more — compared side by side." }, schemaType: "Article" },
  { slug: "case-studies", name: { th: "เคสร้านอาหาร", en: "Case Studies" }, intro: { th: "เจ้าของร้านใช้เทคโนโลยีและซัพพลายเออร์ใหม่เพื่อเติบโตอย่างไร", en: "How restaurant owners use technology and new suppliers to grow." }, schemaType: "Article" },
  { slug: "reports", name: { th: "รายงานตลาด", en: "Market Reports" }, intro: { th: "ข้อมูลอุตสาหกรรมร้านอาหารไทย รวมผลสำรวจผู้เข้าชมงาน Restech", en: "Data on Thailand's restaurant industry, including Restech visitor surveys." }, schemaType: "Article" },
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

export async function listArticles(opts: { lang: Lang; pillar?: string; category?: string; limit?: number }): Promise<ArticleSummary[]> {
  const db = getSupabase();
  if (!db) return [];
  let q = db
    .from("articles")
    .select(SUMMARY)
    .eq("status", "published")
    .eq("lang", opts.lang)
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

export async function getArticle(lang: Lang, pillar: string, slug: string): Promise<Article | null> {
  const db = getSupabase();
  if (!db) return null;
  const { data, error } = await db
    .from("articles")
    .select(`${SUMMARY},body_md,updated_at,faq,sources,related_category_slugs,authors(name,slug)`)
    .eq("lang", lang)
    .eq("pillar", pillar)
    .eq("slug", slug)
    .eq("status", "published")
    .lte("published_at", new Date().toISOString())
    .maybeSingle();
  if (error || !data) return null;
  const { authors, ...row } = data as unknown as Omit<Article, "html" | "author"> & { authors: { name: string; slug: string } | null };
  return { ...row, author: authors, faq: row.faq ?? [], sources: row.sources ?? [], html: await marked.parse(row.body_md ?? "") };
}

export async function articleSlugs(): Promise<{ lang: Lang; pillar: string; slug: string; updated_at: string }[]> {
  const db = getSupabase();
  if (!db) return [];
  const { data } = await db.from("articles").select("lang,pillar,slug,updated_at").eq("status", "published").lte("published_at", new Date().toISOString());
  return data ?? [];
}
