import type { Metadata } from "next";
import { notFound } from "next/navigation";
// Prompt is self-hosted (no request to Google Fonts): Thai + Latin subsets, 5 weights.
import "@fontsource/prompt/thai-300.css";
import "@fontsource/prompt/thai-400.css";
import "@fontsource/prompt/thai-500.css";
import "@fontsource/prompt/thai-600.css";
import "@fontsource/prompt/thai-700.css";
import "@fontsource/prompt/latin-300.css";
import "@fontsource/prompt/latin-400.css";
import "@fontsource/prompt/latin-500.css";
import "@fontsource/prompt/latin-600.css";
import "@fontsource/prompt/latin-700.css";
import "../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RegisterPopup from "@/components/RegisterPopup";
import FloatingCta from "@/components/FloatingCta";
import JsonLd from "@/components/JsonLd";
import { htmlLang, initLang, isLang, langs, ogLocale } from "@/lib/i18n";
import { eventLd, eventSeriesLd, organizationLd, websiteLd } from "@/lib/schema";
import { cta, event, resolveLink, resolveNav } from "@/lib/site";

export const viewport = { themeColor: "#0b0f24" };
export const dynamicParams = false;
export const generateStaticParams = () => langs.map((lang) => ({ lang }));

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await initLang(params);
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
    title: { default: `${event.edition} — ${event.tagline[lang]}`, template: `%s | ${event.edition}` },
    description: `${event.tagline[lang]}. ${event.dateLabel[lang]}, ${event.venue[lang]}.`,
    icons: { icon: "/images/logo-2027.webp" },
    openGraph: { siteName: "Restech", images: ["/images/kv-about.webp"], locale: ogLocale[lang], alternateLocale: [ogLocale[lang === "th" ? "en" : "th"]] },
  };
}

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const raw = (await params).lang;
  if (!isLang(raw)) notFound();
  const lang = await initLang(params);
  return (
    <html lang={htmlLang[lang]}>
      <body>
        <JsonLd data={[organizationLd, websiteLd(lang), eventSeriesLd(lang), eventLd(lang)]} />
        <Header
          lang={lang}
          nav={resolveNav(lang)}
          register={resolveLink(cta.register, lang)}
          exhibit={resolveLink(cta.exhibit, lang)}
          dateLabel={event.dateLabel[lang]}
          city={event.city[lang]}
        />
        <main>{children}</main>
        <Footer />
        <RegisterPopup lang={lang} dateLabel={event.dateLabel[lang]} venue={event.venue[lang]} register={resolveLink(cta.register, lang)} />
        <FloatingCta />
      </body>
    </html>
  );
}
