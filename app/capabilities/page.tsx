import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "../components/Brand";
import { CtaBand } from "../components/Cards";
import PageHero from "../components/PageHero";
import { services } from "../lib/content";

export const metadata: Metadata = {
  title: "Capabilities",
  description: "Specialist engineering services in Dubai: concrete assessment, repair, strengthening, waterproofing, coring and GPR scanning, and epoxy systems.",
  alternates: { canonical: "/capabilities" },
};

export default function CapabilitiesPage() {
  return (
    <>
      <PageHero
        index="02"
        kicker="OUR EXPERTISE"
        title={<>Specialist Engineering<br /><em>Services.</em></>}
        intro="Concrete Repair, Structural Strengthening, Waterproofing, Core Drilling & GPR Scanning Solutions."
        image="/projects/about-team.webp"
        crumbs={[{ href: "/", label: "Home" }, { label: "Capabilities" }]}
        meta={<>06 SERVICES<br />ACROSS DUBAI</>}
      />

      <section className="capabilities caps-index">
        <div className="service-grid six caps-index-grid" data-reveal>
          {services.map((s) => (
            <Link key={s.slug} href={`/capabilities/${s.slug}`} className="service-card caps-card" style={{ "--card-image": `url(${s.image})` } as React.CSSProperties}>
              <div className="caps-card-photo" aria-hidden="true" />
              <div className="service-card-top"><span>{s.n}</span><Arrow /></div>
              <div><h3>{s.title}</h3><p>{s.text}</p></div>
              <div className="card-line" />
            </Link>
          ))}
        </div>
      </section>

      <CtaBand title={<>Not sure which service<br /><em>your building needs?</em></>} text="Send photos on WhatsApp and we will tell you honestly. Same-day reply." />
    </>
  );
}
