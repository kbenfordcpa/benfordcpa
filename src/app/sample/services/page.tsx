import type { Metadata } from "next";
import Link from "next/link";
import { scriptureQuote, services, siteConfig } from "@/lib/site";
import { CallBand, base } from "../_components/chrome";

export const metadata: Metadata = { title: "Services" };

const order = [
  "tax-preparation",
  "tax-planning",
  "bookkeeping",
  "accounting-system-setup",
  "virtual-cfo",
  "ai-implementation",
];
const list = [
  ...order.flatMap((slug) => services.filter((s) => s.slug === slug)),
  ...services.filter((s) => !order.includes(s.slug)),
];

export default function SampleServices() {
  return (
    <>
      <section className="sx-pagehead">
        <div className="sx-wrap">
          <p className="sx-crumbs">
            <Link href={base}>Home</Link> / Services
          </p>
          <h1>Tax preparation and tax planning in Florence, AL</h1>
          <p className="sx-lede">
            Six focused services to help individuals and business owners in
            Florence, AL manage their finances with wisdom, clarity, and
            integrity. Tax preparation comes first, with year-round tax planning
            close behind, followed by bookkeeping and accounting system setup.
          </p>
        </div>
      </section>

      <section className="sx-band">
        <div className="sx-wrap">
          <ul className="sx-svc">
            {list.map((s, i) => (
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
            <a href="https://demos.benfordcpa.com" className="sx-link">
              View our dashboard portfolio
            </a>
          </p>
        </div>
      </section>

      <section className="sx-band sx-pale">
        <div className="sx-wrap sx-split">
          <blockquote className="sx-quote">
            <p>“{scriptureQuote.text}”</p>
            <footer>{scriptureQuote.citation}</footer>
          </blockquote>
          <p style={{ alignSelf: "end" }}>
            Curious who leads this work? Meet{" "}
            <Link href={`${base}/about`} className="sx-link">
              {siteConfig.founder.byline}
            </Link>
            , read the{" "}
            <Link href={`${base}/faq`} className="sx-link">
              FAQ
            </Link>
            , or{" "}
            <Link href={`${base}/contact`} className="sx-link">
              book a free call
            </Link>{" "}
            with {siteConfig.shortName}.
          </p>
        </div>
      </section>

      <CallBand
        title="Book a free call"
        body="Tell us whether you need tax preparation or tax planning, bookkeeping, system setup, virtual CFO support, or AI help for finance workflows. We’ll start from your goals."
      />
    </>
  );
}
