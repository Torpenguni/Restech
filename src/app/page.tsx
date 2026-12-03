import Link from "next/link";
import Countdown from "@/components/Countdown";
import SegmentIcons from "@/components/SegmentIcons";
import {
  Faq,
  SectionHead,
  SectorTicker,
  SpotlightCards,
  SponsorTiers,
  SupportedBy,
  TripleCta,
} from "@/components/Sections";
import { cta, event, newAt, photos, segments, stats, whatsNew, whyExhibit } from "@/lib/site";

/* eslint-disable @next/next/no-img-element */

// Who you'll meet — icon row (icon paths from Lucide, ISC licence)
const audience = [
  { t: "Restaurant & café owners", icon: <><path d="M17 8h1a4 4 0 1 1 0 8h-1" /><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" /><path d="M6 2v2M10 2v2M14 2v2" /></> },
  { t: "Chains, hotels & franchise groups", icon: <><rect x="4" y="2" width="16" height="20" rx="2" /><path d="M9 22v-4h6v4" /><path d="M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01" /></> },
  { t: "Technology & innovation buyers", icon: <><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" /><path d="M9 18h6M10 22h4" /></> },
  { t: "Business matching", icon: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></> },
];

const heroSlides = [photos.hallOverview, photos.mainStage, photos.robotDemo, photos.vipWalk];

// Homepage — 12 blocks. Testimonials return once real quotes exist (see Testimonials in Sections.tsx). Detail lives on inner pages; quick links and newsletter live in the footer.
export default function Home() {
  return (
    <>
      {/* 1. Hero — full-screen, cinematic crossfade of real Restech photos, giant date lockup */}
      <section className="grain relative flex min-h-[100svh] flex-col overflow-hidden bg-ink text-white">
        <div className="absolute inset-0" aria-hidden="true">
          {heroSlides.map((src, i) => (
            <img key={src} src={src} alt="" className="hero-slide photo absolute inset-0 h-full w-full" style={{ animationDelay: `${i * 7}s` }} fetchPriority={i === 0 ? "high" : "low"} />
          ))}
        </div>
        <div className="absolute inset-0 bg-ink/55" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_55%_at_15%_100%,rgb(233_90_24/0.45),transparent_70%),radial-gradient(45%_50%_at_95%_10%,rgb(6_5_255/0.35),transparent_70%)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/70" />
        {/* neon beams */}
        <div aria-hidden="true" className="beam pointer-events-none absolute -top-10 right-[14%] hidden h-[120%] w-[3px] rotate-[8deg] bg-gradient-to-b from-transparent via-[#4d6bff] to-transparent shadow-[0_0_40px_8px_rgb(6_5_255/0.6)] md:block" />
        <div aria-hidden="true" className="beam pointer-events-none absolute -top-10 right-[18%] hidden h-[120%] w-[3px] rotate-[8deg] bg-gradient-to-b from-transparent via-brand to-transparent shadow-[0_0_40px_8px_rgb(233_90_24/0.6)] [animation-delay:3s] md:block" />

        <div className="container-x relative grid flex-1 content-center gap-10 py-14 md:py-20 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p className="rise eyebrow !text-saffron">Thailand&apos;s restaurant technology &amp; food-service expo</p>
            <img src="/images/logo-2027.webp" alt={event.fullName} className="rise mt-6 w-[16rem] [animation-delay:.1s] sm:w-[20rem] md:mt-7 md:w-[24rem]" />
            <h1 className="rise font-display mt-6 text-[2.6rem] font-semibold uppercase leading-[0.95] tracking-tight [animation-delay:.2s] sm:text-6xl md:mt-7 md:text-7xl xl:text-[5.5rem]">
              <span className="text-glow-gradient">{event.theme}</span>
            </h1>
            <p className="rise mt-5 max-w-2xl text-[15px] text-white/80 [animation-delay:.3s] md:mt-6 md:text-lg">
              Three days, one floor, every system a restaurant runs on — kitchen equipment, ingredients, POS and payments, delivery, franchise and the restaurants of the future.
            </p>
            <div className="rise mt-8 grid grid-cols-1 gap-3 [animation-delay:.5s] sm:flex sm:flex-wrap md:mt-10">
              <Link href={cta.register.href} className="btn-primary px-8 py-4 text-base uppercase shadow-[0_10px_40px_-10px_rgb(233_90_24/0.9)]">Get your free trade pass</Link>
              <Link href={cta.bookStand.href} className="btn-light px-8 py-4 text-base uppercase">Book a stand</Link>
              <Link href={cta.brochure.href} className="btn-ghost px-8 py-4 text-base uppercase">Brochure ↓</Link>
            </div>
          </div>

          {/* Giant date lockup */}
          <div className="rise [animation-delay:.4s] lg:col-span-5 lg:justify-self-end">
            <div className="rounded-3xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-md md:p-8">
              <div className="flex flex-wrap items-end gap-x-4 gap-y-3">
                <span className="font-display whitespace-nowrap text-[4.5rem] font-semibold leading-[0.8] tabular-nums md:text-[6rem] xl:text-[6.75rem]">26–28</span>
                <span className="pb-1 text-sm font-semibold uppercase leading-tight tracking-[0.2em] md:text-lg">August <span className="text-saffron">2027</span></span>
              </div>
              <div className="my-5 h-px bg-gradient-to-r from-brand via-saffron to-transparent md:my-6" />
              <p className="text-sm uppercase leading-relaxed tracking-[0.18em] text-white/85 md:text-base">IMPACT Exhibition Center<br />Muang Thong Thani · Bangkok</p>
              <p className="mt-4 text-xs uppercase tracking-[0.2em] text-white/55">Free entry for trade visitors</p>
            </div>
          </div>
        </div>

        {/* Countdown strip, part of the hero */}
        <div className="relative border-t border-white/10 bg-ink/60 backdrop-blur-md">
          <div className="container-x flex flex-col items-center justify-between gap-3 py-4 text-center md:flex-row md:py-5 md:text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/70">Countdown to {event.edition}</p>
            <Countdown date={event.startDate} />
            <p className="hidden text-xs uppercase tracking-[0.2em] text-white/60 md:block">Opening hours: {event.hours}</p>
          </div>
        </div>
      </section>

      {/* 3. Sector ticker */}
      <SectorTicker />

      {/* 3b. By the numbers — oversized numerals */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(50%_80%_at_0%_50%,rgb(233_90_24/0.25),transparent_70%),radial-gradient(40%_80%_at_100%_50%,rgb(6_5_255/0.25),transparent_70%)]" />
        <div className="container-x relative py-12 md:py-20">
          <p className="eyebrow text-center !text-saffron">{event.edition} by the numbers</p>
          <dl className="mt-8 grid grid-cols-2 gap-y-10 md:mt-12 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="px-2 text-center md:border-l md:border-white/10 md:first:border-l-0">
                <dd className="font-display text-[2.75rem] font-semibold leading-none tabular-nums sm:text-6xl lg:text-7xl"><span className="text-glow-gradient">{s.value}</span></dd>
                <dt className="mt-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/60 md:text-xs">{s.label}</dt>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-center text-[11px] text-white/40">*Projected figures</p>
        </div>
      </section>

      {/* 4. About + by the numbers + food mosaic */}
      <section className="section-y">
        <div className="container-x grid items-center gap-8 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="eyebrow">About {event.edition}</p>
            <h2 className="h2 mt-3">One floor. <em className="text-brand">Every system</em> a restaurant runs on.</h2>
            <p className="mt-4 text-[15px] text-ink/65 md:mt-6 md:text-lg">
              {event.name} brings restaurant owners, chain and hotel F&amp;B operators, franchise groups and food-service buyers together with the suppliers behind the modern restaurant — from the kitchen pass to the cloud.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 md:mt-8">
              <Link href="/about-restech" className="btn bg-ink text-white uppercase hover:bg-navy">About the show</Link>
              <Link href="/why-visit" className="btn-outline uppercase">Why visit</Link>
            </div>
          </div>
          <div className="grid h-[15rem] grid-cols-5 grid-rows-6 gap-2 sm:h-[22rem] md:h-[32rem] md:gap-3">
            <img src={photos.showFloor} alt="Visitors filling the aisles of the Restech show floor" className="photo col-span-3 row-span-6 h-full w-full rounded-2xl" loading="lazy" />
            <img src={photos.networking} alt="Restaurant leaders networking at Restech" className="photo col-span-2 row-span-3 h-full w-full rounded-2xl" loading="lazy" />
            <img src={photos.boothCrowd} alt="Visitors at an exhibitor demo counter" className="photo col-span-2 row-span-3 h-full w-full rounded-2xl" loading="lazy" />
          </div>
        </div>
      </section>

      {/* 5. Who you'll meet */}
      <section className="bg-mist section-y">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHead eyebrow="Who you'll meet" title={`Your customers are at ${event.edition}`} intro="Decision-makers looking for the equipment, systems and partners that move their business forward." />
            <div className="order-last flex shrink-0 flex-wrap gap-3 md:order-none md:mb-10">
              <Link href={cta.bookStand.href} className="btn-primary uppercase">I want to exhibit</Link>
              <Link href={cta.sponsor.href} className="btn-outline uppercase">Sponsorship</Link>
            </div>
          </div>
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {audience.map(({ t, icon }) => (
              <li key={t} className="flex items-center gap-2.5 rounded-xl border border-line bg-white/70 px-3 py-3 md:gap-3 md:rounded-2xl md:px-4 md:py-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand md:h-11 md:w-11">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {icon}
                  </svg>
                </span>
                <span className="text-[13px] font-semibold leading-snug md:text-[15px]">{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. Show sectors — icon grid (THAIFEX-style) */}
      <section className="section-y">
        <div className="container-x grid gap-8 lg:grid-cols-[1fr_1.5fr] lg:items-center lg:gap-16">
          <div>
            <p className="eyebrow">Show sectors</p>
            <h2 className="h2 mt-2 md:mt-3">All of restaurant tech &amp; operations <em className="text-brand">under one roof</em></h2>
            <p className="mt-3 text-[15px] text-ink/65 md:mt-4 md:text-lg">
              {segments.length} sectors across <strong className="font-semibold text-electric">Restaurant Technology</strong> and <strong className="font-semibold text-brand">Restaurant Operations</strong> — compare suppliers zone by zone.
            </p>
            <Link href="/show-segments" className="btn-outline mt-5 hidden uppercase md:mt-6 lg:inline-flex">Explore all sectors</Link>
          </div>
          <SegmentIcons />
        </div>
      </section>

      {/* 6b. Full-bleed statement */}
      <section className="relative flex min-h-[70vh] items-end overflow-hidden bg-ink text-white md:min-h-[85vh]">
        <img src={photos.stageCrowd} alt="Crowds at the entrance to Restech at IMPACT Muang Thong Thani" className="photo absolute inset-0 h-full w-full" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
        <div className="container-x relative pb-12 md:pb-20">
          <p className="eyebrow !text-saffron">One floor · Three days</p>
          <p className="font-display mt-4 max-w-4xl text-4xl font-semibold leading-[1.05] md:text-6xl lg:text-7xl">
            Where Thailand&apos;s restaurant industry <span className="text-glow-gradient">meets what&apos;s next.</span>
          </p>
          <Link href={cta.register.href} className="btn-primary mt-8 px-9 py-4 text-base uppercase">Register free</Link>
        </div>
      </section>

      {/* 7. Programme highlights + new for 2027 */}
      <section className="bg-ink section-y text-white">
        <div className="container-x">
          <SectionHead light eyebrow="On the show floor" title="Programme highlights" intro="Two stages, business matching and a working vision of the restaurant of the future." />
          <SpotlightCards items={whatsNew} />
          <div className="mt-6 grid gap-3 border-t border-white/10 pt-6 md:mt-10 md:grid-cols-[auto_1fr_1fr_1fr] md:items-start md:gap-8 md:pt-8">
            <p className="eyebrow !text-saffron md:pt-1">New for 2027</p>
            {newAt.map((c) => (
              <Link key={c.title} href={c.href} className="group">
                <h3 className="font-semibold group-hover:text-saffron">{c.title} →</h3>
                <p className="mt-1 hidden text-sm text-white/60 md:block">{c.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Why exhibit + floor plan */}
      <section className="section-y">
        <div className="container-x grid gap-6 lg:grid-cols-2 lg:gap-16">
          <div className="lg:sticky lg:top-36 lg:self-start">
            <p className="eyebrow">For exhibitors</p>
            <h2 className="h2 mt-3">Why leading brands choose Restech</h2>
            <a href="/images/floor-plan.webp" target="_blank" rel="noopener" className="group mt-5 block md:mt-8">
              <img src="/images/floor-plan.webp" alt="Restech 2026 floor plan (reference), IMPACT Hall 5–6" className="w-full rounded-2xl border border-line bg-white shadow-lg" loading="lazy" />
              <span className="mt-2 block text-[11px] text-ink/50 group-hover:text-brand md:mt-3 md:text-xs">Floor plan reference from 2026 — 2027 layout coming soon. Tap to enlarge ↗</span>
            </a>
            <div className="mt-5 hidden flex-wrap gap-3 md:mt-6 lg:flex">
              <Link href={cta.bookStand.href} className="btn-primary uppercase">{cta.bookStand.label}</Link>
              <Link href="/exhibit-with-us" className="btn-outline uppercase">Exhibit with us</Link>
            </div>
          </div>
          <ol className="divide-y divide-line border-y border-line">
            {whyExhibit.map((w, i) => (
              <li key={w.title} className="grid grid-cols-[2.25rem_1fr] gap-3 py-4 md:grid-cols-[3rem_1fr] md:gap-4 md:py-6">
                <span className="text-lg font-semibold text-brand md:text-2xl">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-base font-semibold md:text-lg">{w.title}</h3>
                  <p className="mt-1 text-sm text-ink/65 md:text-base">{w.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 11. Restech 2024 highlights + organiser */}
      <section className="bg-mist section-y">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHead eyebrow="Past edition" title="Highlights from past editions" intro={`Organised by ${event.organiser.replace(" Co., Ltd.", "")} — building Thailand's F&B ecosystem through media, community, education and events.`} />
            <Link href="/media-gallery" className="btn-outline hidden shrink-0 uppercase md:mb-10 md:inline-flex">View snapshots</Link>
          </div>
          <div className="grid auto-rows-[6.5rem] grid-cols-2 gap-2 md:auto-rows-[12rem] md:grid-cols-4 md:gap-3">
            {[
              { src: photos.stageCrowd, cls: "col-span-2 row-span-2" },
              { src: photos.seminar, cls: "col-span-2" },
              { src: photos.exhibitorDemo, cls: "" },
              { src: photos.photoWall, cls: "" },
            ].map(({ src, cls }) => (
              <img key={src} src={src} alt="" loading="lazy" className={`photo h-full w-full rounded-xl ${cls}`} />
            ))}
          </div>
        </div>
      </section>

      {/* 12. Supporters & sponsors */}
      <section className="section-y">
        <div className="container-x">
          <SupportedBy />
          <SectionHead center eyebrow="Partners" title="Our partners & sponsors" />
          <SponsorTiers />
        </div>
      </section>

      {/* 13. FAQ */}
      <section className="border-t border-line section-y">
        <div className="container-x">
          <SectionHead center eyebrow="Good to know" title="Frequently asked questions" />
          <Faq />
          <div className="mt-6 text-center md:mt-8"><Link href="/faqs" className="btn-outline uppercase">All FAQs</Link></div>
        </div>
      </section>

      {/* 14. Final call to action — giant date lockup */}
      <section className="relative overflow-hidden bg-ink text-white">
        <img src={photos.hallOverview} alt="" className="photo absolute inset-0 h-full w-full opacity-30" loading="lazy" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_70%_at_50%_120%,rgb(233_90_24/0.5),transparent_70%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/70 to-ink/40" />
        <div className="container-x relative flex flex-col items-center py-16 text-center md:py-28">
          <p className="eyebrow !text-saffron">Be part of {event.edition}</p>
          <p className="font-display mt-4 text-[3.5rem] font-semibold leading-none tabular-nums sm:text-7xl md:text-[9rem]"><span className="text-glow-gradient">26–28.08</span></p>
          <p className="font-display mt-2 text-2xl font-semibold tracking-[0.3em] md:text-4xl">2027</p>
          <p className="mt-6 max-w-xl text-white/75">{event.venue} · {event.theme}</p>
          <div className="mt-8 w-full md:mt-12 md:w-auto"><TripleCta /></div>
        </div>
      </section>
    </>
  );
}
