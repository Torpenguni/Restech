import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { marked } from "marked";
import { CtaBand, Faq, PageHero } from "@/components/Sections";
import { CategoryNav, EmptyDirectory, ExhibitorCard } from "@/components/directory/ExhibitorCard";
import JsonLd from "@/components/JsonLd";
import { hubs } from "@/content/hubs";
import { categories, categoryBySlug, listExhibitors } from "@/lib/directory";
import { initLang, lp, t, tt, type Lang } from "@/lib/i18n";
import { listArticles } from "@/lib/insights";
import { abs, breadcrumbLd, faqPageLd } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

export const revalidate = 3600;
export const dynamicParams = false;
export const generateStaticParams = () => categories.map((c) => ({ slug: c.slug }));

type Props = { params: Promise<{ lang: string; slug: string }> };

const hubFor = (slug: string, lang: Lang) => hubs[slug]?.[lang];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await initLang(params);
  const c = categoryBySlug((await params).slug);
  if (!c) return {};
  const hub = hubFor(c.slug, lang);
  // A hub with written buying advice is indexable on its own; without it, only once exhibitors are listed.
  const count = hub ? 1 : (await listExhibitors({ category: c.slug })).length;
  return pageMeta({
    path: `/exhibitors/category/${c.slug}`,
    title: hub?.metaTitle ?? tt(`${c.name.th} สำหรับร้านอาหาร | ผู้ออกบูธ Restech`, `${c.name.en} Suppliers for Restaurants in Thailand`),
    description: hub?.metaDescription ?? `${t(c.intro)} ${tt("พบผู้ให้บริการได้ที่งาน Restech 2027", "Meet suppliers at Restech 2027, Thailand's restaurant technology expo.")}`,
    noindex: count === 0,
  });
}

export default async function CategoryPage({ params }: Props) {
  const lang = await initLang(params);
  const c = categoryBySlug((await params).slug);
  if (!c) notFound();
  const hub = hubFor(c.slug, lang);
  const [exhibitors, guides] = await Promise.all([listExhibitors({ category: c.slug }), listArticles({ lang, pillar: "guides", category: c.slug, limit: 5 })]);
  const path = lp(`/exhibitors/category/${c.slug}`);
  const html = hub ? await marked.parse(hub.body) : null;
  const related = categories.filter((x) => x.zone === c.zone && x.slug !== c.slug);
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([{ name: tt("หน้าแรก", "Home"), path: lp("/") }, { name: tt("ผู้ออกบูธ", "Exhibitors"), path: lp("/exhibitors") }, { name: t(c.name), path }]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: hub?.h1 ?? t(c.name),
            description: hub?.metaDescription ?? t(c.intro),
            url: abs(path),
            inLanguage: lang === "th" ? "th-TH" : "en",
            isPartOf: { "@id": `${abs("/")}#website` },
            about: { "@id": `${abs("/")}#event` },
            mainEntity: { "@type": "ItemList", itemListElement: exhibitors.map((e, i) => ({ "@type": "ListItem", position: i + 1, url: abs(lp(`/exhibitors/${e.slug}`)), name: e.name })) },
          },
          ...(hub?.faq.length ? [faqPageLd(hub.faq)] : []),
        ]}
      />
      <PageHero
        eyebrow={tt("ผู้ออกบูธ", "Exhibitors")}
        title={hub?.h1 ?? t(c.name)}
        intro={hub?.lead ?? t(c.intro)}
        crumbs={[{ label: tt("ผู้ออกบูธ", "Exhibitors"), href: "/exhibitors" }, { label: t(c.name) }]}
      >
        <a href="#exhibitors" className="btn-primary uppercase">{tt("ดูรายชื่อผู้ออกบูธ", "See exhibitors")}</a>
        <Link href={lp("/visitor-registration")} className="btn-ghost uppercase">{tt("ลงทะเบียนเข้าชมฟรี", "Register free")}</Link>
      </PageHero>

      {html && (
        <section className="section-y">
          <div className="container-x grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
            <article className="prose-restech max-w-3xl" dangerouslySetInnerHTML={{ __html: html }} />
            <aside className="h-fit space-y-3 rounded-2xl bg-mist p-6 text-sm lg:sticky lg:top-28">
              <p className="font-semibold">{tt("หมวดที่เกี่ยวข้อง", "Related categories")}</p>
              <ul className="space-y-2">
                {related.map((r) => <li key={r.slug}><Link href={lp(`/exhibitors/category/${r.slug}`)} className="text-ink/70 hover:text-brand">{t(r.name)}</Link></li>)}
              </ul>
            </aside>
          </div>
        </section>
      )}

      <section id="exhibitors" className={`section-y scroll-mt-24 ${html ? "bg-mist" : ""}`}>
        <div className="container-x space-y-8">
          <h2 className="h2">{tt(`ผู้ออกบูธหมวด${c.name.th}`, `${c.name.en} exhibitors`)}</h2>
          <CategoryNav active={c.slug} />
          {exhibitors.length === 0 ? (
            <EmptyDirectory what={t(c.short)} />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{exhibitors.map((ex) => <ExhibitorCard key={ex.slug} ex={ex} />)}</div>
          )}
          {guides.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold">{tt("คู่มือเลือกซื้อ", "Buyer's guides")}</h2>
              <ul className="mt-4 space-y-2">
                {guides.map((g) => <li key={g.slug}><Link href={lp(`/insights/${g.pillar}/${g.slug}`)} className="font-medium text-brand hover:underline">{g.title}</Link></li>)}
              </ul>
            </div>
          )}
        </div>
      </section>

      {hub && hub.faq.length > 0 && (
        <section className="section-y">
          <div className="container-x">
            <h2 className="h2 mb-6 text-center">{tt("คำถามที่พบบ่อย", "Frequently asked questions")}</h2>
            <Faq items={hub.faq} />
          </div>
        </section>
      )}

      <CtaBand title={tt(`ออกบูธในหมวด${c.name.th}`, `Exhibit in ${c.name.en}`)} text={tt("พบเจ้าของร้านอาหารและผู้บริหารเชนในที่เดียว", "Meet restaurant owners and chain buyers in one place.")} mode="both" />
    </>
  );
}
