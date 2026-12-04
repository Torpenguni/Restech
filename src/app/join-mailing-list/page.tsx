import { pageMeta } from "@/lib/seo";
import BrochureForm from "@/components/forms/BrochureForm";
import { PageHero } from "@/components/Sections";

export const metadata = pageMeta({ path: "/join-mailing-list", title: "Mailing List & Brochure", description: "Join the Restech mailing list for show news and download the Restech 2027 brochure." });

export default function JoinMailingList() {
  return (
    <>
      <PageHero eyebrow="Media Centre" title="Join Our Mailing List & Download the Brochure" intro="Get the Restech brochure — visitor profile, floor plan and packages — and stay updated on the show." />
      <section className="py-16">
        <div className="container-x max-w-xl"><BrochureForm /></div>
      </section>
    </>
  );
}
