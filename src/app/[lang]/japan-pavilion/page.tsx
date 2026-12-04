import Link from "next/link";
import { CardGrid, CtaBand, PageHero, SectionHead } from "@/components/Sections";
import JsonLd from "@/components/JsonLd";
import { initLang, lp, t, tt } from "@/lib/i18n";
import { breadcrumbLd } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { event, photos } from "@/lib/site";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  await initLang(params);
  return pageMeta({
    path: "/japan-pavilion",
    title: tt("Japan Pavilion อุปกรณ์และวัตถุดิบจากญี่ปุ่น", "Japan Pavilion — Japanese Food-Service Equipment"),
    description: tt(
      "โซนอุปกรณ์ครัว วัตถุดิบ และเทคโนโลยีร้านอาหารจากญี่ปุ่นในงาน Restech 2027 สำหรับเจ้าของร้านอาหารและผู้บริหารเชนในไทย 日本企業向けパビリオン。",
      "A dedicated pavilion for Japanese kitchen equipment, ingredients and restaurant technology, facing Thai restaurant owners and chain buyers. 日本企業向けパビリオン。",
    ),
  });
}

const whyTh = [
  { title: "พบคนตัดสินใจในธุรกิจร้านอาหาร", desc: "ผู้เข้าชม Restech คือเจ้าของร้านอาหารและคาเฟ่ ผู้บริหารเชน และฝ่ายอาหารและเครื่องดื่มของโรงแรม ซึ่งเป็นคนเลือกอุปกรณ์และซัพพลายเออร์" },
  { title: "หนึ่งโซน หนึ่งเรื่องราว", desc: "ออกบูธร่วมกับแบรนด์ญี่ปุ่นอื่นในโซนเดียวที่ผู้ซื้อหาเจอได้ง่ายบนแผนผัง" },
  { title: "ทีมงานพูดภาษาญี่ปุ่น", desc: "Penguin X มีผู้แทนที่ดูแลการติดต่อ การจอง และการประสานงานหน้างานเป็นภาษาญี่ปุ่น" },
  { title: "อยู่ในรายชื่อผู้ออกบูธตลอดปี", desc: "ผู้ออกบูธใน Pavilion ได้หน้าบริษัทและหน้าสินค้าบน restechexpo.com ที่ยังอยู่หลังจบงาน" },
];

const why = [
  { title: "Meet restaurant decision-makers", desc: "Restech visitors are restaurant and café owners, chain operators and hotel F&B teams — the people who choose equipment and suppliers." },
  { title: "One pavilion, one story", desc: "Exhibit alongside other Japanese brands in a single, clearly signed zone that buyers can find on the floor plan." },
  { title: "Japanese-speaking support", desc: "Penguin X has a Japanese-speaking representative who handles enquiries, booking and on-site coordination in Japanese." },
  { title: "Directory listing all year", desc: "Every pavilion exhibitor gets a company page and product pages on restechexpo.com that stay online after the show." },
];

export default async function JapanPavilionPage({ params }: Props) {
  const lang = await initLang(params);
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: tt("หน้าแรก", "Home"), path: lp("/") }, { name: "Japan Pavilion", path: lp("/japan-pavilion") }])} />
      <PageHero
        eyebrow={tt("ผู้ออกบูธ", "Exhibitor")}
        title="Japan Pavilion"
        intro={tt(`อุปกรณ์ครัว วัตถุดิบ และเทคโนโลยีร้านอาหารจากญี่ปุ่นในโซนเดียว ที่งาน Restech 2027 วันที่ ${t(event.dateLabel)} ${t(event.venue)}`, `Japanese kitchen equipment, ingredients and restaurant technology in one zone at Restech 2027, ${t(event.dateLabel)}, ${t(event.venue)}.`)}
        image={photos.exhibitorDemo}
      >
        <Link href={lp("/book-a-stand?pavilion=japan")} className="btn-primary uppercase">{tt("สอบถาม Japan Pavilion", "Enquire about the Japan Pavilion")}</Link>
      </PageHero>

      <section className="section-y">
        <div className="container-x">
          <SectionHead eyebrow={tt("ทำไมต้องออกบูธ", "Why exhibit")} title={tt("เข้าถึงผู้ซื้อในธุรกิจร้านอาหารไทย", "Reach Thailand's restaurant buyers")} />
          <CardGrid items={lang === "th" ? whyTh : why} />
        </div>
      </section>

      <section lang="ja" className="section-y bg-mist">
        <div className="container-x max-w-3xl">
          <p className="eyebrow">日本語</p>
          <h2 className="h2 mt-2">ジャパン・パビリオン出展のご案内</h2>
          <div className="mt-6 space-y-4 leading-relaxed text-ink/80">
            <p>Restech（レステック）は、タイの飲食店経営者・チェーン本部・ホテルF&amp;B担当者を対象とした、レストラン向けテクノロジーと設備の専門展示会です。</p>
            <p>Restech 2027では、日本の厨房機器・食材・飲食店向けテクノロジーを紹介する「ジャパン・パビリオン」を設置する予定です。会期は2027年8月26日〜28日、会場はインパクト・ムアントンタニです。</p>
            <p>出展のご相談・お見積りは、日本語対応の担当者が承ります。下記フォームまたはメールにてお問い合わせください。</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={lp("/book-a-stand?pavilion=japan")} className="btn-primary">出展のお問い合わせ</Link>
            <a href={`mailto:${event.email}?subject=Japan%20Pavilion%20Restech%202027`} className="btn-outline">メールで問い合わせる</a>
          </div>
        </div>
      </section>

      <CtaBand title={tt("นำแบรนด์ของคุณไปพบเจ้าของร้านอาหารไทย", "Bring your brand to Thai restaurant owners")} mode="exhibit" />
    </>
  );
}
