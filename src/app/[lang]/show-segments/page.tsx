import { CategoryGrid, CtaBand, PageHero } from "@/components/Sections";
import { initLang, tt } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  await initLang(params);
  return pageMeta({
    path: "/show-segments",
    title: tt("หมวดสินค้าและโซนในงาน", "Show Sectors"),
    description: tt(
      "โซนสินค้าในงาน Restech 2027: ระบบ POS หุ่นยนต์เสิร์ฟอาหาร เทคโนโลยีการตลาด ระบบชำระเงิน อุปกรณ์ครัว วัตถุดิบ บรรจุภัณฑ์อาหาร แฟรนไชส์ อุปกรณ์ร้านกาแฟ OEM และบริการร้านอาหาร",
      "Restech show sectors: POS, robotics, marketing technology, payments, kitchen equipment, ingredients, packaging, franchises, café solutions, OEM, waste and services.",
    ),
  });
}

export default async function ShowSegments({ params }: Props) {
  await initLang(params);
  return (
    <>
      <PageHero
        eyebrow={tt("ข้อมูลงาน", "Show Information")}
        title={tt("หมวดสินค้าและโซนในงาน", "Show Sectors")}
        intro={tt("Restech จัดโซนตามระบบที่ร้านอาหารใช้ ทั้งหน้าร้านและหลังบ้าน เลือกหมวดเพื่อดูวิธีเลือกซื้อและรายชื่อผู้ออกบูธ", "Restech is organised around the systems a modern restaurant runs on. Pick a sector for buying advice and the exhibitor list.")}
      />
      <section className="bg-mist py-16"><div className="container-x"><CategoryGrid /></div></section>
      <CtaBand title={tt("หาโซนของคุณในงาน", "Find your sector on the show floor")} />
    </>
  );
}
