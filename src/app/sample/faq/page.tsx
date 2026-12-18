import type { Metadata } from "next";
import Link from "next/link";
import { faqs, siteConfig } from "@/lib/site";
import { CallBand, base } from "../_components/chrome";

export const metadata: Metadata = { title: "FAQ" };

export default function SampleFaq() {
  return (
    <>
      <section className="sx-pagehead">
        <div className="sx-wrap">
          <p className="sx-crumbs">
            <Link href={base}>Home</Link> / FAQ
          </p>
          <h1>Frequently asked questions</h1>
          <p className="sx-lede">
            Plain-language answers for individuals and business owners
            considering a CPA in Florence, AL, from {siteConfig.name}.
          </p>
        </div>
      </section>
      <section className="sx-band">
        <div className="sx-wrap sx-split" style={{ gridTemplateColumns: "minmax(0,2fr) minmax(0,1fr)" }}>
          <div className="sx-faq">
            {faqs.map((f, i) => (
              <details key={f.question} open={i === 0}>
                <summary>{f.question}</summary>
                <div>{f.answer}</div>
              </details>
            ))}
          </div>
          <div className="sx-aside">
            <p>
              Most clients start with{" "}
              <Link href={`${base}/services/tax-preparation`} className="sx-link">
                tax preparation
              </Link>{" "}
              for personal and business returns, and many add year-round{" "}
              <Link href={`${base}/services/tax-planning`} className="sx-link">
                tax planning
              </Link>
              .
            </p>
            <p>
              Still have a question?{" "}
              <Link href={`${base}/contact`} className="sx-link">
                Book a free call
              </Link>
              , browse{" "}
              <Link href={`${base}/services`} className="sx-link">
                services
              </Link>
              , or read the{" "}
              <Link href="/guides/shoals-tax-bookkeeping-faq" className="sx-link">
                Shoals tax and bookkeeping FAQ
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
      <CallBand />
    </>
  );
}
