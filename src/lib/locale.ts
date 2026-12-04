// Locale basics shared by server and client code (no React APIs here).
// Thai is the primary language and lives at the root ("/why-visit"); English lives under "/en" ("/en/why-visit").

export const langs = ["th", "en"] as const;
export type Lang = (typeof langs)[number];
export const defaultLang: Lang = "th";

/** A string in both languages. */
export type Tx = { th: string; en: string };

export const isLang = (v: string | undefined): v is Lang => !!v && (langs as readonly string[]).includes(v);

/** "/why-visit" → "/en/why-visit" for English; unchanged for Thai. External, mailto and anchor links pass through. */
export function localePath(lang: Lang, path: string): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  if (lang === defaultLang) return path;
  return path === "/" ? `/${lang}` : `/${lang}${path}`;
}

/** Strip the locale prefix: "/en/why-visit" → "/why-visit". */
export function basePath(pathname: string): string {
  const m = pathname.match(/^\/(en|th)(\/.*)?$/);
  return m ? m[2] || "/" : pathname || "/";
}

export const htmlLang: Record<Lang, string> = { th: "th", en: "en" };
export const ogLocale: Record<Lang, string> = { th: "th_TH", en: "en_US" };
