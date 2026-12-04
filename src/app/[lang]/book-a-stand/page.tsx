import { Suspense } from "react";
import ExhibitorForm from "@/components/forms/ExhibitorForm";
import { PageHero } from "@/components/Sections";
import { initLang, tt } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  await initLang(params);
  return pageMeta({
    path: "/book-a-stand",
    title: tt("จองบูธงาน Restech 2027", "Book a Stand"),
    description: tt(
      "สนใจออกบูธงาน Restech 2027 กรอกข้อมูลสินค้าและขนาดบูธที่ต้องการ ทีมงานจะส่งแผนผัง แพ็กเกจ และราคาภายใน 2 วันทำการ",
      "Enquire about a stand at Restech 2027. Tell us about your products and preferred stand size and our team will send options and the floor plan.",
    ),
  });
}

export default async function BookAStand({ params }: Props) {
  const lang = await initLang(params);
  const next = lang === "th" ? ["ทีมขายตรวจสอบข้อมูล", "ส่งแผนผังและแพ็กเกจที่แนะนำ", "เลือกบูธและยืนยัน"] : ["Our sales team reviews your enquiry.", "We share the floor plan and recommended packages.", "You choose your stand and confirm."];
  return (
    <>
      <PageHero eyebrow={tt("ผู้ออกบูธ", "Exhibit")} title={tt("จองบูธงาน Restech", "Book a stand at Restech")} intro={tt("บอกเราเกี่ยวกับธุรกิจของคุณ ทีมงานจะตอบกลับภายใน 2 วันทำการพร้อมแผนผัง แพ็กเกจ และราคา", "Tell us about your business. We'll reply within 2 working days with the floor plan, packages and pricing.")} />
      <section className="py-16">
        <div className="container-x grid gap-12 lg:grid-cols-[2fr_1fr]">
          <Suspense fallback={null}><ExhibitorForm lang={lang} /></Suspense>
          <aside className="h-fit space-y-4 rounded-2xl bg-mist p-6 text-sm">
            <h2 className="text-lg font-bold">{tt("ขั้นตอนถัดไป", "What happens next?")}</h2>
            <ol className="list-decimal space-y-2 pl-5 text-ink/70">{next.map((n) => <li key={n}>{n}</li>)}</ol>
          </aside>
        </div>
      </section>
    </>
  );
}
