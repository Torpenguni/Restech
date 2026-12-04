import BrochureForm from "@/components/forms/BrochureForm";
import { PageHero } from "@/components/Sections";
import { initLang, tt } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  await initLang(params);
  return pageMeta({
    path: "/join-mailing-list",
    title: tt("รับข่าวสารและดาวน์โหลดโบรชัวร์", "Mailing List & Brochure"),
    description: tt("สมัครรับข่าวสารงาน Restech และดาวน์โหลดโบรชัวร์ Restech 2027 ข้อมูลผู้เข้าชม แผนผังงาน และแพ็กเกจสำหรับผู้ออกบูธ", "Join the Restech mailing list for show news and download the Restech 2027 brochure."),
  });
}

export default async function JoinMailingList({ params }: Props) {
  const lang = await initLang(params);
  return (
    <>
      <PageHero eyebrow={tt("ข่าวสาร", "Media Centre")} title={tt("รับข่าวสารและดาวน์โหลดโบรชัวร์", "Join Our Mailing List & Download the Brochure")} intro={tt("รับโบรชัวร์ Restech ข้อมูลผู้เข้าชม แผนผัง และแพ็กเกจ พร้อมข่าวสารงาน", "Get the Restech brochure — visitor profile, floor plan and packages — and stay updated on the show.")} />
      <section className="py-16">
        <div className="container-x max-w-xl"><BrochureForm lang={lang} /></div>
      </section>
    </>
  );
}
