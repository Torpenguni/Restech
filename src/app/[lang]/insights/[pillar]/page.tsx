import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/Sections";
import { ArticleList, EmptyInsights, PillarNav } from "@/components/ArticleList";
import JsonLd from "@/components/JsonLd";
import { initLang, lp, t, tt } from "@/lib/i18n";
import { listArticles, pillarBySlug, pillars } from "@/lib/insights";
import { breadcrumbLd } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

export const revalidate = 600;
export const dynamicParams = false;
export const generateStaticParams = () => pillars.map((p) => ({ pillar: p.slug }));

type Props = { params: Promise<{ lang: string; pillar: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await initLang(params);
  const p = pillarBySlug((await params).pillar);
  if (!p) return {};
  const count = (await listArticles({ lang, pillar: p.slug, limit: 1 })).length;
  return pageMeta({ path: `/insights/${p.slug}`, title: `${t(p.name)} — Restech Insights`, description: t(p.intro), noindex: count === 0 });
}

export default async function PillarPage({ params }: Props) {
  const lang = await initLang(params);
  const p = pillarBySlug((await params).pillar);
  if (!p) notFound();
  const items = await listArticles({ lang, pillar: p.slug, limit: 60 });
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: tt("หน้าแรก", "Home"), path: lp("/") }, { name: "Insights", path: lp("/insights") }, { name: t(p.name), path: lp(`/insights/${p.slug}`) }])} />
      <PageHero eyebrow="Insights" title={t(p.name)} intro={t(p.intro)} crumbs={[{ label: "Insights", href: "/insights" }, { label: t(p.name) }]} />
      <section className="section-y">
        <div className="container-x space-y-8">
          <PillarNav active={p.slug} />
          {items.length ? <ArticleList items={items} /> : <EmptyInsights />}
        </div>
      </section>
    </>
  );
}
