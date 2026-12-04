import { event, faqs, social } from "./site";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.restechexpo.com").replace(/\/$/, "");
export const abs = (path: string) => (path.startsWith("http") ? path : `${siteUrl}${path}`);

export const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteUrl}/#organizer`,
  name: event.organiser,
  url: "https://penguinx.co",
  email: event.email,
  sameAs: social.filter((s) => s.href.startsWith("http")).map((s) => s.href).concat(["https://penguinx.co", "https://www.facebook.com/penguinx"]),
};

export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  name: event.fullName,
  url: siteUrl,
  publisher: { "@id": `${siteUrl}/#organizer` },
};

export const eventLd = {
  "@context": "https://schema.org",
  "@type": "ExhibitionEvent",
  "@id": `${siteUrl}/#event`,
  name: event.fullName,
  description: event.tagline,
  startDate: event.startDate,
  endDate: event.endDate,
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  image: [abs("/images/kv-about.webp")],
  location: {
    "@type": "Place",
    name: event.venue,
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
  offers: {
    "@type": "Offer",
    name: "Trade visitor registration",
    price: 0,
    priceCurrency: "THB",
    availability: "https://schema.org/InStock",
    url: abs("/visitor-registration"),
  },
};

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
});

export const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};
