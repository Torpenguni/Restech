import Link from "next/link";
import type { ArticleSummary } from "@/lib/insights";
import { pillarBySlug, pillars } from "@/lib/insights";

/* eslint-disable @next/next/no-img-element */
export const fmtDate = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Bangkok" });

export function ArticleList({ items }: { items: ArticleSummary[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((a) => (
        <Link key={`${a.pillar}/${a.slug}`} href={`/insights/${a.pillar}/${a.slug}`} className="group overflow-hidden rounded-2xl border border-line bg-white hover:border-brand hover:shadow-lg">
          {a.cover_url && <img src={a.cover_url} alt="" className="aspect-[16/9] w-full object-cover" loading="lazy" />}
          <div className="p-5">
            <p className="eyebrow">{pillarBySlug(a.pillar)?.name}{a.sponsor_name ? " · Sponsored" : ""}</p>
            <h3 className="mt-2 font-semibold leading-snug group-hover:text-brand">{a.title}</h3>
            {a.excerpt && <p className="mt-2 line-clamp-3 text-sm text-ink/65">{a.excerpt}</p>}
            <p className="mt-3 text-xs text-ink/45">{fmtDate(a.published_at)}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}

export function PillarNav({ active }: { active?: string }) {
  return (
    <nav aria-label="Insights sections" className="flex flex-wrap gap-2">
      <Link href="/insights" className={`rounded-full border px-4 py-2 text-sm ${!active ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-brand"}`}>All</Link>
      {pillars.map((p) => (
        <Link key={p.slug} href={`/insights/${p.slug}`} className={`rounded-full border px-4 py-2 text-sm ${active === p.slug ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-brand"}`}>{p.name}</Link>
      ))}
    </nav>
  );
}

export function EmptyInsights() {
  return (
    <div className="rounded-2xl border border-dashed border-ink/20 bg-white/60 px-6 py-12 text-center">
      <p className="font-display text-xl font-semibold">First articles coming soon</p>
      <p className="mx-auto mt-2 max-w-xl text-sm text-ink/60">News, buyer&apos;s guides and case studies on restaurant technology, kitchen equipment and ingredients. Subscribe to get them first.</p>
      <Link href="/join-mailing-list" className="btn-primary mt-6">Join Mailing List</Link>
    </div>
  );
}
