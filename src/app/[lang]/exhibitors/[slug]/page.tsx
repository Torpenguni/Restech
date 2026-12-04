import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import RfqForm from "@/components/forms/RfqForm";
import JsonLd from "@/components/JsonLd";
import { categoryBySlug, CURRENT_YEAR, getExhibitor } from "@/lib/directory";
import { initLang, lp, t, tt } from "@/lib/i18n";
import { abs, breadcrumbLd } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

/* eslint-disable @next/next/no-img-element */
export const revalidate = 3600;

type Props = { params: Promise<{ lang: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await initLang(params);
  const ex = await getExhibitor((await params).slug);
  if (!ex) return { title: tt("ไม่พบผู้ออกบูธ", "Exhibitor not found") };
  const desc = (lang === "th" ? ex.description_th ?? ex.description : ex.description ?? ex.description_th) ?? "";
  return pageMeta({
    path: `/exhibitors/${ex.slug}`,
    title: tt(`${ex.name} ผู้ออกบูธงาน Restech`, `${ex.name} — Exhibitor at Restech`),
    description: desc.slice(0, 155) || tt(`${ex.name} ออกบูธที่งาน Restech งานแสดงสินค้าเทคโนโลยีร้านอาหาร`, `${ex.name} exhibits at Restech, Thailand's restaurant technology expo.`),
  });
}

export default async function ExhibitorPage({ params }: Props) {
  const lang = await initLang(params);
  const ex = await getExhibitor((await params).slug);
  if (!ex) notFound();
  const description = lang === "th" ? ex.description_th ?? ex.description : ex.description ?? ex.description_th;
  const cats = ex.category_slugs.map(categoryBySlug).filter((c) => c !== undefined);
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([{ name: tt("หน้าแรก", "Home"), path: lp("/") }, { name: tt("ผู้ออกบูธ", "Exhibitors"), path: lp("/exhibitors") }, { name: ex.name, path: lp(`/exhibitors/${ex.slug}`) }]),
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            name: ex.name,
            url: ex.website ?? abs(lp(`/exhibitors/${ex.slug}`)),
            ...(ex.logo_url && { logo: ex.logo_url }),
            ...(description && { description }),
            ...(ex.country && { address: { "@type": "PostalAddress", addressCountry: ex.country } }),
          },
        ]}
      />
      <section className="bg-ink text-white">
        <div className="container-x py-10 md:py-16">
          <nav aria-label="Breadcrumb" className="mb-5 text-xs uppercase tracking-[0.18em] text-white/60">
            <Link href={lp("/")} className="hover:text-white">{tt("หน้าแรก", "Home")}</Link> / <Link href={lp("/exhibitors")} className="hover:text-white">{tt("ผู้ออกบูธ", "Exhibitors")}</Link> / <span className="text-white">{ex.name}</span>
          </nav>
          <div className="flex flex-col gap-6 md:flex-row md:items-center">
            {ex.logo_url && <div className="flex h-24 w-40 items-center justify-center rounded-2xl bg-white p-3"><img src={ex.logo_url} alt={`${ex.name} logo`} className="max-h-full max-w-full object-contain" /></div>}
            <div>
              <h1 className="font-display text-3xl font-semibold md:text-5xl">{ex.name}</h1>
              <p className="mt-3 text-white/70">
                {[ex.country, ex.pavilion].filter(Boolean).join(" · ")}
                {ex.years.includes(CURRENT_YEAR) ? ` · Restech ${CURRENT_YEAR}${ex.booth_no ? tt(` บูธ ${ex.booth_no}`, `, Booth ${ex.booth_no}`) : ""}` : ` · ${tt("เคยออกบูธ", "Past exhibitor")} (${ex.years.join(", ")})`}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {cats.map((c) => <Link key={c.slug} href={lp(`/exhibitors/category/${c.slug}`)} className="rounded-full border border-white/30 px-3 py-1 text-xs hover:bg-white/10">{t(c.name)}</Link>)}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section-y">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_380px]">
          <div className="space-y-10">
            {description && (
              <div>
                <h2 className="text-xl font-semibold md:text-2xl">{tt(`เกี่ยวกับ ${ex.name}`, `About ${ex.name}`)}</h2>
                <p className="mt-3 whitespace-pre-line leading-relaxed text-ink/75">{description}</p>
                {ex.website && <a href={ex.website} target="_blank" rel="noopener" className="mt-4 inline-block font-semibold text-brand hover:underline">{tt("เข้าเว็บไซต์ →", "Visit website →")}</a>}
              </div>
            )}
            {ex.products.length > 0 && (
              <div>
                <h2 className="text-xl font-semibold md:text-2xl">{tt("สินค้า", "Products")}</h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {ex.products.map((p) => (
                    <Link key={p.slug} href={lp(`/products/${p.slug}`)} className="group overflow-hidden rounded-2xl border border-line bg-white hover:border-brand">
                      {p.images[0] && <img src={p.images[0]} alt={p.name} className="aspect-[4/3] w-full object-cover" loading="lazy" />}
                      <div className="p-4">
                        <h3 className="font-semibold group-hover:text-brand">{p.name}</h3>
                        {p.price_range && <p className="mt-1 text-sm text-ink/60">{p.price_range}</p>}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
          <aside className="h-fit rounded-2xl border border-line bg-white p-6 lg:sticky lg:top-24">
            <h2 className="text-lg font-semibold">{tt("ติดต่อ / ขอใบเสนอราคา", "Contact / request a quote")}</h2>
            <p className="mb-5 mt-1 text-sm text-ink/60">{tt(`Restech จะส่งคำขอของคุณให้ ${ex.name}`, `Restech forwards your request to ${ex.name}.`)}</p>
            <RfqForm organization={ex.slug} lang={lang} />
          </aside>
        </div>
      </section>
    </>
  );
}
