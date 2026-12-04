import { pageMeta } from "@/lib/seo";
import { CtaBand, PageHero, SegmentGrid } from "@/components/Sections";

export const metadata = pageMeta({ path: "/show-segments", title: "Show Zones", description: "Restech show zones: restaurant management technology, marketing, financial systems, kitchen equipment, suppliers, franchise and future restaurant models." });

export default function ShowSegments() {
  return (
    <>
      <PageHero eyebrow="Show Information" title="Show Segments" intro="Restech is organised around the systems a modern restaurant runs on — front of house and back of house." />
      <section className="bg-mist py-16"><div className="container-x"><SegmentGrid /></div></section>
      <CtaBand title="Find your segment on the show floor" />
    </>
  );
}
