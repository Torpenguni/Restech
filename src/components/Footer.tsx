import Link from "next/link";
import { getLang, lp, t, tt } from "@/lib/i18n";
import { credibility, event, quickLinks, social } from "@/lib/site";
import NewsletterForm from "./forms/NewsletterForm";

export default function Footer() {
  const lang = getLang();
  return (
    <footer className="bg-ink pb-24 text-white md:pb-28">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo-2027.webp" alt="Restech 2027" className="h-16 w-auto" />
          <p className="mt-3 text-xs text-white/60">{tt(`จัดโดย ${event.organiserTh}`, `Organised by ${event.organiser}`)}</p>
          <p className="mb-3 mt-5 text-xs font-bold uppercase tracking-widest text-white/50">{tt("ติดตามเรา", "Follow Us")}</p>
          <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
            {social.map((s) => (
              <li key={s.label}><a href={s.href} className="inline-block py-1.5 hover:text-saffron">{s.label}</a></li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-saffron">{event.hashtags.join(" ")}</p>
        </div>
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-white/50">{tt("ลิงก์ด่วน", "Quick Links")}</p>
          <ul className="space-y-0.5 text-sm">
            {quickLinks.map((l) => (
              <li key={l.href}><Link href={lp(l.href)} className="inline-block py-1.5 hover:text-saffron">{t(l.label)}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-white/50">{event.edition}</p>
          <p className="text-sm text-white/70">{t(event.dateLabel)}<br />{t(event.venue)}</p>
          <Link href={lp("/plan-your-visit")} className="mt-4 inline-block text-sm font-semibold text-saffron hover:underline">{tt("วางแผนการเดินทาง →", "Plan your trip →")}</Link>
        </div>
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-white/50">{tt("รับข่าวสาร", "Join Our Newsletter")}</p>
          <p className="mb-3 text-sm text-white/60">{tt("ข่าวงาน รายชื่อวิทยากร และโปรโมชันก่อนใคร", "Show updates, speaker news and early-bird offers.")}</p>
          <NewsletterForm lang={lang} />
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x grid gap-6 py-8 md:grid-cols-3">
          {credibility.map((c) => (
            <div key={c.label.en}>
              <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">{t(c.label)}</p>
              <div className="mt-2 flex h-12 items-center justify-center rounded-lg border border-dashed border-white/20 text-xs text-white/40">{t(c.name)}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-white/50 md:flex-row">
          <span>© {new Date().getFullYear()} {event.organiser} All rights reserved.</span>
          <span className="flex gap-4">
            <Link href={lp("/privacy-policy")} className="py-2 hover:text-white">{tt("นโยบายความเป็นส่วนตัว", "Privacy Policy")}</Link>
            <Link href={lp("/site-map")} className="py-2 hover:text-white">{tt("แผนผังเว็บไซต์", "Site Map")}</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
