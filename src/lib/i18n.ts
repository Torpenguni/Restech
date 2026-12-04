import { cache } from "react";
import { defaultLang, isLang, localePath, type Lang, type Tx } from "./locale";

export * from "./locale";

// Request-scoped language for server components (same idea as next-intl's setRequestLocale).
// Every page, layout and generateMetadata under app/[lang] calls initLang(params) first, so components
// can call t() and lp() without threading `lang` through every prop.
const store = cache(() => ({ lang: defaultLang as Lang }));

export function setLang(v: string): Lang {
  store().lang = isLang(v) ? v : defaultLang;
  return store().lang;
}

export async function initLang(params: Promise<{ lang: string }>): Promise<Lang> {
  return setLang((await params).lang);
}

export const getLang = (): Lang => store().lang;

/** Pick the current language from a bilingual value. Plain strings pass through. */
export const t = (v: Tx | string): string => (typeof v === "string" ? v : v[getLang()]);

/** Locale-aware internal path for the current request. */
export const lp = (path: string): string => localePath(getLang(), path);

/** Inline bilingual helper: tt("ภาษาไทย", "English"). */
export const tt = (th: string, en: string): string => (getLang() === "th" ? th : en);
