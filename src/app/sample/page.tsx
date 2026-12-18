import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import { faqs, scriptureQuote, services, siteConfig } from "@/lib/site";
import { CallBand, base, formatDate } from "./_components/chrome";

export const metadata: Metadata = {
  title: "Home",
};

const homeOrder = [
  "tax-preparation",
  "tax-planning",
  "bookkeeping",
  "accounting-system-setup",
  "virtual-cfo",
  "ai-implementation",
];

const homeServices = [
  ...homeOrder.flatMap((slug) => services.filter((s) => s.slug === slug)),
  ...services.filter((s) => !homeOrder.includes(s.slug)),
];

const facts = [
  { big: "CPA", small: "Licensed in Alabama since 2022" },
  { big: "CFE", small: "Certified Fraud Examiner" },
  { big: "MAcc", small: "Master of Accountancy" },
  { big: "The Shoals", small: "Florence, Muscle Shoals, Sheffield, Tuscumbia" },
];

const steps = [
  {
    title: "Reach out",
    body: "Share what you need, whether tax prep, tax planning, books, or systems, by phone, the contact form, or email.",
  },
  {
    title: "Clarify goals",
    body: "A free 30 minute call focused on your situation in Florence, AL.",
  },
  {
    title: "Move forward",
    body: "Practical next steps grounded in stewardship: clear advice you can act on.",
  },
];

export default function SampleHome() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <>
      <section className="sx-hero">
        <div className="sx-hero-text">
          <h1>Tax preparation and tax planning in Florence, AL</h1>
          <p className="sx-hero-tag">{siteConfig.tagline}</p>
          <p className="sx-hero-body">
            <Link href={`${base}/services/tax-preparation`}>Tax preparation</Link>{" "}
            for individuals and business owners comes first at Benford
            Consulting, LLC, with year-round{" "}
            <Link href={`${base}/services/tax-planning`}>tax planning</Link> close
            behind. {siteConfig.description} The practice is led by{" "}
            {siteConfig.founder.byline} and serves clients across Florence, AL and
            the Shoals.
          </p>
          <div className="sx-hero-actions">
            <Link href={`${base}/contact`} className="sx-btn sx-btn-light">
              Book a free call
            </Link>
            <Link href={`${base}/services`} className="sx-link">
              View services
            </Link>
          </div>
        </div>
        <figure className="sx-hero-photo">
          <Image
            src="/images/kolby-benford-family-florence-al.jpg"
            alt="Kolby Benford, CPA, CFE, MAcc, with his family in Florence, AL"
            width={800}
            height={1200}
            priority
            sizes="(min-width: 860px) 46vw, 100vw"
          />
          <figcaption>
            {siteConfig.founder.byline}
            <span>Florence, AL</span>
          </figcaption>
        </figure>
      </section>

      <section className="sx-facts" aria-label="Credentials and service area">
        <div className="sx-wrap">
          <ul>
            {facts.map((f) => (
              <li key={f.big}>
                <strong>{f.big}</strong>
                {f.small}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sx-band" aria-labelledby="services">
        <div className="sx-wrap">
          <div className="sx-sechead">
            <h2 id="services">Financial services rooted in stewardship</h2>
            <p>
              Six focused offerings, from everyday tax needs to strategic
              financial leadership, for clients in Florence, AL.
            </p>
          </div>
          <ul className="sx-svc">
            {homeServices.map((s, i) => (
              <li key={s.slug} className={i === 0 ? "sx-main-svc" : undefined}>
                <Link href={`${base}/services/${s.slug}`}>
                  <h3>
                    {s.title}
                    <span className="sx-sub">{s.subtitle}</span>
                  </h3>
                  <p>{s.summary}</p>
                  <span className="sx-go">Learn more</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="sx-extlink">
            Curious what AI looks like in practice?{" "}
            <a href="https://demos.benfordcpa.com" className="sx-link">
              View our dashboard portfolio
            </a>
          </p>
        </div>
      </section>

      <section className="sx-band sx-pale">
        <div className="sx-wrap">
          <blockquote className="sx-quote">
            <p>“{scriptureQuote.text}”</p>
            <footer>{scriptureQuote.citation}</footer>
          </blockquote>
        </div>
      </section>

      <section className="sx-band" aria-labelledby="who">
        <div className="sx-wrap sx-split">
          <div>
            <h2 id="who">A CPA who knows the Shoals</h2>
            <p className="sx-lede">
              {siteConfig.founder.byline}, licensed in Alabama, founded{" "}
              {siteConfig.name} on a stewardship conviction: manage what you’ve
              been given with wisdom and integrity.
            </p>
          </div>
          <div>
            <p>
              <strong>What we do.</strong> Tax preparation for personal and
              business returns, tax planning year-round (including real estate),
              bookkeeping, accounting setup, virtual CFO, and practical AI for
              finance workflows.
            </p>
            <p>
              <strong>Who we serve.</strong> Individuals and business owners in
              Florence, AL. {siteConfig.serviceArea.areasServedLine}
            </p>
            <p>
              <Link href={`${base}/about`} className="sx-link">
                Meet Kolby
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="sx-band sx-dark" aria-labelledby="how">
        <div className="sx-wrap">
          <div className="sx-sechead">
            <h2 id="how">How it works</h2>
            <p className="sx-lede" style={{ marginTop: 0 }}>
              A simple path from first conversation to clear next steps.
            </p>
          </div>
          <ol className="sx-steps">
            {steps.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sx-band" aria-labelledby="blog">
        <div className="sx-wrap sx-split">
          <div>
            <div className="sx-sechead" style={{ display: "block", marginBottom: 28 }}>
              <h2 id="blog">From the blog</h2>
            </div>
            <ul className="sx-posts" style={{ borderTopWidth: 2 }}>
              {posts.map((p) => (
                <li key={p.slug} style={{ gridTemplateColumns: "minmax(0,1fr)" }}>
                  <time dateTime={p.date}>{formatDate(p.date)}</time>
                  <div>
                    <h3>
                      <Link href={`${base}/blog/${p.slug}`}>{p.title}</Link>
                    </h3>
                  </div>
                </li>
              ))}
            </ul>
            <p style={{ marginTop: 24 }}>
              <Link href={`${base}/blog`} className="sx-link">
                All articles
              </Link>
            </p>
          </div>
          <div>
            <div className="sx-sechead" style={{ display: "block", marginBottom: 28 }}>
              <h2>Quick answers</h2>
            </div>
            <div className="sx-faq">
              {faqs.slice(0, 4).map((f) => (
                <details key={f.question}>
                  <summary>{f.question}</summary>
                  <div>{f.answer}</div>
                </details>
              ))}
            </div>
            <p style={{ marginTop: 24 }}>
              <Link href={`${base}/faq`} className="sx-link">
                Read all FAQs
              </Link>
            </p>
          </div>
        </div>
      </section>

      <CallBand />
    </>
  );
}
