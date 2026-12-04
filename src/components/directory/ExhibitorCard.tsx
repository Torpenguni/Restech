import Link from "next/link";
import type { Exhibitor } from "@/lib/directory";
import { categories, categoryBySlug } from "@/lib/categories";
import { getLang, lp, t, tt } from "@/lib/i18n";

const CURRENT_YEAR = 2027;

/* eslint-disable @next/next/no-img-element */
export function ExhibitorCard({ ex }: { ex: Exhibitor }) {
  const isCurrent = ex.years.includes(CURRENT_YEAR);
  return (
    <Link href={lp(`/exhibitors/${ex.slug}`)} className="group flex flex-col rounded-2xl border border-line bg-white p-5 transition hover:border-brand hover:shadow-lg">
      <div className="flex h-16 items-center">
        {ex.logo_url ? <img src={ex.logo_url} alt={`${ex.name} logo`} className="max-h-16 max-w-[160px] object-contain" loading="lazy" /> : <span className="font-display text-lg font-semibold">{ex.name}</span>}
      </div>
      <h3 className="mt-4 font-semibold group-hover:text-brand">{ex.name}</h3>
      <p className="mt-1 text-xs text-ink/55">{[ex.country, ...ex.category_slugs.map((c) => { const cat = categoryBySlug(c); return cat && t(cat.short); })].filter(Boolean).join(" · ")}</p>
      <p className="mt-auto pt-4 text-xs font-semibold uppercase tracking-wider text-ink/50">
        {isCurrent ? (ex.booth_no ? tt(`บูธ ${ex.booth_no}`, `Booth ${ex.booth_no}`) : `Restech ${CURRENT_YEAR}`) : `${tt("เคยออกบูธ", "Past exhibitor")} · ${ex.years.join(", ")}`}
      </p>
    </Link>
  );
}

export function EmptyDirectory({ what }: { what?: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-ink/20 bg-white/60 px-6 py-10 text-center">
      <p className="font-display text-xl font-semibold">{what ? tt(`กำลังอัปเดตรายชื่อผู้ออกบูธหมวด${what}`, `The ${what} exhibitor list is being updated`) : tt("กำลังอัปเดตรายชื่อผู้ออกบูธ", "The exhibitor list is being updated")}</p>
      <p className="mx-auto mt-2 max-w-xl text-sm text-ink/60">
        {tt(`รายชื่อผู้ออกบูธ Restech ${CURRENT_YEAR} จะเผยแพร่เมื่อยืนยันบูธแล้ว อยากให้บริษัทของคุณอยู่ในหน้านี้?`, `Confirmed exhibitors for Restech ${CURRENT_YEAR} are published as stands are booked. Want your company here?`)}
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href={lp("/book-a-stand")} className="btn-primary">{tt("จองบูธ", "Book a Stand")}</Link>
        <Link href={lp("/visitor-registration")} className="btn-outline">{tt("ลงทะเบียนเข้าชม", "Register to Visit")}</Link>
      </div>
    </div>
  );
}

export function CategoryNav({ active }: { active?: string }) {
  const lang = getLang();
  return (
    <nav aria-label={tt("หมวดสินค้า", "Product categories")} className="flex flex-wrap gap-2">
      <Link href={lp("/exhibitors")} className={`rounded-full border px-4 py-2 text-sm ${!active ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-brand"}`}>{tt("ทั้งหมด", "All")}</Link>
      {categories.map((c) => (
        <Link key={c.slug} href={lp(`/exhibitors/category/${c.slug}`)} className={`rounded-full border px-4 py-2 text-sm ${active === c.slug ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-brand"}`}>{c.short[lang]}</Link>
      ))}
    </nav>
  );
}
