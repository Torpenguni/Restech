import { CategoryGrid, PageHero } from "@/components/Sections";
import { CategoryNav, EmptyDirectory, ExhibitorCard } from "@/components/directory/ExhibitorCard";
import JsonLd from "@/components/JsonLd";
import { CURRENT_YEAR, listExhibitors } from "@/lib/directory";
import { initLang, lp, tt } from "@/lib/i18n";
import { breadcrumbLd } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { photos } from "@/lib/site";

export const revalidate = 3600;

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  await initLang(params);
  return pageMeta({
    path: "/exhibitors",
    title: tt("รายชื่อผู้ออกบูธ ซัพพลายเออร์ร้านอาหาร", "Exhibitor List — Restaurant Suppliers"),
    description: tt(
      "รายชื่อผู้ออกบูธงาน Restech: ระบบ POS หุ่นยนต์เสิร์ฟอาหาร อุปกรณ์ครัว วัตถุดิบ บรรจุภัณฑ์อาหาร แฟรนไชส์ และบริการสำหรับร้านอาหาร ค้นตามหมวดและขอใบเสนอราคาได้โดยตรง",
      "Find restaurant technology, kitchen equipment, ingredient and packaging suppliers exhibiting at Restech, Thailand's restaurant technology expo.",
    ),
  });
}

export default async function ExhibitorsPage({ params }: Props) {
  await initLang(params);
  const all = await listExhibitors();
  const current = all.filter((e) => e.years.includes(CURRENT_YEAR));
  const past = all.filter((e) => !e.years.includes(CURRENT_YEAR));
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: tt("หน้าแรก", "Home"), path: lp("/") }, { name: tt("ผู้ออกบูธ", "Exhibitors"), path: lp("/exhibitors") }])} />
      <PageHero
        eyebrow={tt("ข้อมูลงาน", "Show Information")}
        title={tt("รายชื่อผู้ออกบูธ", "Exhibitor List")}
        intro={tt("เทคโนโลยีร้านอาหาร อุปกรณ์ครัว วัตถุดิบ บรรจุภัณฑ์ แฟรนไชส์ และบริการ ค้นตามหมวดและขอใบเสนอราคาได้โดยตรง", "Restaurant technology, kitchen equipment, ingredients, packaging and services — browse by category and request a quotation directly.")}
        image={photos.boothCrowd}
      />
      <section className="section-y">
        <div className="container-x space-y-10">
          {all.length === 0 ? (
            <>
              <CategoryGrid />
              <EmptyDirectory />
            </>
          ) : (
            <>
              <CategoryNav />
              {current.length > 0 && (
                <div>
                  <h2 className="h2">{tt(`ผู้ออกบูธ Restech ${CURRENT_YEAR}`, `Exhibiting at Restech ${CURRENT_YEAR}`)}</h2>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{current.map((ex) => <ExhibitorCard key={ex.slug} ex={ex} />)}</div>
                </div>
              )}
              {past.length > 0 && (
                <div>
                  <h2 className="h2">{tt("ผู้ออกบูธปีที่ผ่านมา", "Past exhibitors")}</h2>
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
