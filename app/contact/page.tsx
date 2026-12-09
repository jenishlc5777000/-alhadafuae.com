import type { Metadata } from "next";
import ContactSection from "../components/ContactSection";
import PageHero from "../components/PageHero";

export const metadata: Metadata = {
  title: "Contact",
  description: "Talk to Al Hadaf about concrete restoration, strengthening, waterproofing, coring or epoxy flooring in Dubai. Same-day reply on WhatsApp.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        index="07"
        kicker="YOUR BUILDING, OUR NEXT CONVERSATION"
        title={<>Start with<br /><em>a clear view.</em></>}
        intro="Share the challenge. We will help you decide the next sensible move."
        image="/projects/about-team.webp"
        crumbs={[{ href: "/", label: "Home" }, { label: "Contact" }]}
        meta={<>SAME-DAY REPLY<br />DUBAI, UAE</>}
      />

      <ContactSection />

      <section className="promise-row" data-reveal>
        <div><strong>Same-day reply</strong><span>Send photos on WhatsApp and we respond within hours.</span></div>
        <div><strong>Site visit within 48 hours</strong><span>Our engineers come to you and assess the concrete first-hand.</span></div>
        <div><strong>Fixed-price quote</strong><span>Plain-language report with a clear scope and price. No jargon.</span></div>
      </section>
    </>
  );
}
