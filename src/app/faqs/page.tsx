import { pageMeta } from "@/lib/seo";
import { CtaBand, Faq, PageHero } from "@/components/Sections";
import JsonLd from "@/components/JsonLd";
import { faqLd } from "@/lib/schema";

export const metadata = pageMeta({ path: "/faqs", title: "FAQs", description: "Answers to common questions about Restech 2027: dates, venue, free registration, who exhibits, who visits and how to book a stand." });

export default function Faqs() {
  return (
    <>
      <JsonLd data={faqLd} />
      <PageHero eyebrow="The Event" title="Frequently Asked Questions" />
      <section className="py-16"><div className="container-x"><Faq /></div></section>
      <CtaBand title="Still have questions?" text="Contact our team — we're happy to help." />
    </>
  );
}
