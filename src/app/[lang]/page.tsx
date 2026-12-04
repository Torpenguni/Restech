import Link from "next/link";
import Countdown from "@/components/Countdown";
import SegmentIcons from "@/components/SegmentIcons";
import JsonLd from "@/components/JsonLd";
import { Faq, SectionHead, SectorTicker, SpotlightCards, SponsorTiers, SupportedBy, TripleCta } from "@/components/Sections";
import { categories } from "@/lib/categories";
import { initLang, lp, t, tt } from "@/lib/i18n";
import { faqLd } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { cta, event, newAt, photos, stats, whatsNew, whyExhibit } from "@/lib/site";

/* eslint-disable @next/next/no-img-element */

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  await initLang(params);
  return pageMeta({
    path: "/",
    title: {
      absolute: tt(
        "Restech 2027 งานแสดงสินค้าเทคโนโลยีร้านอาหาร | 26–28 ส.ค. อิมแพ็ค",
        "Restech 2027 | Restaurant Technology Expo Thailand, 26–28 Aug",
      ),
    },
    description: tt(
      "Restech 2027 งานแสดงสินค้าสำหรับธุรกิจร้านอาหาร รวมระบบ POS หุ่นยนต์เสิร์ฟอาหาร อุปกรณ์ครัว วัตถุดิบ บรรจุภัณฑ์ และแฟรนไชส์ 26–28 สิงหาคม 2570 อิมแพ็ค เมืองทองธานี เข้าชมฟรีสำหรับผู้ประกอบการ",
      "Restech 2027 is Thailand's trade exhibition for restaurant technology, kitchen equipment, ingredients and food-service suppliers. 26–28 August 2027, IMPACT Exhibition Center. Free for trade visitors.",
    ),
  });
}

// Who you'll meet — icon row (icon paths from Lucide, ISC licence)
const audience = [
  { t: { th: "เจ้าของร้านอาหารและคาเฟ่", en: "Restaurant & café owners" }, icon: <><path d="M17 8h1a4 4 0 1 1 0 8h-1" /><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" /><path d="M6 2v2M10 2v2M14 2v2" /></> },
  { t: { th: "เชนร้านอาหาร โรงแรม และแฟรนไชส์", en: "Chains, hotels & franchise groups" }, icon: <><rect x="4" y="2" width="16" height="20" rx="2" /><path d="M9 22v-4h6v4" /><path d="M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01" /></> },
  { t: { th: "ผู้ที่กำลังจะเปิดร้าน", en: "People about to open a restaurant" }, icon: <><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" /><path d="M9 18h6M10 22h4" /></> },
  { t: { th: "ฝ่ายจัดซื้อและ Business Matching", en: "Procurement & business matching" }, icon: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></> },
];

// Hubs with the most search demand get a direct text link from the homepage (internal linking).
const featured = ["robot", "pos", "packaging", "franchise", "equipment", "food-supplier"];

export default async function Home({ params }: Props) {
  const lang = await initLang(params);
  return (
    <>
      <JsonLd data={faqLd(lang)} />
      {/* Hero — quiet and logo-led: one real photo, the logo, a descriptive H1, date + venue */}
      <section className="relative overflow-hidden bg-ink text-white">
        <img src={photos.hallOverview} alt="" className="photo absolute inset-0 h-full w-full" fetchPriority="high" />
        <div className="absolute inset-0 bg-ink/70" />
        <div className="container-x relative flex min-h-[78svh] flex-col justify-center py-16 md:min-h-[86svh] md:py-24">
          <img src="/images/logo-2027.webp" alt={t(event.fullName)} className="w-[18rem] sm:w-[24rem] md:w-[32rem]" />
          <h1 className="mt-8 max-w-2xl text-lg font-normal leading-relaxed text-white/85 md:mt-10 md:text-xl">
            {tt(
              "งานแสดงสินค้าสำหรับธุรกิจร้านอาหาร รวมเทคโนโลยี อุปกรณ์ครัว วัตถุดิบ และบริการที่ร้านต้องใช้ไว้ในที่เดียว",
              "Thailand's trade exhibition for restaurant technology, kitchen equipment, ingredients and food-service suppliers.",
            )}
          </h1>
          <div className="mt-8 flex flex-col gap-1 border-l-2 border-brand pl-5 md:mt-10 md:flex-row md:items-center md:gap-6 md:pl-6">
            <p className="whitespace-nowrap text-xl font-semibold md:text-2xl">{t(event.dateLabel)}</p>
            <span className="hidden h-6 w-px bg-white/30 md:block" />
            <p className="text-base text-white/80 md:text-lg">{tt("อิมแพ็ค เมืองทองธานี", "IMPACT Exhibition Center, Muang Thong Thani")}</p>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link href={lp(cta.register.href)} className="btn-primary">{tt("ลงทะเบียนเข้าชมฟรี", "Register free")}</Link>
            <Link href={lp(cta.bookStand.href)} className="btn-light">{tt("จองบูธ", "Book a stand")}</Link>
            <Link href={lp(cta.brochure.href)} className="ml-2 text-sm font-medium text-white/80 underline-offset-4 hover:text-white hover:underline">{tt("ดาวน์โหลดโบรชัวร์", "Download brochure")}</Link>
          </div>
        </div>
        <div className="relative border-t border-white/10">
          <div className="container-x flex flex-col items-center justify-between gap-3 py-4 text-center md:flex-row md:text-left">
            <p className="text-sm text-white/70">{tt("นับถอยหลังสู่ Restech 2027", "Countdown to Restech 2027")}</p>
            <Countdown date={event.startDate} lang={lang} />
            <p className="hidden text-sm text-white/60 md:block">{tt("เข้าชมฟรีสำหรับผู้ประกอบการ", "Free entry for trade visitors")}</p>
          </div>
        </div>
      </section>

      <SectorTicker />

      {/* Key figures */}
      <section className="border-b border-line bg-white">
        <div className="container-x py-12 md:py-16">
          <dl className="grid grid-cols-2 gap-y-8 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label.en} className="px-2 md:border-l md:border-line md:px-8 md:first:border-l-0 md:first:pl-0">
                <dd className="font-display text-4xl font-semibold tabular-nums text-ink md:text-5xl">{s.value}</dd>
                <dt className="mt-2 text-sm text-ink/60">{t(s.label)}</dt>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-xs text-ink/40">{tt("*ตัวเลขคาดการณ์ของ Restech 2027", "*Projected figures for Restech 2027")}</p>
        </div>
      </section>

      {/* About */}
      <section className="section-y">
        <div className="container-x grid items-center gap-8 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="eyebrow">{tt("เกี่ยวกับ Restech 2027", "About Restech 2027")}</p>
            <h2 className="h2 mt-3">{tt("ทุกระบบที่ร้านอาหารใช้ อยู่ในงานเดียว", "One floor. Every system a restaurant runs on.")}</h2>
            <p className="mt-4 text-[15px] text-ink/65 md:mt-6 md:text-lg">
              {tt(
                "Restech รวมเจ้าของร้านอาหาร ผู้บริหารเชนและโรงแรม กลุ่มแฟรนไชส์ และฝ่ายจัดซื้อ มาพบซัพพลายเออร์ที่อยู่เบื้องหลังร้านอาหารยุคใหม่ ตั้งแต่ครัวจนถึงระบบหลังบ้าน",
                "Restech brings restaurant owners, chain and hotel F&B operators, franchise groups and food-service buyers together with the suppliers behind the modern restaurant — from the kitchen pass to the cloud.",
              )}
            </p>
            <div className="mt-6 flex flex-wrap gap-3 md:mt-8">
              <Link href={lp("/about-restech")} className="btn bg-ink text-white uppercase hover:bg-navy">{tt("เกี่ยวกับงาน", "About the show")}</Link>
              <Link href={lp("/why-visit")} className="btn-outline uppercase">{tt("ทำไมต้องมางาน", "Why visit")}</Link>
            </div>
          </div>
          <div className="grid h-[15rem] grid-cols-5 grid-rows-6 gap-2 sm:h-[22rem] md:h-[32rem] md:gap-3">
            <img src={photos.showFloor} alt={tt("ผู้เข้าชมเดินชมบูธในงาน Restech", "Visitors filling the aisles of the Restech show floor")} className="photo col-span-3 row-span-6 h-full w-full rounded-2xl" loading="lazy" />
            <img src={photos.networking} alt={tt("ผู้ประกอบการร้านอาหารพบปะกันในงาน Restech", "Restaurant leaders networking at Restech")} className="photo col-span-2 row-span-3 h-full w-full rounded-2xl" loading="lazy" />
            <img src={photos.boothCrowd} alt={tt("ผู้เข้าชมที่บูธสาธิตสินค้า", "Visitors at an exhibitor demo counter")} className="photo col-span-2 row-span-3 h-full w-full rounded-2xl" loading="lazy" />
          </div>
        </div>
      </section>

      {/* Who you'll meet */}
      <section className="bg-mist section-y">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHead eyebrow={tt("ใครมางาน", "Who you'll meet")} title={tt("ลูกค้าของคุณอยู่ที่ Restech 2027", "Your customers are at Restech 2027")} intro={tt("คนตัดสินใจที่กำลังหาอุปกรณ์ ระบบ และพาร์ทเนอร์ให้ธุรกิจ", "Decision-makers looking for the equipment, systems and partners that move their business forward.")} />
            <div className="order-last flex shrink-0 flex-wrap gap-3 md:order-none md:mb-10">
              <Link href={lp(cta.bookStand.href)} className="btn-primary uppercase">{tt("สนใจออกบูธ", "I want to exhibit")}</Link>
              <Link href={lp(cta.sponsor.href)} className="btn-outline uppercase">{tt("สปอนเซอร์", "Sponsorship")}</Link>
            </div>
          </div>
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {audience.map(({ t: label, icon }) => (
              <li key={label.en} className="flex items-center gap-2.5 rounded-xl border border-line bg-white/70 px-3 py-3 md:gap-3 md:rounded-2xl md:px-4 md:py-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand md:h-11 md:w-11">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icon}</svg>
                </span>
                <span className="text-[13px] font-semibold leading-snug md:text-[15px]">{t(label)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Product categories — each icon links to its hub; popular hubs also get a text link */}
      <section className="section-y">
        <div className="container-x grid gap-8 lg:grid-cols-[1fr_1.5fr] lg:items-center lg:gap-16">
          <div>
            <p className="eyebrow">{tt("หมวดสินค้าในงาน", "Show sectors")}</p>
            <h2 className="h2 mt-2 md:mt-3">{tt("เทคโนโลยีและการดำเนินงานร้านอาหาร ครบในงานเดียว", "All of restaurant tech & operations under one roof")}</h2>
            <p className="mt-3 text-[15px] text-ink/65 md:mt-4 md:text-lg">
              {tt(`${categories.length} หมวดสินค้า แบ่งเป็นโซนเทคโนโลยีและโซนการดำเนินงาน เดินเทียบซัพพลายเออร์ได้ทีละโซน`, `${categories.length} sectors across Restaurant Technology and Restaurant Operations — compare suppliers zone by zone.`)}
            </p>
            <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm">
              {featured.map((slug) => {
                const c = categories.find((x) => x.slug === slug)!;
                return <li key={slug}><Link href={lp(`/exhibitors/category/${slug}`)} className="font-medium text-brand hover:underline">{t(c.name)}</Link></li>;
              })}
            </ul>
            <Link href={lp("/show-segments")} className="btn-outline mt-6 hidden uppercase lg:inline-flex">{tt("ดูทุกหมวด", "Explore all sectors")}</Link>
          </div>
          <SegmentIcons />
        </div>
      </section>

      {/* Full-bleed photo with one plain line */}
      <section className="relative flex min-h-[60vh] items-end overflow-hidden bg-ink text-white">
        <img src={photos.stageCrowd} alt={tt("ผู้เข้าชมงาน Restech ที่อิมแพ็ค เมืองทองธานี", "Visitors arriving at Restech, IMPACT Muang Thong Thani")} className="photo absolute inset-0 h-full w-full" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
        <div className="container-x relative pb-12 md:pb-16">
          <p className="font-display max-w-3xl text-3xl font-semibold leading-tight md:text-5xl">{tt("ที่ที่ธุรกิจร้านอาหารไทยมาพบซัพพลายเออร์", "Where Thailand's restaurant industry meets its suppliers.")}</p>
          <Link href={lp(cta.register.href)} className="btn-primary mt-8">{tt("ลงทะเบียนเข้าชมฟรี", "Register free")}</Link>
        </div>
      </section>

      {/* Programme highlights */}
      <section className="bg-ink section-y text-white">
        <div className="container-x">
          <SectionHead light eyebrow={tt("ในงาน", "On the show floor")} title={tt("ไฮไลต์ในงาน", "Programme highlights")} intro={tt("สองเวที Business Matching และต้นแบบร้านอาหารแห่งอนาคต", "Two stages, business matching and a working vision of the restaurant of the future.")} />
          <SpotlightCards items={whatsNew.map((c) => ({ title: t(c.title), desc: t(c.desc), href: c.href, image: c.image }))} />
          <div className="mt-6 grid gap-3 border-t border-white/10 pt-6 md:mt-10 md:grid-cols-[auto_1fr_1fr_1fr] md:items-start md:gap-8 md:pt-8">
            <p className="eyebrow !text-saffron md:pt-1">{tt("ใหม่ปี 2027", "New for 2027")}</p>
            {newAt.map((c) => (
              <Link key={c.href} href={lp(c.href)} className="group">
                <h3 className="font-semibold group-hover:text-saffron">{t(c.title)} →</h3>
                <p className="mt-1 hidden text-sm text-white/60 md:block">{t(c.desc)}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why exhibit + floor plan */}
      <section className="section-y">
        <div className="container-x grid gap-6 lg:grid-cols-2 lg:gap-16">
          <div className="lg:sticky lg:top-36 lg:self-start">
            <p className="eyebrow">{tt("สำหรับผู้ออกบูธ", "For exhibitors")}</p>
            <h2 className="h2 mt-3">{tt("ทำไมแบรนด์ชั้นนำเลือก Restech", "Why leading brands choose Restech")}</h2>
            <a href="/images/floor-plan.webp" target="_blank" rel="noopener" className="group mt-5 block md:mt-8">
              <img src="/images/floor-plan.webp" alt={tt("แผนผังงาน Restech 2026 (อ้างอิง) อิมแพ็ค ฮอลล์ 5–6", "Restech 2026 floor plan (reference), IMPACT Hall 5–6")} className="w-full rounded-2xl border border-line bg-white shadow-lg" loading="lazy" />
              <span className="mt-2 block text-[11px] text-ink/50 group-hover:text-brand md:mt-3 md:text-xs">{tt("แผนผังอ้างอิงจากปี 2026 แผนผังปี 2027 เร็ว ๆ นี้ แตะเพื่อขยาย ↗", "Floor plan reference from 2026 — 2027 layout coming soon. Tap to enlarge ↗")}</span>
            </a>
            <div className="mt-5 hidden flex-wrap gap-3 md:mt-6 lg:flex">
              <Link href={lp(cta.bookStand.href)} className="btn-primary uppercase">{t(cta.bookStand.label)}</Link>
              <Link href={lp("/exhibit-with-us")} className="btn-outline uppercase">{tt("ทำไมต้องออกบูธ", "Exhibit with us")}</Link>
            </div>
          </div>
          <ol className="divide-y divide-line border-y border-line">
            {whyExhibit.map((w, i) => (
              <li key={w.title.en} className="grid grid-cols-[2.25rem_1fr] gap-3 py-4 md:grid-cols-[3rem_1fr] md:gap-4 md:py-6">
                <span className="text-lg font-semibold text-brand md:text-2xl">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-base font-semibold md:text-lg">{t(w.title)}</h3>
                  <p className="mt-1 text-sm text-ink/65 md:text-base">{t(w.desc)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Past editions + organiser */}
      <section className="bg-mist section-y">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHead
              eyebrow={tt("งานที่ผ่านมา", "Past edition")}
              title={tt("ภาพจากงานครั้งก่อน", "Highlights from past editions")}
              intro={tt("จัดโดย Penguin X ผู้สร้างสื่อ คอมมูนิตี้ หลักสูตร และอีเวนต์สำหรับคนทำธุรกิจร้านอาหาร", "Organised by Penguin X — building Thailand's F&B ecosystem through media, community, education and events.")}
            />
            <Link href={lp("/media-gallery")} className="btn-outline hidden shrink-0 uppercase md:mb-10 md:inline-flex">{tt("ดูภาพทั้งหมด", "View snapshots")}</Link>
          </div>
          <div className="grid auto-rows-[6.5rem] grid-cols-2 gap-2 md:auto-rows-[12rem] md:grid-cols-4 md:gap-3">
            {[
              { src: photos.stageCrowd, cls: "col-span-2 row-span-2" },
              { src: photos.seminar, cls: "col-span-2" },
              { src: photos.exhibitorDemo, cls: "" },
              { src: photos.photoWall, cls: "" },
            ].map(({ src, cls }) => (
              <img key={src} src={src} alt="" loading="lazy" className={`photo h-full w-full rounded-xl ${cls}`} />
            ))}
          </div>
        </div>
      </section>

      {/* Supporters & sponsors */}
      <section className="section-y">
        <div className="container-x">
          <SupportedBy />
          <SectionHead center eyebrow={tt("พันธมิตร", "Partners")} title={tt("พันธมิตรและสปอนเซอร์", "Our partners & sponsors")} />
          <SponsorTiers />
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-line section-y">
        <div className="container-x">
          <SectionHead center eyebrow={tt("ข้อมูลน่ารู้", "Good to know")} title={tt("คำถามที่พบบ่อย", "Frequently asked questions")} />
          <Faq />
          <div className="mt-6 text-center md:mt-8"><Link href={lp("/faqs")} className="btn-outline uppercase">{tt("ดูคำถามทั้งหมด", "All FAQs")}</Link></div>
        </div>
      </section>

      {/* Final call to action */}
      <section className="bg-ink text-white">
        <div className="container-x flex flex-col items-start justify-between gap-8 py-14 md:flex-row md:items-center md:py-20">
          <div>
            <p className="font-display text-3xl font-semibold md:text-5xl">{t(event.dateLabel)}</p>
            <p className="mt-2 text-white/70">{t(event.venue)}</p>
          </div>
          <TripleCta />
        </div>
      </section>
    </>
  );
}
