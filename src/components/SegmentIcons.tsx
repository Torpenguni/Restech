import Link from "next/link";
import { categories, zones } from "@/lib/categories";
import { getLang, lp } from "@/lib/i18n";

// Line icons per category (paths from Lucide, ISC licence)
const paths: Record<string, React.ReactNode> = {
  pos: <><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" /></>,
  "marketing-technology": <><path d="m3 11 18-5v12L3 14v-3z" /><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" /></>,
  "fintech-banking": <><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20" /></>,
  equipment: <><path d="M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589 5 5 0 0 0-9.186 0 4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1Z" /><path d="M6 17h12" /></>,
  "food-supplier": <><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" /><path d="M15 18H9" /><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" /><circle cx="17" cy="18" r="2" /><circle cx="7" cy="18" r="2" /></>,
  franchise: <><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" /><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" /><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4" /><path d="M2 7h20" /><path d="M22 7v3a2 2 0 0 1-2 2 2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7" /></>,
  robot: <><path d="M12 8V4H8" /><rect width="16" height="12" x="4" y="8" rx="2" /><path d="M2 14h2M20 14h2M15 13v2M9 13v2" /></>,
  packaging: <><path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" /><path d="M12 22V12" /><path d="m3.3 7 8.7 5 8.7-5" /></>,
  "cafe-solution": <><path d="M17 8h1a4 4 0 1 1 0 8h-1" /><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" /><path d="M6 2v2M10 2v2M14 2v2" /></>,
  oem: <><path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" /></>,
  "waste-solution": <><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" /><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" /></>,
  service: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
};


/** THAIFEX-style category icons: coloured tile + short label; blue = technology, orange = operations. Each links to its hub. */
export default function SegmentIcons() {
  const lang = getLang();
  return (
    <div className="space-y-5 md:space-y-6">
      {zones.map((z, gi) => (
        <div key={z.key}>
          <p className={`mb-3 text-[11px] font-bold uppercase tracking-[0.2em] ${gi === 0 ? "text-electric" : "text-brand"}`}>{z.title[lang]}</p>
          <ul className="grid grid-cols-4 gap-x-2 gap-y-4 sm:gap-x-4">
            {categories.filter((c) => c.zone === z.key).map((c) => (
              <li key={c.slug}>
                <Link href={lp(`/exhibitors/category/${c.slug}`)} className="group flex flex-col items-center text-center">
                  <span className={`flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-md transition group-hover:-translate-y-1 md:h-20 md:w-20 ${gi === 0 ? "bg-electric" : "bg-brand"}`}>
                    <svg viewBox="0 0 24 24" className="h-7 w-7 md:h-9 md:w-9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      {paths[c.slug]}
                    </svg>
                  </span>
                  <span className="mt-2 text-[11px] font-semibold leading-tight text-ink/80 group-hover:text-brand md:text-sm">{c.short[lang]}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
