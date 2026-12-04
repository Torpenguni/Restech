import Link from "next/link";
import { getLang, lp, t, tt } from "@/lib/i18n";
import { categories, zones } from "@/lib/categories";
import { cta, faqs, photos, sponsorTiers, ticker } from "@/lib/site";

/* eslint-disable @next/next/no-img-element */

export function SectionHead({ eyebrow, title, intro, center, light }: { eyebrow?: string; title: string; intro?: string; center?: boolean; light?: boolean }) {
  return (
    <div className={`mb-6 max-w-3xl md:mb-10 ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className={`h2 ${eyebrow ? "mt-2 md:mt-3" : ""}`}>{title}</h2>
      {intro && <p className={`mt-3 text-[15px] md:mt-4 md:text-lg ${light ? "text-white/70" : "text-ink/65"}`}>{intro}</p>}
    </div>
  );
}

export function Breadcrumb({ items, light = true }: { items: { label: string; href?: string }[]; light?: boolean }) {
  const base = light ? "text-white/60" : "text-ink/50";
  const hover = light ? "hover:text-white" : "hover:text-brand";
  return (
    <nav aria-label="Breadcrumb" className={`mb-5 text-xs uppercase tracking-[0.18em] ${base}`}>
      <Link href={lp("/")} className={hover}>{tt("หน้าแรก", "Home")}</Link>
      {items.map((it) => (
        <span key={it.label}>
          {" / "}
          {it.href ? <Link href={lp(it.href)} className={hover}>{it.label}</Link> : <span className={light ? "text-white" : "text-ink"}>{it.label}</span>}
        </span>
      ))}
    </nav>
  );
}

/** Inner-page hero: dark photographic band. */
export function PageHero({ eyebrow, title, intro, image = photos.boothCrowd, crumbs, children }: { eyebrow: string; title: string; intro?: string; image?: string; crumbs?: { label: string; href?: string }[]; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <img src={image} alt="" className="photo absolute inset-0 h-full w-full opacity-35" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
      <div className="container-x relative py-10 md:py-20">
        <Breadcrumb items={crumbs ?? [{ label: eyebrow }, { label: title }]} />
        <h1 className="font-display max-w-3xl text-[2rem] font-semibold leading-[1.15] sm:text-[2.5rem] md:text-5xl">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-base text-white/75 md:text-lg">{intro}</p>}
        {children && <div className="mt-8 grid grid-cols-1 gap-3 sm:flex sm:flex-wrap">{children}</div>}
      </div>
    </section>
  );
}

/** Three primary CTAs. */
export function TripleCta({ dark = true, center = true }: { dark?: boolean; center?: boolean }) {
  return (
    <div className={`grid w-full grid-cols-2 gap-3 sm:flex sm:w-auto sm:flex-wrap ${center ? "sm:justify-center" : ""}`}>
      <Link href={lp(cta.register.href)} className="btn-primary px-3 uppercase">{t(cta.register.label)}</Link>
      <Link href={lp(cta.exhibit.href)} className={`${dark ? "btn-light" : "btn bg-ink text-white hover:bg-navy"} px-3 uppercase`}>{t(cta.exhibit.label)}</Link>
      <Link href={lp(cta.brochure.href)} className={`${dark ? "btn-ghost" : "btn-outline"} col-span-2 uppercase`}>{t(cta.brochure.label)} ↓</Link>
    </div>
  );
}

/** Infinite ticker of show sectors. */
export function SectorTicker() {
  const row = [...ticker, ...ticker];
  return (
    <div className="overflow-hidden border-y border-ink/10 bg-saffron py-3.5 text-ink" aria-hidden="true">
      <div className="marquee flex w-max gap-8 whitespace-nowrap">
        {row.map((x, i) => (
          <span key={i} className="flex items-center gap-8 text-sm font-semibold uppercase tracking-[0.18em]">
            {t(x)} <span className="text-brand">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function CardGrid({ items, numbered = true, dark = false }: { items: { title: string; desc: string; href?: string }[]; numbered?: boolean; dark?: boolean }) {
  const base = dark ? "border-white/10 bg-white/[0.04] text-white" : "border-line bg-white";
  return (
    <div className="scroller md:grid-cols-2 md:gap-5 lg:grid-cols-3">
      {items.map((it, i) => {
        const inner = (
          <>
            {numbered && <span className="font-display text-3xl text-brand">{String(i + 1).padStart(2, "0")}</span>}
            <h3 className="mt-3 text-lg font-semibold">{it.title}</h3>
            <p className={`mt-2 text-sm leading-relaxed ${dark ? "text-white/65" : "text-ink/65"}`}>{it.desc}</p>
            {it.href && <span className="mt-5 inline-block text-xs font-bold uppercase tracking-widest text-brand">{tt("อ่านต่อ →", "Find out more →")}</span>}
          </>
        );
        return it.href ? (
          <Link key={it.title} href={lp(it.href)} className={`rounded-2xl border p-5 transition hover:-translate-y-1 hover:shadow-xl md:p-7 ${base}`}>{inner}</Link>
        ) : (
          <div key={it.title} className={`rounded-2xl border p-5 md:p-7 ${base}`}>{inner}</div>
        );
      })}
    </div>
  );
}

/** Photographic spotlight cards — image fills the card, text over a gradient. */
export function SpotlightCards({ items }: { items: { title: string; desc: string; href: string; image?: string }[] }) {
  return (
    <div className={`scroller md:grid-cols-2 md:gap-5 ${items.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {items.map((it) => (
        <Link key={it.title} href={lp(it.href)} className="group relative flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-2xl bg-navy p-5 text-white md:aspect-square md:p-6">
          {it.image ? <img src={it.image} alt="" className="photo absolute inset-0 h-full w-full transition duration-700 group-hover:scale-105" loading="lazy" /> : <div className="bg-hero absolute inset-0" />}
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
          <div className="relative">
            <h3 className="font-display text-lg font-semibold leading-tight md:text-xl">{it.title}</h3>
            <p className="mt-2 text-sm text-white/75">{it.desc}</p>
            <span className="mt-4 inline-block text-xs font-bold uppercase tracking-widest text-saffron">{tt("อ่านต่อ →", "Find out more →")}</span>
          </div>
        </Link>
      ))}
    </div>
  );
}

/** Product categories grouped by zone — every tile links to its category hub. */
export function CategoryGrid() {
  const lang = getLang();
  return (
    <div className="space-y-8 md:space-y-12">
      {zones.map((z) => {
        const items = categories.filter((c) => c.zone === z.key);
        return (
          <div key={z.key}>
            <div className="mb-3 flex items-center gap-4 md:mb-5">
              <h2 className="text-xs font-bold uppercase tracking-[0.22em] text-brand">{z.title[lang]}</h2>
              <span className="h-px flex-1 bg-line" />
            </div>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {items.map((c) => (
                <li key={c.slug}>
                  <Link href={lp(`/exhibitors/category/${c.slug}`)} className="group block h-full rounded-2xl border border-line bg-white p-5 transition hover:border-brand hover:shadow-lg">
                    <h3 className="font-semibold leading-snug group-hover:text-brand">{c.name[lang]}</h3>
                    <p className="mt-2 text-sm text-ink/60">{c.intro[lang]}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

export function SupportedBy() {
  return (
    <div className="mb-10 text-center md:mb-16">
      <p className="eyebrow mb-4 md:mb-6">{tt("หน่วยงานสนับสนุน", "Official supporters")}</p>
      <img src="/images/supported-by.png" alt={tt("หน่วยงานสนับสนุนงาน Restech 2027", "Official supporters of Restech 2027")} className="mx-auto w-full max-w-3xl" loading="lazy" />
    </div>
  );
}

/** Sponsorship packages — tier names + enquiry CTA (no empty logo slots). */
export function SponsorTiers() {
  return (
    <div className="mx-auto flex max-w-4xl flex-col items-center gap-5 rounded-3xl border border-line bg-white/70 px-6 py-8 text-center md:flex-row md:justify-between md:px-10 md:text-left">
      <div>
        <p className="text-lg font-semibold md:text-xl">{tt("เปิดรับสปอนเซอร์ Restech 2027 แล้ว", "Sponsorship packages are open for Restech 2027")}</p>
        <p className="mt-2 flex flex-wrap justify-center gap-2 md:justify-start">
          {sponsorTiers.map((tier) => (
            <span key={tier} className="rounded-full border border-ink/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ink/70">{tier}</span>
          ))}
        </p>
      </div>
      <Link href={lp(cta.sponsor.href)} className="btn-primary shrink-0 uppercase">{tt("ขอรายละเอียดแพ็กเกจ", "Request sponsorship deck")}</Link>
    </div>
  );
}

export function Faq({ items }: { items?: { q: string; a: string }[] }) {
  const list = items ?? faqs.map((f) => ({ q: t(f.q), a: t(f.a) }));
  return (
    <div className="mx-auto max-w-3xl divide-y divide-line border-y border-line">
      {list.map((f) => (
        <details key={f.q} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-base font-medium md:py-6 md:text-lg">
            {f.q}
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink/15 text-brand transition group-open:rotate-45">+</span>
          </summary>
          <p className="-mt-1 pb-4 pr-10 text-sm text-ink/65 md:pb-6 md:text-base">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function CtaBand({ title, text, mode = "both" }: { title: string; text?: string; mode?: "register" | "exhibit" | "both" }) {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <img src={photos.stageCrowd} alt="" className="photo absolute inset-0 h-full w-full opacity-25" loading="lazy" />
      <div className="container-x relative flex flex-col items-start justify-between gap-5 py-10 md:flex-row md:items-center md:py-14">
        <div>
          <h2 className="font-display text-2xl font-semibold md:text-4xl">{title}</h2>
          {text && <p className="mt-2 text-white/75">{text}</p>}
        </div>
        <div className="grid w-full grid-cols-1 gap-3 sm:flex sm:w-auto sm:flex-wrap">
          {mode !== "exhibit" && <Link href={lp(cta.register.href)} className="btn-primary uppercase">{t(cta.register.label)}</Link>}
          {mode !== "register" && <Link href={lp(cta.bookStand.href)} className="btn-light uppercase">{t(cta.bookStand.label)}</Link>}
          <Link href={lp(cta.brochure.href)} className="btn-ghost uppercase">{t(cta.brochure.label)}</Link>
        </div>
      </div>
    </section>
  );
}
