import VisitorForm from "@/components/forms/VisitorForm";
import { PageHero } from "@/components/Sections";
import { initLang, t, tt } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { event } from "@/lib/site";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  await initLang(params);
  return pageMeta({
    path: "/visitor-registration",
    title: tt("ลงทะเบียนเข้าชมงาน Restech 2027 ฟรี", "Visitor Registration — Free Trade Pass"),
    description: tt(
      "ลงทะเบียนเข้าชมงาน Restech 2027 ฟรี งานแสดงสินค้าเทคโนโลยีและอุปกรณ์ร้านอาหาร 26–28 สิงหาคม 2570 อิมแพ็ค เมืองทองธานี รับ QR เข้างานทางอีเมล",
      "Register free for Restech 2027, Thailand's restaurant technology expo, 26–28 August 2027 at IMPACT Exhibition Center, Muang Thong Thani. Get your QR badge by email.",
    ),
  });
}

export default async function Register({ params }: Props) {
  const lang = await initLang(params);
  const perks = lang === "th" ? ["เข้าชมทุกฮอลล์", "งานสัมมนาบนเวทีหลักและเวที Talk", "ครัวสาธิตเทคโนโลยี", "Business Matching กับผู้ออกบูธ"] : ["Access to all exhibition halls", "Main Stage and conference sessions", "Tech Demo Kitchen", "Business matching with exhibitors"];
  return (
    <>
      <PageHero eyebrow={tt("เข้าชมงาน", "Visit")} title={tt("ลงทะเบียนเข้าชมฟรี", "Register for your free trade pass")} intro={`${t(event.dateLabel)} · ${t(event.venue)} ${tt("· สำหรับผู้ประกอบการ อายุ 18 ปีขึ้นไป", "· Trade visitors only, aged 18+.")}`} />
      <section className="py-16">
        <div className="container-x grid gap-12 lg:grid-cols-[2fr_1fr]">
          <VisitorForm lang={lang} />
          <aside className="h-fit space-y-3 rounded-2xl bg-mist p-6 text-sm text-ink/70">
            <h2 className="text-lg font-bold text-ink">{tt("สิ่งที่ได้รับ", "Your pass includes")}</h2>
            <ul className="list-disc space-y-1 pl-5">{perks.map((p) => <li key={p}>{p}</li>)}</ul>
          </aside>
        </div>
      </section>
    </>
  );
}
