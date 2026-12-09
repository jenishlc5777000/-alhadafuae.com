import type { Metadata } from "next";
import { Arrow } from "../components/Brand";
import { CtaBand } from "../components/Cards";
import PageHero from "../components/PageHero";

export const metadata: Metadata = {
  title: "About",
  description: "Al Hadaf has restored, strengthened and protected concrete across Dubai since 2015. One team takes every job from survey to handover.",
  alternates: { canonical: "/about" },
};

const method = [
  { n: "01", title: "Investigate", text: "Coring, GPR scanning and assessment show the real cause first." },
  { n: "02", title: "Repair", text: "The right system, applied by our own crew and checked at each stage." },
  { n: "03", title: "Protect", text: "Waterproofing and epoxy for a durable, resilient finish." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        index="01"
        kicker="ABOUT"
        title={<>Engineers first.<br /><em>Always on site.</em></>}
        intro="Al Hadaf has restored, strengthened and protected concrete across Dubai since 2015. One team takes every job from survey to handover."
        image="/projects/about-team.webp"
        crumbs={[{ href: "/", label: "Home" }, { label: "About" }]}
        meta={<>TEAM ON SITE<br />DUBAI, UAE</>}
      />

      <section className="stats-band" data-reveal>
        <div><strong><span data-count="200">200</span>+</strong><span>PROJECTS DELIVERED</span></div>
        <div><strong><span data-count="10">10</span>+</strong><span>YEARS ON SITE</span></div>
        <div><strong>24/7</strong><span>SUPPORT</span></div>
        <div><strong>2015</strong><span>ESTABLISHED</span></div>
      </section>

      <section className="capabilities">
        <div className="cap-top" data-reveal>
          <div>
            <p className="kicker light">HOW WE THINK / 02</p>
            <h2 className="display">Investigate. Repair. <em>Protect.</em></h2>
          </div>
          <p>Every job runs through the same three steps. The order never changes, so the result is predictable.</p>
        </div>
        <div className="service-grid" data-spotlight>
          {method.map((v) => (
            <article className="service-card" key={v.n} data-reveal>
              <div className="service-card-top"><span>{v.n}</span><Arrow /></div>
              <div><h3>{v.title}</h3><p>{v.text}</p></div>
              <div className="card-line" />
            </article>
          ))}
        </div>
      </section>

      <section className="clients-band" data-reveal>
        <p className="kicker"><i />CREDENTIALS &amp; CLIENTS / 03</p>
        <div className="clients-grid">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="client-logo"><img src={`/clients/client-${i}.webp`} alt="Al Hadaf client" loading="lazy" /></div>
          ))}
        </div>
      </section>

      <CtaBand title={<>Have a concrete problem?<br /><em>Send photos on WhatsApp.</em></>} text="Same-day reply from our engineers. We will tell you honestly whether it needs attention and what kind." />
    </>
  );
}
