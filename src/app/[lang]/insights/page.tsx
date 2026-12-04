import { PageHero } from "@/components/Sections";
import { ArticleList, EmptyInsights, PillarNav } from "@/components/ArticleList";
import { initLang, tt } from "@/lib/i18n";
import { listArticles } from "@/lib/insights";
import { pageMeta } from "@/lib/seo";
import { photos } from "@/lib/site";

export const revalidate = 600;

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const lang = await initLang(params);
  const count = (await listArticles({ lang, limit: 1 })).length;
  return pageMeta({
    path: "/insights",
    title: tt("ข่าวและบทความธุรกิจร้านอาหาร เทคโนโลยี อุปกรณ์ วัตถุดิบ", "Insights — Restaurant Tech, Equipment & Ingredient News"),
    description: tt(
      "ข่าว คู่มือเลือกซื้อ เคสร้านอาหาร และรายงานตลาด สำหรับเจ้าของร้านอาหาร: ระบบ POS อุปกรณ์ครัว วัตถุดิบ บรรจุภัณฑ์ และอื่น ๆ",
      "News, buyer's guides, case studies and market reports for restaurant owners: POS, kitchen equipment, ingredients, packaging and more.",
    ),
    noindex: count === 0,
  });
}

export default async function InsightsPage({ params }: Props) {
  const lang = await initLang(params);
  const items = await listArticles({ lang, limit: 30 });
  return (
    <>
      <PageHero eyebrow={tt("ข่าวสารและบทความ", "Media Centre")} title="Restech Insights" intro={tt("เรื่องที่เจ้าของร้านอาหารควรรู้ เกี่ยวกับเทคโนโลยี อุปกรณ์ วัตถุดิบ และซัพพลายเออร์ ตลอดทั้งปี", "What restaurant owners need to know about technology, equipment, ingredients and suppliers — all year round.")} image={photos.seminar} />
      <section className="section-y">
        <div className="container-x space-y-8">
          <PillarNav />
          {items.length ? <ArticleList items={items} /> : <EmptyInsights />}
        </div>
      </section>
    </>
  );
}
