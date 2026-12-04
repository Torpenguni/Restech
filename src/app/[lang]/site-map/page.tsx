import Link from "next/link";
import { PageHero } from "@/components/Sections";
import { categories } from "@/lib/categories";
import { initLang, lp, t, tt } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { nav, quickLinks } from "@/lib/site";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  await initLang(params);
  return pageMeta({
    path: "/site-map",
    title: tt("แผนผังเว็บไซต์", "Site Map"),
    description: tt("ทุกหน้าในเว็บไซต์ Restech: ข้อมูลงาน ผู้เข้าชม ผู้ออกบูธ หมวดสินค้า และบทความ", "Every page on restechexpo.com: the event, visitor and exhibitor information, the exhibitor directory and Restech Insights."),
  });
}

export default async function SiteMap({ params }: Props) {
  await initLang(params);
  return (
    <>
      <PageHero eyebrow={tt("เมนู", "Navigation")} title={tt("แผนผังเว็บไซต์", "Site Map")} />
      <section className="py-16">
        <div className="container-x grid gap-10 md:grid-cols-3 lg:grid-cols-6">
          {nav.map((item) => (
            <div key={item.label.en}>
              <h2 className="mb-3 font-bold">{t(item.label)}</h2>
              <ul className="space-y-1.5 text-sm">
                {[...new Map(item.groups.flatMap((g) => g.links).map((l) => [l.href, l])).values()].map((l) => (
                  <li key={l.href}><Link href={lp(l.href)} className="text-ink/70 hover:text-brand">{t(l.label)}</Link></li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h2 className="mb-3 font-bold">{tt("หมวดสินค้า", "Product categories")}</h2>
            <ul className="space-y-1.5 text-sm">
              {categories.map((c) => <li key={c.slug}><Link href={lp(`/exhibitors/category/${c.slug}`)} className="text-ink/70 hover:text-brand">{t(c.name)}</Link></li>)}
            </ul>
          </div>
        </div>
        <div className="container-x mt-10 flex flex-wrap gap-4 text-sm">
          {quickLinks.map((l) => <Link key={l.href} href={lp(l.href)} className="text-ink/60 hover:text-brand">{t(l.label)}</Link>)}
        </div>
      </section>
    </>
  );
}
