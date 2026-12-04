import Link from "next/link";
import type { ArticleSummary } from "@/lib/insights";
import { pillarBySlug, pillars } from "@/lib/insights";
import { getLang, lp, t, tt } from "@/lib/i18n";

/* eslint-disable @next/next/no-img-element */
export const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString(getLang() === "th" ? "th-TH" : "en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Bangkok" });

export function ArticleList({ items }: { items: ArticleSummary[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((a) => {
        const p = pillarBySlug(a.pillar);
        return (
          <Link key={`${a.pillar}/${a.slug}`} href={lp(`/insights/${a.pillar}/${a.slug}`)} className="group overflow-hidden rounded-2xl border border-line bg-white hover:border-brand hover:shadow-lg">
            {a.cover_url && <img src={a.cover_url} alt="" className="aspect-[16/9] w-full object-cover" loading="lazy" />}
            <div className="p-5">
              <p className="eyebrow">{p ? t(p.name) : ""}{a.sponsor_name ? ` · ${tt("สนับสนุนโดยพาร์ทเนอร์", "Sponsored")}` : ""}</p>
              <h3 className="mt-2 font-semibold leading-snug group-hover:text-brand">{a.title}</h3>
              {a.excerpt && <p className="mt-2 line-clamp-3 text-sm text-ink/65">{a.excerpt}</p>}
              <p className="mt-3 text-xs text-ink/45">{fmtDate(a.published_at)}</p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

export function PillarNav({ active }: { active?: string }) {
  return (
    <nav aria-label={tt("หมวดบทความ", "Insights sections")} className="flex flex-wrap gap-2">
      <Link href={lp("/insights")} className={`rounded-full border px-4 py-2 text-sm ${!active ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-brand"}`}>{tt("ทั้งหมด", "All")}</Link>
      {pillars.map((p) => (
        <Link key={p.slug} href={lp(`/insights/${p.slug}`)} className={`rounded-full border px-4 py-2 text-sm ${active === p.slug ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-brand"}`}>{t(p.name)}</Link>
      ))}
    </nav>
  );
}

export function EmptyInsights() {
  return (
    <div className="rounded-2xl border border-dashed border-ink/20 bg-white/60 px-6 py-12 text-center">
      <p className="font-display text-xl font-semibold">{tt("บทความแรกเร็ว ๆ นี้", "First articles coming soon")}</p>
      <p className="mx-auto mt-2 max-w-xl text-sm text-ink/60">
        {tt("ข่าว คู่มือเลือกซื้อ และเคสร้านอาหาร เรื่องเทคโนโลยี อุปกรณ์ครัว และวัตถุดิบ สมัครรับข่าวสารเพื่ออ่านก่อนใคร", "News, buyer's guides and case studies on restaurant technology, kitchen equipment and ingredients. Subscribe to get them first.")}
      </p>
      <Link href={lp("/join-mailing-list")} className="btn-primary mt-6">{tt("รับข่าวสาร", "Join Mailing List")}</Link>
    </div>
  );
}
