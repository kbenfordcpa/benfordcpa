import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LinkedText, type InlineLink } from "@/components/LinkedText";
import { getPostsForService } from "@/lib/blog";
import { getServiceBySlug, services, siteConfig } from "@/lib/site";
import { CallBand, base } from "../../_components/chrome";
import { toSample } from "../../_components/links";

type PageProps = { params: Promise<{ slug: string }> };

type Bullet = { label?: string; text: string };
type Para = { text: string; links?: readonly InlineLink[] };
type Extra = {
  heading: string;
  intro?: string;
  paragraphs?: readonly Para[];
  bullets?: readonly Bullet[];
  closing?: string;
};
type Faq = { question: string; answer: string; links?: readonly InlineLink[] };
type LinkItem = { href: string; label: string };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  return { title: service ? service.title : "Service not found" };
}

function pick<T>(obj: object, key: string): T | undefined {
  return key in obj ? ((obj as Record<string, unknown>)[key] as T) : undefined;
}

function sampleLinks(links?: readonly InlineLink[]) {
  return links?.map((l) => ({ ...l, href: toSample(l.href) }));
}

export default async function SampleService({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const headline = pick<string>(service, "headline") ?? service.title;
  const extras = pick<readonly Extra[]>(service, "extraSections") ?? [];
  const faqs = pick<readonly Faq[]>(service, "faqs") ?? [];
  const faqHeading = pick<string>(service, "faqHeading") ?? "Common questions";
  const guides = pick<readonly LinkItem[]>(service, "guideLinks") ?? [];
  const related = pick<readonly LinkItem[]>(service, "relatedServiceLinks") ?? [];
  const reading: LinkItem[] = [
    ...(pick<readonly LinkItem[]>(service, "relatedReading") ??
      getPostsForService(service.slug).map((p) => ({
        href: `/blog/${p.slug}`,
        label: p.title,
      }))),
    ...(pick<readonly LinkItem[]>(service, "supplementalRelatedReading") ?? []),
  ];
  const detail = pick<string>(service, "detailParagraph");

  const sideLists = [
    { heading: "Related services", links: related },
    { heading: "Guides", links: guides },
    { heading: "Related reading", links: reading },
  ].filter((g) => g.links.length > 0);

  return (
    <>
      <section className="sx-pagehead">
        <div className="sx-wrap">
          <p className="sx-crumbs">
            <Link href={base}>Home</Link> /{" "}
            <Link href={`${base}/services`}>Services</Link> / {service.title}
          </p>
          <h1>{headline}</h1>
          <p className="sx-hero-tag">{service.subtitle}</p>
          <p className="sx-lede">{service.summary}</p>
        </div>
      </section>

      <section className="sx-band" style={{ paddingBottom: 0 }}>
        <div className="sx-wrap">
          <div className="sx-overview">
            <div>
              <h2>What it is</h2>
              <p>{service.whatItIs}</p>
            </div>
            <div>
              <h2>Who it’s for</h2>
              <p>{service.whoItsFor}</p>
            </div>
            <div>
              <h2>Outcome</h2>
              <p>{service.outcome}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sx-band">
        <div className="sx-wrap sx-split" style={{ gridTemplateColumns: "minmax(0,2fr) minmax(0,1fr)" }}>
          <article className="sx-prose">
            {detail ? <p className="sx-lede" style={{ marginTop: 0, color: "var(--ink)" }}>{detail}</p> : null}

            <h2 id="how-it-works">How it works</h2>
            <ol className="sx-howto">
              {service.howItWorks.map((step) => (
                <li key={step}>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            {extras.map((sec) => (
              <section key={sec.heading}>
                <h2>{sec.heading}</h2>
                {sec.paragraphs?.map((p) => (
                  <p key={p.text}>
                    <LinkedText text={p.text} links={sampleLinks(p.links)} />
                  </p>
                ))}
                {sec.intro ? <p>{sec.intro}</p> : null}
                {sec.bullets && sec.bullets.length > 0 ? (
                  <ul className="sx-ticks">
                    {sec.bullets.map((b) => (
                      <li key={b.text}>
                        {b.label ? (
                          <>
                            <strong>{b.label}:</strong> {b.text}
                          </>
                        ) : (
                          b.text
                        )}
                      </li>
                    ))}
                  </ul>
                ) : null}
                {sec.closing ? <p>{sec.closing}</p> : null}
              </section>
            ))}

            <h2>Areas served</h2>
            <p>{siteConfig.serviceArea.areasServedLine}</p>

            {faqs.length > 0 ? (
              <>
                <h2>{faqHeading}</h2>
                <div className="sx-faq">
                  {faqs.map((f) => (
                    <details key={f.question}>
                      <summary>{f.question}</summary>
                      <div>
                        <LinkedText text={f.answer} links={sampleLinks(f.links)} />
                      </div>
                    </details>
                  ))}
                </div>
              </>
            ) : null}
          </article>

          <aside style={{ position: "sticky", top: 100, display: "grid", gap: 20 }}>
            <div className="sx-aside">
              <h2>Talk it through</h2>
              <p style={{ marginTop: 10 }}>
                A free 30 minute call with {siteConfig.founder.name}.
              </p>
              <p style={{ marginTop: 18 }}>
                <Link href={`${base}/contact`} className="sx-btn">
                  Book a free call
                </Link>
              </p>
              <p style={{ marginTop: 12, fontSize: 15 }}>
                or call{" "}
                <a href={`tel:${siteConfig.telephone}`} className="sx-link">
                  {siteConfig.phoneDisplay}
                </a>
              </p>
            </div>
            {sideLists.map((g) => (
              <div key={g.heading} className="sx-aside" style={{ background: "#fff", border: "1px solid var(--rule)" }}>
                <h2>{g.heading}</h2>
                <ul>
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <Link href={toSample(l.href)} className="sx-link">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </aside>
        </div>
      </section>

      <CallBand
        title={`Interested in ${service.title}?`}
        body={`Book a free call with ${siteConfig.name}. Serving individuals and business owners in Florence, AL.`}
      />
    </>
  );
}
