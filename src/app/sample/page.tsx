import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import { consultationInterests } from "@/lib/consultation";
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
  { big: "MAcc", small: "Master of Accountancy" },
  { big: "The Shoals", small: "Florence, Muscle Shoals, Sheffield, Tuscumbia" },
];

/* The year as passbook entries. Public federal dates only. */
const entries = [
  { date: "Monthly", entry: "Books closed and reconciled", href: "bookkeeping" },
  { date: "Jan 31", entry: "W-2s and 1099s filed", href: "tax-preparation" },
  { date: "Apr 15", entry: "Return filed, first estimate paid", href: "tax-preparation" },
  { date: "Jun 15", entry: "Second estimate paid", href: "tax-planning" },
  { date: "Sep 15", entry: "Third estimate paid", href: "tax-planning" },
  { date: "Dec", entry: "Year-end plan reviewed", href: "tax-planning" },
];

function Tick() {
  return (
    <svg className="sx-tick" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 13.5 9.5 19 20 5" pathLength={1} />
    </svg>
  );
}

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
      <section className="sx-book" aria-labelledby="hero-title">
        <div className="sx-book-spread">
          <div className="sx-cover">
            <figure className="sx-cover-photo">
              <span className="sx-corners">
                <Image
                  src="/images/kolby-benford-family-florence-al.jpg"
                  alt="Kolby Benford, CPA, MAcc, with his family in Florence, AL"
                  width={800}
                  height={1200}
                  priority
                  sizes="(min-width: 960px) 26vw, 70vw"
                />
              </span>
              <figcaption>
                <span className="sx-label">Account holder</span>
                {siteConfig.founder.byline}
                <span className="sx-label">Branch</span>
                Florence, AL and the Shoals
              </figcaption>
            </figure>
            <blockquote className="sx-deboss">
              <p>“{scriptureQuote.text}”</p>
              <footer>{scriptureQuote.citation}</footer>
            </blockquote>
          </div>

          <div className="sx-page">
            <h1 id="hero-title">Tax preparation and tax planning in Florence, AL</h1>
            <p className="sx-page-tag">{siteConfig.tagline}</p>

            <table className="sx-entries">
              <caption>
                A year kept with Benford Consulting. Typical federal dates; your
                dates depend on your return.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Date</th>
                  <th scope="col">Entry</th>
                  <th scope="col">
                    <span className="sx-vh">Kept</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {entries.map((e, i) => (
                  <tr key={e.date} style={{ "--i": i } as React.CSSProperties}>
                    <td>
                      <span className="sx-stamp">{e.date}</span>
                    </td>
                    <td>
                      <Link href={`${base}/services/${e.href}`}>{e.entry}</Link>
                    </td>
                    <td>
                      <Tick />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <form className="sx-open" action={`${base}/contact`} method="get">
              <label htmlFor="hero-interest">What should we start with?</label>
              <div className="sx-open-row">
                <select id="hero-interest" name="interest" defaultValue="Tax Preparation">
                  {consultationInterests.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                <button type="submit" className="sx-btn">
                  Book a free call
                </button>
              </div>
              <p className="sx-open-note">
                Or call{" "}
                <a href={`tel:${siteConfig.telephone}`}>{siteConfig.phoneDisplay}</a>.
                The first call is 30 minutes and free.
              </p>
            </form>
          </div>
        </div>
      </section>

      <section className="sx-band sx-intro" aria-label="About the practice">
        <div className="sx-wrap">
          <p className="sx-lede">
            <Link href={`${base}/services/tax-preparation`}>Tax preparation</Link>{" "}
            for individuals and business owners comes first at Benford
            Consulting, LLC, with year-round{" "}
            <Link href={`${base}/services/tax-planning`}>tax planning</Link> close
            behind. {siteConfig.description} The practice is led by{" "}
            {siteConfig.founder.byline} and serves clients across Florence, AL and
            the Shoals.
          </p>
        </div>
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
                <li key={p.slug} className="sx-post-stack">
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
