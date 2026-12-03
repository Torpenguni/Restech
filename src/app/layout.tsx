import type { Metadata } from "next";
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
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RegisterPopup from "@/components/RegisterPopup";
import FloatingCta from "@/components/FloatingCta";
import JsonLd from "@/components/JsonLd";
import { eventLd, organizationLd, websiteLd } from "@/lib/schema";
import { event } from "@/lib/site";

export const viewport = { themeColor: "#0b0f24" };

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: `${event.edition} — ${event.tagline}`, template: `%s | ${event.edition}` },
  description: `${event.tagline}. ${event.dateLabel}, ${event.venue}.`,
  alternates: { canonical: "/" },
  icons: { icon: "/images/logo-2027.webp" },
  openGraph: { images: ["/images/kv-about.webp"], locale: "en_US", alternateLocale: ["th_TH"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={[organizationLd, websiteLd, eventLd]} />
        <Header />
        <main>{children}</main>
        <Footer />
        <RegisterPopup />
        <FloatingCta />
      </body>
    </html>
  );
}
