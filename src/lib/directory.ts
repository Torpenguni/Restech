import "server-only";
import { getSupabase } from "./supabase";

// Exhibitor / product directory.
// Data lives in Supabase (tables: categories, organizations, event_exhibitors, products — see
// supabase/migrations/0002_directory_media.sql). The team enters data in the back office (PenguinX Event).
// Category definitions are kept in code too, so category pages render even before the database has rows.

export { categories, categoryBySlug, zones, type Category } from "./categories";

export type Exhibitor = {
  slug: string;
  name: string;
  country: string | null;
  logo_url: string | null;
  website: string | null;
  description: string | null;
  description_th: string | null;
  category_slugs: string[];
  booth_no?: string | null;
  pavilion?: string | null;
  years: number[]; // Restech editions the company exhibited at
};

export type Product = {
  slug: string;
  name: string;
  description: string | null;
  description_th?: string | null;
  images: string[];
  specs: Record<string, string>;
  price_range: string | null;
  category_slug: string | null;
  organization: { slug: string; name: string } | null;
};

const ORG_FIELDS = "slug,name,country,logo_url,website,description,description_th,category_slugs,event_exhibitors(booth_no,pavilion,published,events(edition_year))";

type OrgRow = Omit<Exhibitor, "years" | "booth_no" | "pavilion"> & {
  event_exhibitors?: { booth_no: string | null; pavilion: string | null; published: boolean; events: { edition_year: number } | null }[];
};

function toExhibitor(r: OrgRow, currentYear: number): Exhibitor {
  const participations = (r.event_exhibitors ?? []).filter((p) => p.published && p.events);
  const current = participations.find((p) => p.events?.edition_year === currentYear);
  return {
    slug: r.slug,
    name: r.name,
    country: r.country,
    logo_url: r.logo_url,
    website: r.website,
    description: r.description,
    description_th: r.description_th ?? null,
    category_slugs: r.category_slugs ?? [],
    booth_no: current?.booth_no ?? null,
    pavilion: current?.pavilion ?? null,
    years: [...new Set(participations.map((p) => p.events!.edition_year))].sort((a, b) => b - a),
  };
}

export const CURRENT_YEAR = 2027;

/** Published exhibitors, optionally filtered by category. Returns [] when Supabase is not configured. */
export async function listExhibitors(opts: { category?: string } = {}): Promise<Exhibitor[]> {
  const db = getSupabase();
  if (!db) return [];
  let q = db.from("organizations").select(ORG_FIELDS).eq("published", true).order("name");
  if (opts.category) q = q.contains("category_slugs", [opts.category]);
  const { data, error } = await q;
  if (error) {
    console.error("[directory] listExhibitors", error);
    return [];
  }
  return (data as unknown as OrgRow[]).map((r) => toExhibitor(r, CURRENT_YEAR)).filter((e) => e.years.length > 0);
}

export async function getExhibitor(slug: string): Promise<(Exhibitor & { products: Product[] }) | null> {
  const db = getSupabase();
  if (!db) return null;
  const { data, error } = await db.from("organizations").select(ORG_FIELDS).eq("slug", slug).eq("published", true).maybeSingle();
  if (error || !data) return null;
  const ex = toExhibitor(data as unknown as OrgRow, CURRENT_YEAR);
  const { data: prods } = await db
    .from("products")
    .select("slug,name,description,images,specs,price_range,category_slug")
    .eq("organization_slug", slug)
    .eq("published", true)
    .order("name");
  return { ...ex, products: ((prods ?? []) as Omit<Product, "organization">[]).map((p) => ({ ...p, organization: { slug, name: ex.name } })) };
}

export async function getProduct(slug: string): Promise<Product | null> {
  const db = getSupabase();
  if (!db) return null;
  const { data, error } = await db
    .from("products")
    .select("slug,name,description,description_th,images,specs,price_range,category_slug,organizations(slug,name)")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();
  if (error || !data) return null;
  const { organizations, ...rest } = data as unknown as Product & { organizations: { slug: string; name: string } | null };
  return { ...rest, organization: organizations };
}

/** Slugs for sitemap.xml */
export async function directorySlugs(): Promise<{ exhibitors: string[]; products: string[] }> {
  const db = getSupabase();
  if (!db) return { exhibitors: [], products: [] };
  const [o, p] = await Promise.all([
    db.from("organizations").select("slug").eq("published", true),
    db.from("products").select("slug").eq("published", true),
  ]);
  return { exhibitors: (o.data ?? []).map((r) => r.slug), products: (p.data ?? []).map((r) => r.slug) };
}
