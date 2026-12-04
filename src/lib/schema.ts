import type { Lang } from "./locale";
import { localePath } from "./locale";
import { event, faqs, social } from "./site";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.restechexpo.com").replace(/\/$/, "");
export const abs = (path: string) => (path.startsWith("http") ? path : `${siteUrl}${path}`);
const inLanguage = (lang: Lang) => (lang === "th" ? "th-TH" : "en");

export const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteUrl}/#organizer`,
  name: event.organiser,
  alternateName: event.organiserTh,
  url: "https://penguinx.co",
  email: event.email,
  sameAs: social.filter((s) => s.href.startsWith("http")).map((s) => s.href).concat(["https://penguinx.co", "https://www.facebook.com/penguinx"]),
};

export const websiteLd = (lang: Lang) => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  name: "Restech",
  alternateName: [event.fullName.th, event.fullName.en],
  url: abs(localePath(lang, "/")),
  inLanguage: ["th-TH", "en"],
  publisher: { "@id": `${siteUrl}/#organizer` },
});

/** The recurring show. Each year's edition points to it with superEvent, so search engines and AI
 *  assistants see Restech as an annual series rather than a one-off event. */
export const eventSeriesLd = (lang: Lang) => ({
  "@context": "https://schema.org",
  "@type": "EventSeries",
  "@id": `${siteUrl}/#series`,
  name: "Restech",
  alternateName: lang === "th" ? "Restech งานแสดงสินค้าเทคโนโลยีร้านอาหาร" : "Restech – Restaurant Technology Expo",
  description: event.tagline[lang],
  url: abs(localePath(lang, "/")),
  organizer: { "@id": `${siteUrl}/#organizer` },
});

/** Same @id in both languages: one event, described in the page's language. */
export const eventLd = (lang: Lang) => ({
  "@context": "https://schema.org",
  "@type": "ExhibitionEvent",
  "@id": `${siteUrl}/#event`,
  name: event.fullName[lang],
  alternateName: [event.edition, lang === "th" ? event.fullName.en : event.fullName.th],
  description: event.tagline[lang],
  inLanguage: inLanguage(lang),
  startDate: event.startDate,
  endDate: event.endDate,
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  url: abs(localePath(lang, "/")),
  image: [abs("/images/kv-about.webp")],
  location: {
    "@type": "Place",
    name: event.venueEn,
    alternateName: event.venue.th,
    address: {
      "@type": "PostalAddress",
      streetAddress: event.venueAddress.street,
      addressLocality: event.venueAddress.locality,
      addressRegion: event.venueAddress.region,
      postalCode: event.venueAddress.postalCode,
      addressCountry: event.venueAddress.country,
    },
  },
  organizer: { "@id": `${siteUrl}/#organizer` },
  superEvent: { "@id": `${siteUrl}/#series` },
  offers: {
    "@type": "Offer",
    name: lang === "th" ? "ลงทะเบียนเข้าชมสำหรับผู้ประกอบการ" : "Trade visitor registration",
    price: 0,
    priceCurrency: "THB",
    availability: "https://schema.org/InStock",
    url: abs(localePath(lang, "/visitor-registration")),
  },
});

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
});

export const faqPageLd = (items: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const faqLd = (lang: Lang) => faqPageLd(faqs.map((f) => ({ q: f.q[lang], a: f.a[lang] })));
