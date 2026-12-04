import type { Metadata } from "next";
import { PageHero } from "@/components/Sections";
import { CategoryNav, EmptyDirectory, ExhibitorCard } from "@/components/directory/ExhibitorCard";
import JsonLd from "@/components/JsonLd";
import { CURRENT_YEAR, listExhibitors } from "@/lib/directory";
import { breadcrumbLd } from "@/lib/schema";
import { photos } from "@/lib/site";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Exhibitor List — Restaurant Suppliers",
  description: "Find restaurant technology, kitchen equipment, ingredient and packaging suppliers exhibiting at Restech, Thailand's restaurant technology expo.",
  alternates: { canonical: "/exhibitors" },
  robots: { index: true, follow: true },
};

export default async function ExhibitorsPage() {
  const all = await listExhibitors();
  const current = all.filter((e) => e.years.includes(CURRENT_YEAR));
  const past = all.filter((e) => !e.years.includes(CURRENT_YEAR));
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Exhibitors", path: "/exhibitors" }])} />
      <PageHero eyebrow="Show Information" title="Exhibitor List" intro="Restaurant technology, kitchen equipment, ingredients, packaging and services — browse by category and request a quotation directly." image={photos.boothCrowd} />
      <section className="section-y">
        <div className="container-x space-y-10">
          <CategoryNav />
          {all.length === 0 ? (
            <EmptyDirectory />
          ) : (
            <>
              {current.length > 0 && (
                <div>
                  <h2 className="h2">Exhibiting at Restech {CURRENT_YEAR}</h2>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{current.map((ex) => <ExhibitorCard key={ex.slug} ex={ex} />)}</div>
                </div>
              )}
              {past.length > 0 && (
                <div>
                  <h2 className="h2">Past exhibitors</h2>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{past.map((ex) => <ExhibitorCard key={ex.slug} ex={ex} />)}</div>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
