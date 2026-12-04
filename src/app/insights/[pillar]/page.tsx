import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/Sections";
import { ArticleList, EmptyInsights, PillarNav } from "@/components/ArticleList";
import JsonLd from "@/components/JsonLd";
import { listArticles, pillarBySlug, pillars } from "@/lib/insights";
import { breadcrumbLd } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

export const revalidate = 600;
export const dynamicParams = false;
export const generateStaticParams = () => pillars.map((p) => ({ pillar: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ pillar: string }> }): Promise<Metadata> {
  const p = pillarBySlug((await params).pillar);
  if (!p) return {};
  const count = (await listArticles({ pillar: p.slug, limit: 1 })).length;
  return pageMeta({ path: `/insights/${p.slug}`, title: `${p.name} — Restech Insights`, description: p.intro, noindex: count === 0 });
}

export default async function PillarPage({ params }: { params: Promise<{ pillar: string }> }) {
  const p = pillarBySlug((await params).pillar);
  if (!p) notFound();
  const items = await listArticles({ pillar: p.slug, limit: 60 });
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Insights", path: "/insights" }, { name: p.name, path: `/insights/${p.slug}` }])} />
      <PageHero eyebrow="Insights" title={p.name} intro={p.intro}>
        <p className="text-sm text-white/60">{p.nameTh}</p>
      </PageHero>
      <section className="section-y">
        <div className="container-x space-y-8">
          <PillarNav active={p.slug} />
          {items.length ? <ArticleList items={items} /> : <EmptyInsights />}
        </div>
      </section>
    </>
  );
}
