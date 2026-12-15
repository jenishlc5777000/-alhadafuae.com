import Link from "next/link";
import { Arrow } from "./components/Brand";
import { PostCard, ProjectCard, Ticker } from "./components/Cards";
import HeroVideo from "./components/HeroVideo";
import HowWeWork from "./components/HowWeWork";
// import LocationSection from "./components/LocationSection"; // re-enable once the new office is confirmed
import { Words } from "./components/Words";
import { posts, projects, services } from "./lib/content";

const aboutMethod = [
  { n: "01", title: "Investigate", text: "Coring, GPR scanning and assessment show the real cause first." },
  { n: "02", title: "Repair", text: "The right system, applied by our own crew and checked at each stage." },
  { n: "03", title: "Protect", text: "Waterproofing and epoxy for a durable, resilient finish." },
];

export default function Home() {
  return (
    <>
      <section className="hero" data-hero data-pointer>
        <HeroVideo />
        <div className="hero-overlay" aria-hidden="true" />
        <div className="technical-grid" aria-hidden="true" />
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-index" aria-hidden="true">01 <i /> 06</div>
        <div className="hero-content">
          <p className="kicker light"><i />Specialist engineering services</p>
          <h1 className="hero-title hero-title--statement">
            <span className="line"><span>CONCRETE</span></span>
            <span className="line"><span className="is-accent">PROBLEMS<i className="dot" aria-hidden="true">.</i></span></span>
            <span className="line"><span>ENGINEERING</span></span>
            <span className="line"><span className="is-accent">SOLUTIONS<i className="dot" aria-hidden="true">.</i></span></span>
          </h1>
          <div className="hero-rule" aria-hidden="true" />
          <p className="hero-promise">Investigate<i className="dot" aria-hidden="true">.</i> Repair<i className="dot" aria-hidden="true">.</i> Protect<i className="dot" aria-hidden="true">.</i></p>
          <p className="hero-summary">Specialist concrete restoration, structural strengthening, waterproofing, coring and GPR scanning services across <span className="is-accent">Dubai<i className="dot" aria-hidden="true">.</i></span></p>
          <div className="hero-buttons">
            <a className="button primary" href="/contact" data-magnetic><span>Book a site inspection</span> <Arrow /></a>
            <a className="play-link" href="#process"><b>↓</b><span>See how we work</span></a>
          </div>
        </div>
        <aside className="hero-signal">
          <span className="pulse" />
          <p>ON SITE<br />ACROSS DUBAI</p>
          <strong>10<small>+ years</small></strong>
          <i>RESTORATION / MAINTENANCE / PRECISION WORK</i>
        </aside>
        <div className="hero-bottom"><span>AL HADAF <i /> EST. 2015</span><a href="#method" className="scroll-cue">SCROLL TO EXPLORE <span className="scroll-line" aria-hidden="true" /></a></div>
      </section>

      <Ticker items={["CORING & GPR SCANNING", "ASSESSMENT", "CONCRETE REPAIR", "WATERPROOFING", "CONCRETE STRENGTHENING", "EPOXY SYSTEMS"]} />

      <section className="home-about" id="about">
        <div className="home-about-head" data-reveal>
          <div>
            <p className="kicker"><i />ABOUT / 01</p>
            <h2 className="display">Engineers first.<br /><em>Always on site.</em></h2>
          </div>
          <div className="home-about-side">
            <p>Al Hadaf has restored, strengthened and protected concrete across Dubai since 2015. One team takes every job from survey to handover.</p>
            <Link className="under-link" href="/about">More about Al Hadaf <Arrow /></Link>
          </div>
        </div>

        <div className="stat-row home-about-stats" data-reveal>
          <div><strong><span data-count="200">200</span>+</strong><span>PROJECTS DELIVERED</span><i /></div>
          <div><strong><span data-count="10">10</span>+</strong><span>YEARS ON SITE</span><i /></div>
          <div><strong>24/7</strong><span>SUPPORT</span><i /></div>
          <div><strong>2015</strong><span>ESTABLISHED</span><i /></div>
        </div>

        <div className="home-about-method">
          <p className="kicker"><i />HOW WE THINK / 02</p>
          <h3 className="display">Investigate. Repair. <em>Protect.</em></h3>
          <div className="service-grid" data-spotlight>
            {aboutMethod.map((v) => (
              <article className="service-card" key={v.n} data-reveal>
                <div className="service-card-top"><span>{v.n}</span><Arrow /></div>
                <div><h3>{v.title}</h3><p>{v.text}</p></div>
                <div className="card-line" />
              </article>
            ))}
          </div>
        </div>

        <div className="home-about-clients" data-reveal>
          <p className="kicker"><i />CREDENTIALS &amp; CLIENTS / 03</p>
          <div className="clients-grid home-clients-grid">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="client-logo"><img src={`/clients/client-${i}.webp`} alt="Al Hadaf client" loading="lazy" /></div>
            ))}
          </div>
        </div>

        <div className="home-about-cta" data-reveal>
          <div>
            <p className="kicker"><i />NEXT STEP</p>
            <h3 className="display">Have a concrete problem?<br /><em>Send photos on WhatsApp.</em></h3>
          </div>
          <div>
            <p>Same-day reply from our engineers. We will tell you honestly whether it needs attention and what kind.</p>
            <a className="button primary" href="/contact" data-magnetic><span>Start a project</span> <Arrow /></a>
          </div>
        </div>
      </section>

      <section className="capabilities" id="capabilities">
        <div className="cap-top" data-reveal>
          <div>
            <p className="kicker light">CAPABILITIES / 02</p>
            <h2 className="display"><Words text="Engineering that" /><br /><em><Words text="makes concrete last." start={2} /></em></h2>
          </div>
          <p>Al Hadaf delivers focused restoration and protection works for residential, commercial and industrial projects in Dubai. We combine practical site insight with durable repair systems.</p>
        </div>
        <div className="service-grid six" data-spotlight>
          {services.map((s) => (
            <Link key={s.n} href={`/capabilities/${s.slug}`} className="service-card" data-reveal style={{ "--card-image": `url(${s.image})` } as React.CSSProperties}>
              <div className="service-card-top"><span>{s.n}</span><Arrow /></div>
              <div><h3>{s.title}</h3><p>{s.text}</p></div>
              <div className="card-line" />
            </Link>
          ))}
        </div>
      </section>

      <HowWeWork />

      <div className="scroll-marquee" data-scroll-x aria-hidden="true">
        <div className="sm-row"><span>REPAIR ✦ STRENGTHEN ✦ SCAN ✦ PROTECT ✦ REPAIR ✦ STRENGTHEN ✦ SCAN ✦ PROTECT ✦</span></div>
        <div className="sm-row outline"><span>DUBAI ✦ SINCE 2015 ✦ 50+ PROJECTS ✦ DUBAI ✦ SINCE 2015 ✦ 50+ PROJECTS ✦</span></div>
      </div>

      <section className="work" id="projects">
        <div className="section-heading" data-reveal>
          <div>
            <p className="kicker">SELECTED WORK / 04</p>
            <h2 className="display"><Words text="Proof on" /><br /><em><Words text="site." start={2} /></em></h2>
          </div>
          <Link className="circle-link" href="/projects" aria-label="View all projects" data-magnetic>↗</Link>
        </div>
        <div className="project-grid three" data-reveal>
          {projects.slice(0, 3).map((p, i) => <ProjectCard key={p.slug} project={p} index={i} />)}
        </div>
      </section>

      <section className="project-band">
        <div className="project-image" data-parallax="0.12">
          <div className="image-label"><span>FEATURED DISCIPLINE</span><strong>STRUCTURAL<br />RESTORATION</strong></div>
          <div className="target"><i /><i /></div>
        </div>
        <div className="project-copy" data-reveal>
          <p className="kicker">DETAIL IS A DIFFERENCE</p>
          <h2 className="display">When the work is <em>right,</em> it becomes part of the building.</h2>
          <p>Our engineers and technicians pair practical knowledge with precise execution, whether we are investigating a slab, strengthening a structure, or keeping a property in good condition.</p>
          <a className="button dark" href="/contact" data-magnetic><span>Discuss your project</span> <Arrow /></a>
        </div>
      </section>

      <section className="journal" id="journal">
        <div className="section-heading" data-reveal>
          <div>
            <p className="kicker">FIELD JOURNAL / 05</p>
            <h2 className="display"><Words text="Notes from" /><br /><em><Words text="the job." start={2} /></em></h2>
          </div>
          <Link className="circle-link" href="/blog" aria-label="Read the blog" data-magnetic>↗</Link>
        </div>
        <div className="journal-list" data-reveal>
          {posts.slice(0, 3).map((p, i) => <PostCard key={p.slug} post={p} index={i} />)}
        </div>
      </section>

      {/* <LocationSection index="06" /> — hidden until the new office location is confirmed */}
    </>
  );
}
