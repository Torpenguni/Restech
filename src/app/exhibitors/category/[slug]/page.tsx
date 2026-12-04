import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand, PageHero } from "@/components/Sections";
import { CategoryNav, EmptyDirectory, ExhibitorCard } from "@/components/directory/ExhibitorCard";
import JsonLd from "@/components/JsonLd";
import { categories, categoryBySlug, listExhibitors } from "@/lib/directory";
import { listArticles } from "@/lib/insights";
import { abs, breadcrumbLd } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

export const revalidate = 3600;
export const dynamicParams = false;
export const generateStaticParams = () => categories.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = categoryBySlug((await params).slug);
  if (!c) return {};
  const count = (await listExhibitors({ category: c.slug })).length;
  return pageMeta({
    path: `/exhibitors/category/${c.slug}`,
    title: `${c.name} Suppliers for Restaurants in Thailand`,
    description: `${c.intro} Meet ${c.name} suppliers at Restech, Thailand's restaurant technology expo.`,
    noindex: count === 0, // an empty category page is thin content
  });
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const c = categoryBySlug((await params).slug);
  if (!c) notFound();
  const [exhibitors, guides] = await Promise.all([listExhibitors({ category: c.slug }), listArticles({ pillar: "guides", category: c.slug, limit: 5 })]);
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Home", path: "/" }, { name: "Exhibitors", path: "/exhibitors" }, { name: c.name, path: `/exhibitors/category/${c.slug}` }]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: `${c.name} suppliers`,
            description: c.intro,
            url: abs(`/exhibitors/category/${c.slug}`),
            mainEntity: { "@type": "ItemList", itemListElement: exhibitors.map((e, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/exhibitors/${e.slug}`), name: e.name })) },
          },
        ]}
      />
      <PageHero eyebrow="Exhibitors" title={c.name} intro={c.intro}>
        <p className="text-sm text-white/60">{c.nameTh}</p>
      </PageHero>
      <section className="section-y">
        <div className="container-x space-y-10">
          <CategoryNav active={c.slug} />
          {exhibitors.length === 0 ? (
            <EmptyDirectory what={`${c.name} exhibitor`} />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{exhibitors.map((ex) => <ExhibitorCard key={ex.slug} ex={ex} />)}</div>
          )}
          {guides.length > 0 && (
            <div>
              <h2 className="h2">Buyer&apos;s guides</h2>
              <ul className="mt-4 space-y-2">
                {guides.map((g) => (
                  <li key={g.slug}><Link href={`/insights/${g.pillar}/${g.slug}`} className="font-medium text-brand hover:underline">{g.title}</Link></li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
      <CtaBand title={`Exhibit in ${c.name}`} text="Meet restaurant owners and chain buyers in one place." mode="exhibit" />
    </>
  );
}
