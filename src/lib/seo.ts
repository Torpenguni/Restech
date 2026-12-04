import type { Metadata } from "next";

/**
 * Per-page metadata with a self-referencing canonical.
 * Every page must set its own canonical: a canonical inherited from the root layout
 * would point every page at "/" and drop them from Google's index.
 */
export function pageMeta(o: { path: string; title: string | { absolute: string }; description: string; noindex?: boolean; languages?: Record<string, string> }): Metadata {
  return {
    title: o.title,
    description: o.description,
    alternates: { canonical: o.path, ...(o.languages && { languages: o.languages }) },
    openGraph: { url: o.path, description: o.description },
    ...(o.noindex && { robots: { index: false, follow: true } }),
  };
}

/** EN ↔ TH home pair. Extend as Thai versions of other pages are published. */
export const homeLanguages = { en: "/", th: "/th", "x-default": "/" };
