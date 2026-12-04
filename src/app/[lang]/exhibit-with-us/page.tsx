import Link from "next/link";
import { CardGrid, CtaBand, PageHero, SectionHead } from "@/components/Sections";
import { initLang, lp, t, tt } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { cta, whyExhibit } from "@/lib/site";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  await initLang(params);
  return pageMeta({
    path: "/exhibit-with-us",
    title: tt("ออกบูธงาน Restech 2027", "Exhibit with Us"),
    description: tt(
      "ออกบูธงาน Restech 2027 พบเจ้าของร้านอาหาร ผู้บริหารเชน และฝ่ายจัดซื้อโรงแรม ข้อมูลขนาดบูธ แพ็กเกจสปอนเซอร์ และ Japan Pavilion",
      "Exhibit at Restech 2027 and meet restaurant owners, chain buyers and hotel F&B teams. Stand options, sponsorship packages and the Japan Pavilion.",
    ),
  });
}

const steps = [
  { title: { th: "ส่งความสนใจ", en: "Enquire" }, desc: { th: "กรอกแบบฟอร์มจองบูธ ระบุหมวดสินค้าและเป้าหมาย", en: "Submit the Book a Stand form with your sector and goals." } },
  { title: { th: "ปรึกษา", en: "Discuss" }, desc: { th: "ทีมงานแนะนำขนาดบูธ ตำแหน่ง และแพ็กเกจ", en: "Our team recommends stand size, location and packages." } },
  { title: { th: "ยืนยัน", en: "Confirm" }, desc: { th: "เซ็นสัญญาและจองพื้นที่บนแผนผัง", en: "Sign the contract and secure your space on the floor plan." } },
  { title: { th: "เตรียมงาน", en: "Prepare" }, desc: { th: "ใช้คู่มือผู้ออกบูธ ระบบนัดหมาย และชุดสื่อการตลาด", en: "Use the exhibitor manual, matching tools and marketing kit." } },
];

export default async function ExhibitWithUs({ params }: Props) {
  await initLang(params);
  return (
    <>
      <PageHero eyebrow={tt("ผู้ออกบูธ", "Exhibit")} title={tt("นำสินค้าไปอยู่ตรงหน้าคนที่ตัดสินใจซื้อให้ร้านอาหาร", "Put your solution in front of the people who buy restaurant tech")} intro={tt("Restech เป็นงานที่โฟกัสเทคโนโลยีและการดำเนินงานร้านอาหารโดยเฉพาะ", "Restech focuses entirely on restaurant technology and operations.")}>
        <Link href={lp(cta.bookStand.href)} className="btn-primary uppercase">{tt("พร้อมออกบูธ", "I'm ready to exhibit!")}</Link>
        <Link href={lp(cta.brochure.href)} className="btn-ghost uppercase">{t(cta.brochure.label)}</Link>
      </PageHero>
      <section className="section-y">
        <div className="container-x">
          <SectionHead eyebrow={tt("ทำไมต้อง Restech", "Why Restech")} title={tt("ทำไมแบรนด์ชั้นนำเลือก Restech", "Why Leading Brands Choose Restech")} />
          <CardGrid items={whyExhibit.map((w) => ({ title: t(w.title), desc: t(w.desc) }))} />
        </div>
      </section>
      <section className="bg-ink py-16 text-white">
        <div className="container-x flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="eyebrow !text-brand">{tt("สปอนเซอร์", "Sponsorship")}</p>
            <h2 className="h2 mt-2">{tt("ต้องการมากกว่าบูธ?", "Want more than a stand?")}</h2>
            <p className="mt-2 text-white/70">{tt("แพ็กเกจเวที จุดลงทะเบียน สายคล้องบัตร Networking และสื่อดิจิทัล", "Stage, registration, lanyard, networking and digital packages.")}</p>
          </div>
          <Link href={lp(cta.sponsor.href)} className="btn-blue uppercase">{tt("คุยเรื่องสปอนเซอร์", "Let's talk sponsorship")}</Link>
        </div>
      </section>
      <section className="section-y">
        <div className="container-x">
          <SectionHead eyebrow={tt("ขั้นตอน", "How it works")} title={tt("ขั้นตอนการออกบูธ", "How to Register as an Exhibitor")} />
          <ol className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
            {steps.map((s, i) => (
              <li key={s.title.en} className="rounded-2xl border border-ink/10 p-4 md:p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand font-semibold text-white">{i + 1}</span>
                <h3 className="mt-4 font-bold">{t(s.title)}</h3>
                <p className="mt-1 text-sm text-ink/70">{t(s.desc)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CtaBand title={tt("จองพื้นที่ก่อนคู่แข่ง", "Secure your stand before your competitors do")} mode="exhibit" />
    </>
  );
}
