import Link from "next/link";
import { PageHero } from "@/components/Sections";
import { initLang, lp, t, tt } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { cta, event } from "@/lib/site";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  await initLang(params);
  return pageMeta({
    path: "/contact-us",
    title: tt("ติดต่อทีมงาน Restech", "Contact Us"),
    description: tt("ติดต่อทีมงาน Restech 2027 (Penguin X) เรื่องการเข้าชม การออกบูธ สปอนเซอร์ และสื่อมวลชน", "Contact the Restech 2027 team at Penguin X for visitor, exhibitor, sponsorship and media enquiries."),
  });
}

export default async function Contact({ params }: Props) {
  await initLang(params);
  const teams = [
    { title: tt("ออกบูธและสปอนเซอร์", "Exhibiting & Sponsorship"), desc: tt("บูธ แพ็กเกจ และราคา", "Stands, packages and pricing."), href: cta.bookStand.href, label: t(cta.bookStand.label) },
    { title: tt("เข้าชมงาน", "Visiting"), desc: tt("ลงทะเบียน บัตรเข้างาน และ Hosted Buyer", "Registration, badges and hosted buyers."), href: cta.register.href, label: t(cta.register.label) },
    { title: tt("สื่อมวลชนและพันธมิตร", "Media & Partnerships"), desc: tt("ลงทะเบียนสื่อและพันธมิตรสื่อ", "Press accreditation and media partners."), href: "/press-release", label: tt("ข่าวประชาสัมพันธ์", "Press Releases") },
  ];
  return (
    <>
      <PageHero eyebrow={tt("เกี่ยวกับงาน", "The Event")} title={tt("ติดต่อเรา", "Contact Us")} intro={`${tt("อีเมล", "Email")} ${event.email}${event.phone ? ` · ${tt("โทร", "Tel")} ${event.phone}` : ""}`} />
      <section className="py-16">
        <div className="container-x grid gap-6 md:grid-cols-3">
          {teams.map((x) => (
            <div key={x.title} className="rounded-2xl border border-ink/10 p-6">
              <h2 className="text-lg font-bold">{x.title}</h2>
              <p className="mt-2 text-sm text-ink/70">{x.desc}</p>
              <Link href={lp(x.href)} className="mt-4 inline-block text-sm font-semibold text-brand">{x.label} →</Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
