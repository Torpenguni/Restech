import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { CtaBand, PageHero, SectionHead } from "@/components/Sections";
import { checkedOn, tradeShows2027 } from "@/content/trade-shows";
import { initLang, lp, t, tt } from "@/lib/i18n";
import { abs, breadcrumbLd, faqPageLd } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { localePath } from "@/lib/locale";

type Props = { params: Promise<{ lang: string }> };
const path = "/food-trade-shows-thailand-2027";

export async function generateMetadata({ params }: Props) {
  await initLang(params);
  return pageMeta({
    path,
    title: tt("ปฏิทินงานแสดงสินค้าอาหารและร้านอาหารในไทย ปี 2570", "Food & Restaurant Trade Shows in Thailand 2027"),
    description: tt(
      "รวมวันจัดงานแสดงสินค้าอาหาร ร้านอาหาร และโรงแรมในไทยปี 2570 ทั้ง THAIFEX – HOREC Asia, THAIFEX – Anuga Asia, ProPak Asia, TFBO, Restech, Fi Asia และ FHT พร้อมสถานที่และงานไหนเหมาะกับใคร",
      "Dates, venues and who should go: THAIFEX – HOREC Asia, THAIFEX – Anuga Asia, ProPak Asia, TFBO, Restech, Fi Asia Thailand and FHT — every major food, restaurant and hospitality trade show in Thailand in 2027.",
    ),
  });
}

const faqs = (lang: "th" | "en") =>
  lang === "th"
    ? [
        { q: "ปี 2570 มีงานแสดงสินค้าอาหารและร้านอาหารในไทยงานไหนบ้าง", a: `งานหลักได้แก่ ${tradeShows2027.map((s) => `${s.name} (${s.dates.th})`).join(", ")} ข้อมูลตรวจสอบจากเว็บไซต์ผู้จัดเมื่อ ${checkedOn.th}` },
        { q: "งานไหนเหมาะกับเจ้าของร้านอาหารที่สุด", a: "ถ้าต้องการระบบและอุปกรณ์สำหรับบริหารร้าน เช่น POS หุ่นยนต์ อุปกรณ์ครัว และบรรจุภัณฑ์ ดู Restech (ส.ค.) ถ้าธุรกิจเป็นโรงแรมหรือร้านอาหารที่ต้องการสินค้ากลุ่ม HORECA ครบ ดู THAIFEX – HOREC Asia (มี.ค.) หรือ FHT (ก.ย.) ถ้าต้องการหาวัตถุดิบจากผู้ผลิตจำนวนมาก ดู THAIFEX – Anuga Asia (พ.ค.)" },
        { q: "งานไหนจัดที่อิมแพ็ค เมืองทองธานี", a: "THAIFEX – HOREC Asia, THAIFEX – Anuga Asia, ProPak Asia และ Restech จัดที่อิมแพ็ค เมืองทองธานี ส่วน FHT และ Fi Asia Thailand จัดที่ศูนย์การประชุมแห่งชาติสิริกิติ์ และ TFBO จัดที่ไบเทค บางนา" },
      ]
    : [
        { q: "Which food and restaurant trade shows take place in Thailand in 2027?", a: `The main ones are ${tradeShows2027.map((s) => `${s.name} (${s.dates.en})`).join(", ")}. Dates checked on the organisers' own sites on ${checkedOn.en}.` },
        { q: "Which show suits restaurant owners best?", a: "For systems and equipment to run a restaurant — POS, robotics, kitchen equipment, packaging — Restech (August). For a full HORECA range for hotels and restaurants, THAIFEX – HOREC Asia (March) or FHT (September). For sourcing food and beverage from many producers, THAIFEX – Anuga Asia (May)." },
        { q: "Which shows are held at IMPACT Muang Thong Thani?", a: "THAIFEX – HOREC Asia, THAIFEX – Anuga Asia, ProPak Asia and Restech are at IMPACT Muang Thong Thani. FHT and Fi Asia Thailand are at the Queen Sirikit National Convention Center, and TFBO is at BITEC, Bang Na." },
      ];

export default async function TradeShowCalendar({ params }: Props) {
  const lang = await initLang(params);
  const items = faqs(lang);
  const listLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: tt("งานแสดงสินค้าอาหารและร้านอาหารในไทย ปี 2570", "Food & restaurant trade shows in Thailand, 2027"),
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    itemListElement: tradeShows2027.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: `${s.name} — ${s.dates[lang]}`, url: s.ours ? abs(localePath(lang, "/")) : s.url })),
  };
  return (
    <>
      <JsonLd
        data={[
          listLd,
          faqPageLd(items),
          breadcrumbLd([
            { name: tt("หน้าแรก", "Home"), path: localePath(lang, "/") },
            { name: tt("ปฏิทินงานแสดงสินค้า 2570", "Trade Show Calendar 2027"), path: localePath(lang, path) },
          ]),
        ]}
      />
      <PageHero
        eyebrow={tt("คู่มือผู้เข้าชม", "Visitor guide")}
        title={tt("ปฏิทินงานแสดงสินค้าอาหารและร้านอาหารในไทย ปี 2570", "Food & Restaurant Trade Shows in Thailand, 2027")}
        intro={tt(
          "งานแสดงสินค้าสำหรับธุรกิจอาหาร ร้านอาหาร และโรงแรมในไทยตลอดปี 2570 เรียงตามวันที่ พร้อมบอกว่าแต่ละงานเหมาะกับใคร",
          "Every major trade show for food, restaurant and hospitality businesses in Thailand in 2027, in date order, with who each one suits.",
        )}
      />
      <section className="section-y">
        <div className="container-x">
          <p className="mb-6 text-sm text-ink/60">
            {tt(`ตรวจสอบวันที่และสถานที่จากเว็บไซต์ผู้จัดแต่ละงานเมื่อ ${checkedOn.th} ผู้จัดอาจเปลี่ยนแปลงได้ โปรดตรวจสอบกับเว็บไซต์ทางการก่อนเดินทาง`, `Dates and venues checked on each organiser's site on ${checkedOn.en}. Organisers can change them, so confirm on the official site before you travel.`)}
          </p>
          <div className="overflow-x-auto rounded-2xl border border-line bg-white">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-mist text-xs uppercase tracking-wider text-ink/60">
                <tr>
                  <th className="px-4 py-3">{tt("งาน", "Show")}</th>
                  <th className="px-4 py-3">{tt("วันที่", "Dates")}</th>
                  <th className="px-4 py-3">{tt("สถานที่", "Venue")}</th>
                  <th className="px-4 py-3">{tt("เน้นอะไร", "Focus")}</th>
                  <th className="px-4 py-3">{tt("เหมาะกับ", "Best for")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {tradeShows2027.map((s) => (
                  <tr key={s.id} className={s.ours ? "bg-brand/5" : undefined}>
                    <td className="px-4 py-4 align-top font-semibold">
                      {s.ours ? (
                        <Link href={lp("/")} className="text-brand hover:underline">{s.name}</Link>
                      ) : (
                        <a href={s.url} target="_blank" rel="noopener" className="hover:text-brand hover:underline">{s.name}</a>
                      )}
                      <div className="mt-1 text-xs font-normal text-ink/50">{t(s.organiser)}</div>
                    </td>
                    <td className="whitespace-nowrap px-4 py-4 align-top">{t(s.dates)}</td>
                    <td className="px-4 py-4 align-top">{t(s.venue)}</td>
                    <td className="px-4 py-4 align-top text-ink/75">{t(s.focus)}</td>
                    <td className="px-4 py-4 align-top text-ink/75">{t(s.bestFor)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="bg-mist section-y">
        <div className="container-x prose-restech max-w-3xl">
          <h2>{tt("เลือกงานให้ตรงกับธุรกิจ", "Choosing the right show")}</h2>
          <p>
            {tt(
              "งานแต่ละงานในปฏิทินนี้มีผู้ออกบูธและผู้เข้าชมคนละกลุ่ม ถามตัวเองก่อนว่ากำลังจะไปหาอะไร: วัตถุดิบ ระบบและอุปกรณ์สำหรับร้าน แฟรนไชส์ หรือเครื่องจักรสำหรับโรงงาน แล้วเลือกงานที่ผู้ออกบูธส่วนใหญ่ขายสิ่งนั้น",
              "The shows on this calendar draw different exhibitors and visitors. Start with what you are looking for — ingredients, systems and equipment for a restaurant, a franchise, or factory machinery — then pick the show where most exhibitors sell that.",
            )}
          </p>
          <ul>
            <li>{tt("หาระบบ POS หุ่นยนต์ อุปกรณ์ครัว และบรรจุภัณฑ์สำหรับร้าน: Restech", "POS, robotics, kitchen equipment and packaging for a restaurant: Restech")}</li>
            <li>{tt("โรงแรมหรือร้านอาหารที่ต้องการสินค้ากลุ่ม HORECA ครบในงานเดียว: THAIFEX – HOREC Asia หรือ FHT", "A full HORECA range for a hotel or restaurant: THAIFEX – HOREC Asia or FHT")}</li>
            <li>{tt("หาวัตถุดิบและสินค้าอาหารจากผู้ผลิตจำนวนมาก หรือหาคู่ค้าส่งออก: THAIFEX – Anuga Asia", "Sourcing food from many producers, or export partners: THAIFEX – Anuga Asia")}</li>
            <li>{tt("ซื้อหรือขายแฟรนไชส์: TFBO", "Buying or selling a franchise: TFBO")}</li>
            <li>{tt("เครื่องจักรแปรรูปและบรรจุภัณฑ์สำหรับโรงงานหรือครัวกลาง: ProPak Asia", "Processing and packaging machinery for a factory or central kitchen: ProPak Asia")}</li>
          </ul>
          <p>
            {tt("ถ้ากำลังเลือกระหว่าง THAIFEX กับ Restech อ่านต่อที่ ", "Deciding between THAIFEX and Restech? Read ")}
            <Link href={lp("/thaifex-vs-restech")}>{tt("THAIFEX กับ Restech ต่างกันอย่างไร", "THAIFEX vs Restech: which should you visit?")}</Link>
          </p>
          <h2>{tt("คำถามที่พบบ่อย", "Frequently asked questions")}</h2>
          {items.map((f) => (
            <div key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </div>
      </section>
      <CtaBand title={tt("พบกันที่ Restech 2027 วันที่ 26–28 สิงหาคม 2570", "See you at Restech 2027, 26–28 August")} />
    </>
  );
}
