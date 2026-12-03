import type { Metadata } from "next";
import Link from "next/link";
import { CardGrid, CtaBand, PageHero, SectionHead } from "@/components/Sections";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/schema";
import { event, photos } from "@/lib/site";

export const metadata: Metadata = {
  title: "Japan Pavilion — Japanese Food-Service Equipment & Products at Restech 2027",
  description: "A dedicated pavilion for Japanese kitchen equipment, ingredients and restaurant technology, facing Thai restaurant owners and chain buyers. 日本企業向けパビリオン。",
  alternates: { canonical: "/japan-pavilion" },
};

const why = [
  { title: "Meet restaurant decision-makers", desc: "Restech visitors are restaurant and café owners, chain operators and hotel F&B teams — the people who choose equipment and suppliers." },
  { title: "One pavilion, one story", desc: "Exhibit alongside other Japanese brands in a single, clearly signed zone that buyers can find on the floor plan." },
  { title: "Japanese-speaking support", desc: "Penguin X has a Japanese-speaking representative who handles enquiries, booking and on-site coordination in Japanese." },
  { title: "Directory listing all year", desc: "Every pavilion exhibitor gets a company page and product pages on restechexpo.com that stay online after the show." },
];

export default function JapanPavilionPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Japan Pavilion", path: "/japan-pavilion" }])} />
      <PageHero eyebrow="Exhibitor" title="Japan Pavilion" intro={`Japanese kitchen equipment, ingredients and restaurant technology in one zone at ${event.edition}, ${event.dateLabel}, ${event.venue}.`} image={photos.exhibitorDemo}>
        <Link href="/book-a-stand?pavilion=japan" className="btn-primary uppercase">Enquire about the Japan Pavilion</Link>
      </PageHero>

      <section className="section-y">
        <div className="container-x">
          <SectionHead eyebrow="Why exhibit" title="Reach Thailand's restaurant buyers" />
          <CardGrid items={why} />
        </div>
      </section>

      <section lang="ja" className="section-y bg-mist">
        <div className="container-x max-w-3xl">
          <p className="eyebrow">日本語</p>
          <h2 className="h2 mt-2">ジャパン・パビリオン出展のご案内</h2>
          <div className="mt-6 space-y-4 leading-relaxed text-ink/80">
            <p>Restech（レステック）は、タイの飲食店経営者・チェーン本部・ホテルF&amp;B担当者を対象とした、レストラン向けテクノロジーと設備の専門展示会です。</p>
            <p>{event.edition}では、日本の厨房機器・食材・飲食店向けテクノロジーを紹介する「ジャパン・パビリオン」を設置する予定です。会期は2027年8月26日〜28日、会場はインパクト・ムアントンタニです。</p>
            <p>出展のご相談・お見積りは、日本語対応の担当者が承ります。下記フォームまたはメールにてお問い合わせください。</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/book-a-stand?pavilion=japan" className="btn-primary">出展のお問い合わせ</Link>
            <a href={`mailto:${event.email}?subject=Japan%20Pavilion%20Restech%202027`} className="btn-outline">メールで問い合わせる</a>
          </div>
        </div>
      </section>

      <CtaBand title="Bring your brand to Thai restaurant owners" mode="exhibit" />
    </>
  );
}
