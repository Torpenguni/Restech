import JsonLd from "@/components/JsonLd";
import { CtaBand, Faq, PageHero } from "@/components/Sections";
import { initLang, tt } from "@/lib/i18n";
import { faqLd } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  await initLang(params);
  return pageMeta({
    path: "/faqs",
    title: tt("คำถามที่พบบ่อย งาน Restech 2027", "FAQs"),
    description: tt(
      "คำตอบเรื่องวันและสถานที่จัดงาน การลงทะเบียนเข้าชมฟรี สินค้าในงาน ใครควรมา และวิธีจองบูธ Restech 2027",
      "Answers to common questions about Restech 2027: dates, venue, free registration, who exhibits, who visits and how to book a stand.",
    ),
  });
}

export default async function Faqs({ params }: Props) {
  const lang = await initLang(params);
  return (
    <>
      <JsonLd data={faqLd(lang)} />
      <PageHero eyebrow={tt("เกี่ยวกับงาน", "The Event")} title={tt("คำถามที่พบบ่อย", "Frequently Asked Questions")} />
      <section className="py-16"><div className="container-x"><Faq /></div></section>
      <CtaBand title={tt("ยังมีคำถาม?", "Still have questions?")} text={tt("ติดต่อทีมงานได้เลย", "Contact our team — we're happy to help.")} />
    </>
  );
}
