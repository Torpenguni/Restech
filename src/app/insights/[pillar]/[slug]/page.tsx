import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/Sections";
import { fmtDate } from "@/components/ArticleList";
import JsonLd from "@/components/JsonLd";
import { categoryBySlug } from "@/lib/directory";
import { getArticle, pillarBySlug } from "@/lib/insights";
import { abs, breadcrumbLd, siteUrl } from "@/lib/schema";

/* eslint-disable @next/next/no-img-element */
export const revalidate = 600;

type Params = { params: Promise<{ pillar: string; slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { pillar, slug } = await params;
  const a = await getArticle(pillar, slug);
  if (!a) return { title: "Article not found" };
  return {
    title: a.title,
    description: a.excerpt ?? undefined,
    alternates: { canonical: `/insights/${pillar}/${slug}` },
    openGraph: { type: "article", publishedTime: a.published_at, modifiedTime: a.updated_at, images: a.cover_url ? [a.cover_url] : undefined },
  };
}

/** Sponsored articles: every outbound link gets rel="sponsored" (Google link policy). */
function markOutbound(html: string, sponsored: boolean) {
  return html.replace(/<a href="(https?:\/\/[^"]+)"/g, (m, url: string) =>
    url.startsWith(siteUrl) ? m : `<a href="${url}" target="_blank" rel="${sponsored ? "sponsored noopener" : "noopener"}"`,
  );
}

export default async function ArticlePage({ params }: Params) {
  const { pillar, slug } = await params;
  const p = pillarBySlug(pillar);
  const a = p ? await getArticle(pillar, slug) : null;
  if (!p || !a) notFound();
  const url = `/insights/${pillar}/${slug}`;
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Home", path: "/" }, { name: "Insights", path: "/insights" }, { name: p.name, path: `/insights/${p.slug}` }, { name: a.title, path: url }]),
          {
            "@context": "https://schema.org",
            "@type": p.schemaType,
            headline: a.title,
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
            <Link href="/insights" className="hover:text-brand">Insights</Link> / <Link href={`/insights/${p.slug}`} className="hover:text-brand">{p.name}</Link>
          </nav>
          {a.sponsor_name && <p className="mt-4 inline-block rounded-full bg-saffron/20 px-3 py-1 text-xs font-semibold">Sponsored by {a.sponsor_name}</p>}
          <h1 className="font-display mt-4 text-3xl font-semibold leading-tight md:text-5xl">{a.title}</h1>
          <p className="mt-4 text-sm text-ink/55">
            {a.author ? <>By {a.author.name} · </> : null}Published {fmtDate(a.published_at)}
            {a.updated_at.slice(0, 10) !== a.published_at.slice(0, 10) && <> · Updated {fmtDate(a.updated_at)}</>}
          </p>
          {a.excerpt && <p className="mt-6 rounded-2xl border-l-4 border-brand bg-white p-5 text-lg leading-relaxed">{a.excerpt}</p>}
          {a.cover_url && <img src={a.cover_url} alt="" className="mt-8 w-full rounded-2xl" />}
          <div className="prose-restech mt-8" dangerouslySetInnerHTML={{ __html: markOutbound(a.html, !!a.sponsor_name) }} />
          {a.faq.length > 0 && (
            <section className="mt-12">
              <h2 className="text-2xl font-semibold">FAQ</h2>
              <dl className="mt-4 space-y-4">
                {a.faq.map((f) => <div key={f.q}><dt className="font-semibold">{f.q}</dt><dd className="mt-1 text-ink/70">{f.a}</dd></div>)}
              </dl>
            </section>
          )}
          {a.related_category_slugs.length > 0 && (
            <section className="mt-12 rounded-2xl bg-mist p-6">
              <h2 className="font-semibold">Find these suppliers at Restech</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {a.related_category_slugs.map(categoryBySlug).filter((c) => c !== undefined).map((c) => (
                  <Link key={c.slug} href={`/exhibitors/category/${c.slug}`} className="rounded-full border border-line bg-white px-4 py-2 text-sm hover:border-brand">{c.name}</Link>
                ))}
              </div>
            </section>
          )}
          {a.sources.length > 0 && (
            <section className="mt-12 border-t border-line pt-6 text-sm">
              <h2 className="font-semibold">Sources</h2>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-ink/70">
                {a.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener" className="hover:text-brand hover:underline">{s.title}</a></li>)}
              </ol>
            </section>
          )}
        </div>
      </article>
      <CtaBand title="See it live at Restech 2027" text="26–28 August 2027 · IMPACT Exhibition Center, Muang Thong Thani" mode="register" />
    </>
  );
}
