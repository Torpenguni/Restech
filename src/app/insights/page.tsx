import type { Metadata } from "next";
import { PageHero } from "@/components/Sections";
import { ArticleList, EmptyInsights, PillarNav } from "@/components/ArticleList";
import { listArticles } from "@/lib/insights";
import { photos } from "@/lib/site";

export const revalidate = 600;

export const metadata: Metadata = {
  title: "Restech Insights — Restaurant Technology, Equipment & Ingredient News",
  description: "News, buyer's guides, case studies and market reports for restaurant owners: POS, kitchen equipment, ingredients, packaging and more.",
  alternates: { canonical: "/insights" },
};

export default async function InsightsPage() {
  const items = await listArticles({ limit: 30 });
  return (
    <>
      <PageHero eyebrow="Media Centre" title="Restech Insights" intro="What restaurant owners need to know about technology, equipment, ingredients and suppliers — all year round." image={photos.seminar} />
      <section className="section-y">
        <div className="container-x space-y-8">
          <PillarNav />
          {items.length ? <ArticleList items={items} /> : <EmptyInsights />}
        </div>
      </section>
    </>
  );
}
