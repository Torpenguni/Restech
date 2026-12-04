import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { CtaBand, PageHero } from "@/components/Sections";
import { checkedOn, tradeShows2027 } from "@/content/trade-shows";
import { initLang, lp, t, tt } from "@/lib/i18n";
import { breadcrumbLd, faqPageLd } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { localePath, type Tx } from "@/lib/locale";

type Props = { params: Promise<{ lang: string }> };
const path = "/thaifex-vs-restech";

export async function generateMetadata({ params }: Props) {
  await initLang(params);
  return pageMeta({
    path,
    title: tt("THAIFEX กับ Restech ต่างกันอย่างไร ควรไปงานไหน", "THAIFEX vs Restech: Which Trade Show Should You Visit?"),
    description: tt(
      "เทียบ THAIFEX – HOREC Asia, THAIFEX – Anuga Asia และ Restech ปี 2570 ทั้งวันที่ สถานที่ สินค้าในงาน ใครเข้าได้ และงานไหนเหมาะกับธุรกิจแบบไหน",
      "THAIFEX – HOREC Asia, THAIFEX – Anuga Asia and Restech compared for 2027: dates, venues, what is on show, who can attend and which suits your business.",
    ),
  });
}

const show = (id: string) => tradeShows2027.find((s) => s.id === id)!;
const horec = show("thaifex-horec");
const anuga = show("thaifex-anuga");
const restech = show("restech");

type Row = { label: Tx; horec: Tx; anuga: Tx; restech: Tx };
const rows: Row[] = [
  { label: { th: "วันที่ปี 2570", en: "2027 dates" }, horec: horec.dates, anuga: anuga.dates, restech: restech.dates },
  { label: { th: "สถานที่", en: "Venue" }, horec: horec.venue, anuga: anuga.venue, restech: restech.venue },
  { label: { th: "ผู้จัด", en: "Organiser" }, horec: horec.organiser, anuga: anuga.organiser, restech: restech.organiser },
  { label: { th: "เน้นอะไร", en: "Focus" }, horec: horec.focus, anuga: anuga.focus, restech: restech.focus },
  { label: { th: "เหมาะกับ", en: "Best for" }, horec: horec.bestFor, anuga: anuga.bestFor, restech: restech.bestFor },
  {
    label: { th: "ใครเข้าได้", en: "Who can attend" },
    horec: { th: "ผู้เข้าชมสายธุรกิจ ลงทะเบียนฟรี", en: "Trade visitors, free registration" },
    anuga: { th: "ผู้เข้าชมสายธุรกิจ ปี 2569 วันสุดท้ายเปิดให้ประชาชนทั่วไปด้วย ตารางปี 2570 ดูที่เว็บไซต์ผู้จัด", en: "Trade visitors; in 2026 the final day was also open to the public. Check the organiser's site for 2027" },
    restech: { th: "ผู้ประกอบการและบุคคลในธุรกิจ อายุ 18 ปีขึ้นไป ลงทะเบียนฟรี", en: "Industry professionals aged 18+, free registration" },
  },
];

const faqs = (lang: "th" | "en") =>
  lang === "th"
    ? [
        { q: "THAIFEX กับ Restech ต่างกันอย่างไร", a: "THAIFEX มีสองงาน THAIFEX – HOREC Asia (2–5 มี.ค. 2570) เป็นงานสินค้าสำหรับโรงแรม ร้านอาหาร คาเฟ่ และจัดเลี้ยง ส่วน THAIFEX – Anuga Asia (25–29 พ.ค. 2570) เป็นงานอาหารและเครื่องดื่มขนาดใหญ่ที่เน้นการซื้อขายและส่งออก Restech (26–28 ส.ค. 2570) เน้นสิ่งที่ร้านอาหารใช้ทำธุรกิจ เช่น ระบบ POS หุ่นยนต์ อุปกรณ์ครัว บรรจุภัณฑ์ และแฟรนไชส์ ทั้งสามงานจัดที่อิมแพ็ค เมืองทองธานี" },
        { q: "เจ้าของร้านอาหารควรไปงานไหน", a: "ถ้ากำลังหาระบบและอุปกรณ์สำหรับบริหารร้าน ไป Restech ถ้าต้องการดูสินค้ากลุ่ม HORECA ครบทั้งโรงแรมและร้านอาหาร ไป THAIFEX – HOREC Asia ถ้าต้องการหาวัตถุดิบจากผู้ผลิตจำนวนมาก ไป THAIFEX – Anuga Asia งานจัดคนละช่วงของปี จึงไปได้มากกว่าหนึ่งงาน" },
        { q: "THAIFEX เปิดให้คนทั่วไปเข้าไหม", a: "THAIFEX – Anuga Asia ปี 2569 เปิดให้ประชาชนทั่วไปเข้าในวันสุดท้าย วันอื่นสำหรับผู้เข้าชมสายธุรกิจ ตารางปี 2570 ให้ตรวจสอบที่ thaifex-anuga.com" },
        { q: "Restech เปิดให้คนทั่วไปเข้าไหม", a: "Restech เป็นงานสำหรับผู้ประกอบการและบุคคลในธุรกิจ อายุ 18 ปีขึ้นไป ลงทะเบียนเข้าชมฟรีที่หน้าลงทะเบียนเข้าชม" },
      ]
    : [
        { q: "What is the difference between THAIFEX and Restech?", a: "THAIFEX runs two shows. THAIFEX – HOREC Asia (2–5 March 2027) covers products for hotels, restaurants, cafés and catering; THAIFEX – Anuga Asia (25–29 May 2027) is a large food and beverage show focused on sourcing and export. Restech (26–28 August 2027) focuses on what restaurants use to run the business — POS, robotics, kitchen equipment, packaging and franchises. All three are at IMPACT Muang Thong Thani." },
        { q: "Which should a restaurant owner visit?", a: "For systems and equipment to run a restaurant, Restech. For a full HORECA range across hotels and restaurants, THAIFEX – HOREC Asia. For sourcing food from many producers, THAIFEX – Anuga Asia. They fall at different times of year, so you can attend more than one." },
        { q: "Is THAIFEX open to the public?", a: "In 2026 THAIFEX – Anuga Asia opened to the general public on its final day; the other days were for trade visitors. Check thaifex-anuga.com for the 2027 schedule." },
        { q: "Is Restech open to the public?", a: "Restech is a trade event for industry professionals aged 18 and above. Registration is free on the Visitor Registration page." },
      ];

export default async function ThaifexVsRestech({ params }: Props) {
  const lang = await initLang(params);
  const items = faqs(lang);
  return (
    <>
      <JsonLd
        data={[
          faqPageLd(items),
          breadcrumbLd([
            { name: tt("หน้าแรก", "Home"), path: localePath(lang, "/") },
            { name: tt("THAIFEX กับ Restech", "THAIFEX vs Restech"), path: localePath(lang, path) },
          ]),
        ]}
      />
      <PageHero
        eyebrow={tt("คู่มือผู้เข้าชม", "Visitor guide")}
        title={tt("THAIFEX กับ Restech ต่างกันอย่างไร ควรไปงานไหน", "THAIFEX vs Restech: Which Should You Visit?")}
        intro={tt(
          "ทั้งสามงานจัดที่อิมแพ็ค เมืองทองธานี แต่ผู้ออกบูธและผู้เข้าชมคนละกลุ่ม หน้านี้เทียบให้เห็นว่างานไหนเหมาะกับธุรกิจแบบไหน",
          "All three shows are at IMPACT Muang Thong Thani, but they draw different exhibitors and visitors. Here is which suits which business.",
        )}
      />
      <section className="section-y">
        <div className="container-x">
          <div className="prose-restech mb-8 max-w-3xl">
            <h2>{tt("สรุปสั้น", "In short")}</h2>
            <ul>
              <li><strong>THAIFEX – HOREC Asia</strong> {tt("สินค้าและบริการสำหรับโรงแรม ร้านอาหาร คาเฟ่ และจัดเลี้ยง จัดต้นปี (มี.ค.)", "— products and services for hotels, restaurants, cafés and catering, early in the year (March).")}</li>
              <li><strong>THAIFEX – Anuga Asia</strong> {tt("งานอาหารและเครื่องดื่มขนาดใหญ่ เน้นการซื้อขายและส่งออก ปี 2569 ใช้พื้นที่ 12 ฮอลล์ (พ.ค.)", "— a large food and beverage show focused on sourcing and export; 12 halls in 2026 (May).")}</li>
              <li><strong>Restech</strong> {tt("เฉพาะสิ่งที่ร้านอาหารใช้ทำธุรกิจ ตั้งแต่ระบบ POS หุ่นยนต์ จนถึงแฟรนไชส์ (ส.ค.)", "— only what restaurants use to run the business, from POS and robotics to franchises (August).")}</li>
            </ul>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-line bg-white">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-mist text-xs uppercase tracking-wider text-ink/60">
                <tr>
                  <th className="w-40 px-4 py-3" />
                  <th className="px-4 py-3">THAIFEX – HOREC Asia</th>
                  <th className="px-4 py-3">THAIFEX – Anuga Asia</th>
                  <th className="bg-brand/10 px-4 py-3 text-brand">Restech 2027</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {rows.map((r) => (
                  <tr key={r.label.en}>
                    <th className="px-4 py-4 align-top font-semibold">{t(r.label)}</th>
                    <td className="px-4 py-4 align-top text-ink/75">{t(r.horec)}</td>
                    <td className="px-4 py-4 align-top text-ink/75">{t(r.anuga)}</td>
                    <td className="bg-brand/5 px-4 py-4 align-top text-ink/85">{t(r.restech)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-ink/60">
            {tt(`ข้อมูลของ THAIFEX ตรวจสอบจาก thaifex-horec.asia, thaifex-anuga.com และปฏิทินงานของอิมแพ็คเมื่อ ${checkedOn.th} โปรดตรวจสอบกับผู้จัดก่อนเดินทาง`, `THAIFEX details checked on thaifex-horec.asia, thaifex-anuga.com and IMPACT's event calendar on ${checkedOn.en}. Confirm with the organiser before you travel.`)}
          </p>
        </div>
      </section>
      <section className="bg-mist section-y">
        <div className="container-x prose-restech max-w-3xl">
          <h2>{tt("ควรไปงานไหน", "Which one should you go to?")}</h2>
          <h3>{tt("ไป Restech ถ้า", "Go to Restech if")}</h3>
          <ul>
            <li>{tt("กำลังเลือกระบบ POS ระบบสมาชิก หรือระบบชำระเงินสำหรับร้าน", "you are choosing POS, loyalty or payment systems for your restaurant")}</li>
            <li>{tt("อยากเห็นหุ่นยนต์เสิร์ฟหรือระบบอัตโนมัติในครัวทำงานจริงก่อนซื้อ", "you want to see serving robots or kitchen automation working before you buy")}</li>
            <li>{tt("กำลังจะเปิดร้านหรือขยายสาขา และต้องการเทียบซัพพลายเออร์หลายเจ้าในวันเดียว", "you are opening or expanding and want to compare many suppliers in one day")}</li>
            <li>{tt("กำลังมองหาแฟรนไชส์ร้านอาหาร คาเฟ่ หรือเครื่องดื่ม", "you are looking at restaurant, café or beverage franchises")}</li>
          </ul>
          <h3>{tt("ไป THAIFEX – HOREC Asia ถ้า", "Go to THAIFEX – HOREC Asia if")}</h3>
          <ul>
            <li>{tt("ธุรกิจเป็นโรงแรม หรือมีทั้งโรงแรมและร้านอาหาร", "you run a hotel, or both hotels and restaurants")}</li>
            <li>{tt("ต้องการดูสินค้ากลุ่ม HORECA หลายหมวดในงานเดียว ตั้งแต่อุปกรณ์ครัว คาเฟ่และบาร์ จนถึงงานแม่บ้านโรงแรม", "you want a wide HORECA range in one show, from kitchen equipment and café and bar supplies to housekeeping")}</li>
          </ul>
          <h3>{tt("ไป THAIFEX – Anuga Asia ถ้า", "Go to THAIFEX – Anuga Asia if")}</h3>
          <ul>
            <li>{tt("กำลังหาวัตถุดิบหรือสินค้าอาหารจากผู้ผลิตจำนวนมาก ทั้งในและต่างประเทศ", "you are sourcing ingredients or food products from many local and overseas producers")}</li>
            <li>{tt("ทำธุรกิจนำเข้า ส่งออก หรือจัดจำหน่ายอาหาร", "you import, export or distribute food")}</li>
          </ul>
          <p>
            {tt(
              "สามงานนี้จัดคนละช่วงของปี หลายธุรกิจจึงไปมากกว่าหนึ่งงาน เช่น ไป THAIFEX – HOREC Asia ช่วงต้นปีเพื่อดูภาพรวม แล้วมา Restech ในเดือนสิงหาคมเพื่อเลือกระบบและอุปกรณ์สำหรับร้านโดยเฉพาะ",
              "The three shows fall at different times of year, so many businesses go to more than one — for example THAIFEX – HOREC Asia early in the year for the overview, then Restech in August to choose systems and equipment for the restaurant.",
            )}
          </p>
          <p>
            {tt("ดูงานแสดงสินค้าอาหารและร้านอาหารทั้งหมดในปี 2570 ได้ที่ ", "See every food and restaurant trade show in Thailand in 2027 on the ")}
            <Link href={lp("/food-trade-shows-thailand-2027")}>{tt("ปฏิทินงานแสดงสินค้าอาหารและร้านอาหาร ปี 2570", "2027 trade show calendar")}</Link>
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
      <CtaBand title={tt("ลงทะเบียนเข้าชม Restech 2027 ฟรี", "Register free for Restech 2027")} />
    </>
  );
}
