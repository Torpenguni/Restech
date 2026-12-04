import Link from "next/link";
import { CardGrid, CtaBand, PageHero, SectionHead } from "@/components/Sections";
import { initLang, lp, t, tt } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { cta, event, photos, whyVisit } from "@/lib/site";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  await initLang(params);
  return pageMeta({
    path: "/why-visit",
    title: tt("ทำไมต้องมางาน Restech 2027", "Why Visit"),
    description: tt(
      "เหตุผลที่เจ้าของร้านอาหารควรมางาน Restech 2027: เทียบระบบ POS อุปกรณ์ครัว วัตถุดิบ บรรจุภัณฑ์ และแฟรนไชส์ได้ในวันเดียว เข้าชมฟรี 26–28 สิงหาคม 2570 อิมแพ็ค",
      "Why visit Restech 2027: meet restaurant technology, kitchen equipment, ingredient and packaging suppliers in one place. Free entry for trade visitors, 26–28 August 2027 at IMPACT.",
    ),
  });
}

const tips = [
  { title: { th: "วางแผนก่อนมา", en: "Plan your meetings" }, desc: { th: "คัดหมวดสินค้าและผู้ออกบูธที่ตรงกับสิ่งที่ร้านต้องการ", en: "Shortlist the exhibitors and sectors that match your priorities." } },
  { title: { th: "นัดล่วงหน้า", en: "Pre-arrange appointments" }, desc: { th: "ใช้ Business Matching นัดซัพพลายเออร์ก่อนวันงาน", en: "Use business matching to book supplier meetings before the show." } },
  { title: { th: "จัดตารางของตัวเอง", en: "Build your agenda" }, desc: { th: "เลือกหัวข้อสัมมนาและการสาธิตที่อยากดู", en: "Add conference sessions and demos to your plan." } },
  { title: { th: "ดูหมวดข้างเคียง", en: "Explore beyond your category" }, desc: { th: "ระบบที่เชื่อมต่อกันได้มักให้ประโยชน์มากที่สุด", en: "Visit adjacent sectors — integrations are where the value is." } },
  { title: { th: "ใช้แผนผังงาน", en: "Use the floor map" }, desc: { th: "เดินตามโซนเพื่อประหยัดเวลา", en: "Navigate zones efficiently with the venue map." } },
];

// Who the show is for, one card per visitor type, each pointing to the sectors that type usually buys
// from (modelled on the "Find Your People" section of nationalrestaurantshow.com).
const audiences = [
  {
    title: { th: "เชนร้านอาหารและร้านหลายสาขา", en: "Restaurant chains & multi-branch groups" },
    desc: { th: "ระบบ POS ที่ดูยอดทุกสาขาได้ในที่เดียว ระบบสมาชิกและ CRM ระบบชำระเงิน และหุ่นยนต์ที่ช่วยลดภาระพนักงานหน้าร้าน", en: "POS that consolidates every branch, loyalty and CRM, payments, and robots that take load off front-of-house staff." },
    href: "/exhibitors/category/pos",
  },
  {
    title: { th: "ร้านอาหารอิสระและ SME", en: "Independent restaurants & SMEs" },
    desc: { th: "อุปกรณ์ครัวที่คุ้มกับขนาดร้าน ซัพพลายเออร์วัตถุดิบ บรรจุภัณฑ์สำหรับเดลิเวอรี และระบบที่ช่วยคุมต้นทุนโดยไม่ต้องจ้างคนเพิ่ม", en: "Right-sized kitchen equipment, ingredient suppliers, delivery packaging and tools that control costs without adding headcount." },
    href: "/exhibitors/category/equipment",
  },
  {
    title: { th: "คาเฟ่และร้านเครื่องดื่ม", en: "Cafés & beverage shops" },
    desc: { th: "เครื่องชงกาแฟ อุปกรณ์ร้านกาแฟ วัตถุดิบเครื่องดื่ม และบรรจุภัณฑ์สำหรับสั่งกลับบ้าน", en: "Coffee machines, café equipment, beverage ingredients and takeaway packaging." },
    href: "/exhibitors/category/cafe-solution",
  },
  {
    title: { th: "โรงแรมฝ่ายอาหารและเครื่องดื่ม", en: "Hotel F&B teams" },
    desc: { th: "อุปกรณ์ครัวสำหรับปริมาณมาก ระบบจัดการขยะอาหาร และโซลูชันที่ช่วยลดค่าพลังงานในครัว", en: "High-volume kitchen equipment, food-waste systems and solutions that cut kitchen energy costs." },
    href: "/exhibitors/category/waste-solution",
  },
  {
    title: { th: "ครัวกลาง จัดเลี้ยง และโรงงานอาหาร", en: "Central kitchens, catering & food production" },
    desc: { th: "ผู้รับผลิต OEM อุปกรณ์ครัวอุตสาหกรรม และบรรจุภัณฑ์สำหรับส่งอาหารไปหลายสาขา", en: "OEM manufacturers, industrial kitchen equipment and packaging for supplying many outlets." },
    href: "/exhibitors/category/oem",
  },
  {
    title: { th: "คนที่กำลังจะเปิดร้านและนักลงทุนแฟรนไชส์", en: "New operators & franchise investors" },
    desc: { th: "เทียบแบรนด์แฟรนไชส์ร้านอาหาร คาเฟ่ และเครื่องดื่ม พร้อมดูอุปกรณ์และระบบที่ต้องใช้ตั้งแต่วันเปิดร้าน", en: "Compare restaurant, café and beverage franchise brands, and see the equipment and systems you need from day one." },
    href: "/exhibitors/category/franchise",
  },
];

export default async function WhyVisit({ params }: Props) {
  await initLang(params);
  return (
    <>
      <PageHero eyebrow={tt("ผู้เข้าชม", "Visitor")} title={tt("เทียบซัพพลายเออร์ร้านอาหารได้ครบในวันเดียว", "Step into Asia's Restaurant Technology Marketplace")} intro={`${t(event.dateLabel)} · ${t(event.venue)}`}>
        <Link href={lp(cta.register.href)} className="btn-primary uppercase">{t(cta.register.label)}</Link>
        <Link href={lp(cta.exhibitorList.href)} className="btn-blue uppercase">{tt("ดูรายชื่อผู้ออกบูธ", "View Exhibitor List")}</Link>
      </PageHero>
      <section className="section-y">
        <div className="container-x">
          <div className="mb-10 grid grid-cols-2 gap-3 md:grid-cols-5">
            {[photos.showFloor, photos.mainStage, photos.exhibitorDemo, photos.robotDemo, photos.networking].map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={src} src={src} alt="" loading="lazy" className={`photo aspect-square w-full rounded-2xl ${i === 4 ? "hidden md:block" : ""}`} />
            ))}
          </div>
          <p className="mx-auto max-w-3xl text-center text-base text-ink/70 md:text-lg">
            {tt(
              "Restech 2027 รวมผู้ให้บริการระบบ POS หุ่นยนต์ อุปกรณ์ครัว วัตถุดิบ บรรจุภัณฑ์ แฟรนไชส์ และบริการสำหรับร้านอาหารไว้ในงานเดียว เดินเทียบหลายเจ้า ลองของจริง และขอใบเสนอราคาได้ภายในวันเดียว",
              "Restech 2027 brings POS, robotics, kitchen equipment, ingredient, packaging, franchise and service providers for restaurants together under one roof — compare suppliers, try the products and get quotes in a single day.",
            )}
          </p>
        </div>
      </section>
      <section className="bg-mist section-y">
        <div className="container-x">
          <SectionHead center title={tt("ทำไม Restech คือที่ที่ควรมา", "Why Restech Is the Definitive Platform for Growth")} />
          <CardGrid items={whyVisit.map((w) => ({ title: t(w.title), desc: t(w.desc) }))} />
        </div>
      </section>
      <section className="section-y">
        <div className="container-x">
          <SectionHead
            center
            title={tt("ใครควรมางาน Restech", "Who Restech Is For")}
            intro={tt("เลือกกลุ่มที่ตรงกับธุรกิจของคุณ แล้วดูหมวดสินค้าและผู้ออกบูธที่เกี่ยวข้อง", "Find your part of the industry, then see the sectors and exhibitors that matter to you.")}
          />
          <CardGrid numbered={false} items={audiences.map((a) => ({ title: t(a.title), desc: t(a.desc), href: a.href }))} />
        </div>
      </section>
      <section className="bg-mist section-y">
        <div className="container-x">
          <SectionHead center title={tt("ใช้เวลาในงานให้คุ้ม", "How to Maximise Your Visit")} />
          <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-5 md:gap-4">
            {tips.map((x, i) => (
              <li key={x.title.en} className="rounded-2xl border border-ink/10 p-5 text-sm">
                <span className="text-2xl font-semibold text-brand">{i + 1}</span>
                <h3 className="mt-2 font-bold">{t(x.title)}</h3>
                <p className="mt-1 text-ink/70">{t(x.desc)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CtaBand title={tt("ลงทะเบียนเข้าชมฟรี", "Get your free trade pass")} mode="register" />
    </>
  );
}
