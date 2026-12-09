import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow } from "../../components/Brand";
import { CtaBand } from "../../components/Cards";
import PageHero from "../../components/PageHero";
import { projects, services } from "../../lib/content";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return {};
  return { title: s.title, description: s.text, alternates: { canonical: `/capabilities/${s.slug}` } };
}

export default async function ServicePage({ params }: Params) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();

  const related = s.related.map((r) => projects.find((p) => p.slug === r)).filter((p): p is NonNullable<typeof p> => Boolean(p));
  const titleNode = s.accent
    ? <>{s.title.replace(s.accent, "").trim()} <em>{s.accent}.</em></>
    : <><em>{s.title}.</em></>;

  return (
    <>
      <PageHero
        index={s.n}
        kicker="CAPABILITIES"
        title={titleNode}
        intro={s.text}
        image={s.hero}
        crumbs={[{ href: "/", label: "Home" }, { href: "/capabilities", label: "Capabilities" }, { label: s.title }]}
        meta={<>SERVICE {s.n}<br />FROM OUR SITES</>}
      />

      <section className="service-detail" data-reveal>
        <div className="service-cta">
          <Link className="button primary" href="/contact"><span>Book a site inspection</span> <Arrow /></Link>
        </div>

        <div className="service-lists">
          <div>
            <p className="kicker"><i />{s.listA.label}</p>
            <ul className="row-list simple">
              {s.listA.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <div>
            <p className="kicker"><i />{s.listB.label}</p>
            <ol className="numbered-list">
              {s.listB.items.map((item, i) => <li key={item}><span>{String(i + 1).padStart(2, "0")}</span>{item}</li>)}
            </ol>
          </div>
        </div>

        <div className="service-pair">
          <figure>
            <img src={s.before.image} alt={s.before.label} loading="lazy" />
            <figcaption>{s.before.label}</figcaption>
          </figure>
          <figure>
            <img src={s.after.image} alt={s.after.label} loading="lazy" />
            <figcaption>{s.after.label}</figcaption>
          </figure>
        </div>

        {related.length > 0 && (
          <div className="service-related">
            <p className="kicker"><i />RELATED PROJECTS</p>
            <div className="related-grid">
              {related.map((p, i) => (
                <Link key={p.slug} href={`/projects/${p.slug}`} className={`related-card${i === 0 ? " is-highlight" : ""}`}>
                  <span>{p.title}</span> <Arrow />
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      <CtaBand title={<>Send photos on WhatsApp.<br /><em>Same-day reply.</em></>} text={`Describe the ${s.title.toLowerCase()} job you have in mind and we will tell you honestly what is involved.`} />
    </>
  );
}
