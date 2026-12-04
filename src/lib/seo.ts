import type { Metadata } from "next";
import { getLang } from "./i18n";
import { localePath, ogLocale, type Lang } from "./locale";

/**
 * Per-page metadata for the current request language.
 * - canonical always points at the page itself (a canonical inherited from the layout would drop pages from Google)
 * - hreflang pairs the Thai (root) and English (/en) versions; x-default = Thai
 * `path` is the language-neutral path, e.g. "/why-visit".
 */
export function pageMeta(o: {
  path: string;
  title: string | { absolute: string };
  description: string;
  noindex?: boolean;
  /** Languages this page exists in (default: both). */
  langs?: Lang[];
  images?: string[];
  type?: "website" | "article";
}): Metadata {
  const lang = getLang();
  const langs = o.langs ?? ["th", "en"];
  const languages = langs.length > 1 ? { ...Object.fromEntries(langs.map((l) => [l, localePath(l, o.path)])), "x-default": localePath("th", o.path) } : undefined;
  const url = localePath(lang, o.path);
  return {
    title: o.title,
    description: o.description,
    alternates: { canonical: url, ...(languages && { languages }) },
    openGraph: { url, description: o.description, locale: ogLocale[lang], type: o.type ?? "website", ...(o.images && { images: o.images }) },
    ...(o.noindex && { robots: { index: false, follow: true } }),
  };
}
