import Link from "next/link";
import { notFound } from "next/navigation";
import { CardGrid, CtaBand, PageHero } from "@/components/Sections";
import { initLang, lp, tt } from "@/lib/i18n";
import { getInfoPage, infoSlugs, isIndexable } from "@/lib/pages";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => infoSlugs.map((slug) => ({ slug }));

type Props = { params: Promise<{ lang: string; slug: string }> };

export async function generateMetadata({ params }: Props) {
  const lang = await initLang(params);
  const { slug } = await params;
  const pg = getInfoPage(slug, lang);
  if (!pg) return {};
  return pageMeta({ path: `/${slug}`, title: pg.title, description: pg.intro, noindex: !isIndexable(slug, lang) });
}

export default async function InfoPage({ params }: Props) {
  const lang = await initLang(params);
  const { slug } = await params;
  const page = getInfoPage(slug, lang);
  if (!page) notFound();
  const pending = page.sections.some((s) => s.body.trim().startsWith("TODO"));
  return (
    <>
      <PageHero eyebrow={page.eyebrow} title={page.title} intro={page.intro} />
      <section className="section-y">
        {page.children && <div className="container-x mb-10"><CardGrid items={page.children} numbered={false} /></div>}
        <div className="container-x max-w-3xl space-y-8">
          {/* Sections still marked TODO in pages.ts are not shown publicly */}
          {page.sections
            .filter((s) => !s.body.trim().startsWith("TODO"))
            .map((s) => (
              <div key={s.heading}>
                <h2 className="text-xl font-semibold md:text-2xl">{s.heading}</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-ink/70 md:text-base">{s.body.replace(/\s*TODO:.*$/, "")}</p>
              </div>
            ))}
          {pending && (
            <p className="rounded-2xl border border-line bg-white/60 px-5 py-4 text-sm text-ink/60">
              {tt("รายละเอียดเพิ่มเติมจะประกาศเมื่อใกล้วันงาน มีคำถาม? ", "More details will be announced closer to the show. Questions? ")}
              <Link href={lp("/contact-us")} className="font-semibold text-brand hover:underline">{tt("ติดต่อทีม Restech", "Contact the Restech team")}</Link>
            </p>
          )}
        </div>
      </section>
      {page.cta && <CtaBand title={tt("พบกันที่ Restech 2027", "Join us at Restech 2027")} mode={page.cta} />}
    </>
  );
}
