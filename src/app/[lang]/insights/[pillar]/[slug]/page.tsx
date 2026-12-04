import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/Sections";
import { fmtDate } from "@/components/ArticleList";
import JsonLd from "@/components/JsonLd";
import { categoryBySlug } from "@/lib/directory";
import { initLang, lp, t, tt } from "@/lib/i18n";
import { getArticle, pillarBySlug } from "@/lib/insights";
import { abs, breadcrumbLd, siteUrl } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

/* eslint-disable @next/next/no-img-element */
export const revalidate = 600;

type Params = { params: Promise<{ lang: string; pillar: string; slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const lang = await initLang(params);
  const { pillar, slug } = await params;
  const a = await getArticle(lang, pillar, slug);
  if (!a) return { title: tt("ไม่พบบทความ", "Article not found") };
  // Articles exist in one language only (no hreflang pair unless a translation is linked).
  const meta = pageMeta({ path: `/insights/${pillar}/${slug}`, title: a.title, description: a.excerpt ?? "", langs: [lang], type: "article", images: a.cover_url ? [a.cover_url] : undefined });
  return { ...meta, openGraph: { ...meta.openGraph, type: "article", publishedTime: a.published_at, modifiedTime: a.updated_at } };
}

/** Sponsored articles: every outbound link gets rel="sponsored" (Google link policy). */
function markOutbound(html: string, sponsored: boolean) {
  return html.replace(/<a href="(https?:\/\/[^"]+)"/g, (m, url: string) =>
    url.startsWith(siteUrl) ? m : `<a href="${url}" target="_blank" rel="${sponsored ? "sponsored noopener" : "noopener"}"`,
  );
}

export default async function ArticlePage({ params }: Params) {
  const lang = await initLang(params);
  const { pillar, slug } = await params;
  const p = pillarBySlug(pillar);
  const a = p ? await getArticle(lang, pillar, slug) : null;
  if (!p || !a) notFound();
  const url = lp(`/insights/${pillar}/${slug}`);
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([{ name: tt("หน้าแรก", "Home"), path: lp("/") }, { name: "Insights", path: lp("/insights") }, { name: t(p.name), path: lp(`/insights/${p.slug}`) }, { name: a.title, path: url }]),
          {
            "@context": "https://schema.org",
            "@type": p.schemaType,
            headline: a.title,
            inLanguage: lang === "th" ? "th-TH" : "en",
            description: a.excerpt,
            datePublished: a.published_at,
            dateModified: a.updated_at,
            mainEntityOfPage: abs(url),
            ...(a.cover_url && { image: [a.cover_url] }),
            author: a.author ? { "@type": "Person", name: a.author.name } : { "@id": `${siteUrl}/#organizer` },
            publisher: { "@id": `${siteUrl}/#organizer` },
          },
          ...(a.faq.length
            ? [{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: a.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }]
            : []),
        ]}
      />
      <article className="section-y">
        <div className="container-x max-w-3xl">
          <nav aria-label="Breadcrumb" className="text-xs uppercase tracking-[0.18em] text-ink/50">
            <Link href={lp("/insights")} className="hover:text-brand">Insights</Link> / <Link href={lp(`/insights/${p.slug}`)} className="hover:text-brand">{t(p.name)}</Link>
          </nav>
          {a.sponsor_name && <p className="mt-4 inline-block rounded-full bg-saffron/20 px-3 py-1 text-xs font-semibold">{tt("สนับสนุนโดย", "Sponsored by")} {a.sponsor_name}</p>}
          <h1 className="font-display mt-4 text-3xl font-semibold leading-tight md:text-5xl">{a.title}</h1>
          <p className="mt-4 text-sm text-ink/55">
            {a.author ? <>{tt("โดย", "By")} {a.author.name} · </> : null}{tt("เผยแพร่", "Published")} {fmtDate(a.published_at)}
            {a.updated_at.slice(0, 10) !== a.published_at.slice(0, 10) && <> · {tt("อัปเดต", "Updated")} {fmtDate(a.updated_at)}</>}
          </p>
          {a.excerpt && <p className="mt-6 rounded-2xl border-l-4 border-brand bg-white p-5 text-lg leading-relaxed">{a.excerpt}</p>}
          {a.cover_url && <img src={a.cover_url} alt="" className="mt-8 w-full rounded-2xl" />}
          <div className="prose-restech mt-8" dangerouslySetInnerHTML={{ __html: markOutbound(a.html, !!a.sponsor_name) }} />
          {a.faq.length > 0 && (
            <section className="mt-12">
              <h2 className="text-2xl font-semibold">{tt("คำถามที่พบบ่อย", "FAQ")}</h2>
              <dl className="mt-4 space-y-4">
                {a.faq.map((f) => <div key={f.q}><dt className="font-semibold">{f.q}</dt><dd className="mt-1 text-ink/70">{f.a}</dd></div>)}
              </dl>
            </section>
          )}
          {a.related_category_slugs.length > 0 && (
            <section className="mt-12 rounded-2xl bg-mist p-6">
              <h2 className="font-semibold">{tt("พบซัพพลายเออร์เหล่านี้ที่งาน Restech", "Find these suppliers at Restech")}</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {a.related_category_slugs.map(categoryBySlug).filter((c) => c !== undefined).map((c) => (
                  <Link key={c.slug} href={lp(`/exhibitors/category/${c.slug}`)} className="rounded-full border border-line bg-white px-4 py-2 text-sm hover:border-brand">{t(c.name)}</Link>
                ))}
              </div>
            </section>
          )}
          {a.sources.length > 0 && (
            <section className="mt-12 border-t border-line pt-6 text-sm">
              <h2 className="font-semibold">{tt("แหล่งอ้างอิง", "Sources")}</h2>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-ink/70">
                {a.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener" className="hover:text-brand hover:underline">{s.title}</a></li>)}
              </ol>
            </section>
          )}
        </div>
      </article>
      <CtaBand title={tt("ดูของจริงที่งาน Restech 2027", "See it live at Restech 2027")} text={tt("26–28 สิงหาคม 2570 · อิมแพ็ค เมืองทองธานี", "26–28 August 2027 · IMPACT Exhibition Center, Muang Thong Thani")} mode="register" />
    </>
  );
}
