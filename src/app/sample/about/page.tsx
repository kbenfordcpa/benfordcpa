import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { CallBand, base } from "../_components/chrome";

export const metadata: Metadata = { title: "About" };

const creds = [
  { title: "Licensed CPA in Alabama", body: "Earned certification in 2022." },
  { title: "Certified Fraud Examiner", body: "CFE." },
  { title: "Master of Accountancy", body: "MAcc." },
  {
    title: "Five years in public accounting",
    body: "At a small firm, covering individual and corporate taxation, payroll tax and reporting, and monthly, quarterly, and annual bookkeeping, with real estate taxation as a particular focus.",
  },
  {
    title: "Controller, 2024",
    body: "Transitioned into industry as Controller for an insurance agency, leading the accounting department and overseeing financial reporting across multiple entities.",
  },
];

export default function SampleAbout() {
  return (
    <>
      <section className="sx-pagehead">
        <div className="sx-wrap">
          <p className="sx-crumbs">
            <Link href={base}>Home</Link> / About
          </p>
          <h1>{siteConfig.founder.byline}</h1>
          <p className="sx-lede">Founder of {siteConfig.name} in Florence, AL.</p>
        </div>
      </section>

      <section className="sx-band">
        <div className="sx-wrap sx-split" style={{ gridTemplateColumns: "minmax(0,3fr) minmax(0,2fr)" }}>
          <div className="sx-prose">
            <p className="sx-lede" style={{ marginTop: 0, color: "var(--ink)" }}>
              Kolby Benford, CPA, CFE, and MAcc, provides CPA services for
              individuals and business owners in Florence, AL. Most clients come
              by referral.
            </p>
            <h2>A conviction about stewardship</h2>
            <p>
              Kolby founded Benford Consulting out of a simple conviction: the
              abilities we’re given are meant to be used well. Being a good
              steward of finances, of time, and of the gifts God has given each
              of us has become central not just to his career, but to how he
              tries to live day to day. He believes we all have a purpose, and
              Benford Consulting exists to help others steward what they’ve been
              given so they can pursue theirs.{" "}
              <Link href="/guides/faithful-stewardship">
                Read how the firm approaches faithful stewardship
              </Link>
              .
            </p>
            <h2>Service and integrity</h2>
            <p>
              Before his accounting career, Kolby served in the United States
              Air Force and attended the United States Air Force Academy in
              Colorado. The Air Force’s core values, integrity first, service
              before self, and excellence in all we do, became more than words
              he learned there; they’re principles he’s carried into his work
              every day since.
            </p>
            <h2>Family and community</h2>
            <p>
              Kolby lives in Florence with his wife, Leann, and their son,
              Thomas. They’re active members of Spring Valley Church of God.
              Outside of work, Kolby enjoys spending time with his family,
              camping, and woodworking.
            </p>
          </div>
          <figure className="sx-about-photo" style={{ position: "sticky", top: 100 }}>
            <Image
              src="/images/kolby-benford-family-florence-al.jpg"
              alt="Kolby Benford, CPA, CFE, MAcc, with his family in Florence, AL"
              width={800}
              height={1200}
              sizes="(min-width: 860px) 40vw, 100vw"
            />
            <figcaption>
              Kolby with his family: faith, family, and faithful stewardship.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="sx-band sx-pale">
        <div className="sx-wrap">
          <div className="sx-sechead">
            <h2>Credentials and experience</h2>
            <p>
              That mix of public accounting depth and controller-level
              leadership informs how Benford Consulting delivers{" "}
              <Link href={`${base}/services`} className="sx-link">
                tax, bookkeeping, and virtual CFO services
              </Link>{" "}
              for local individuals and business owners.
            </p>
          </div>
          <ul className="sx-creds">
            {creds.map((c) => (
              <li key={c.title}>
                <strong>{c.title}</strong>
                <span>{c.body}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CallBand
        title="Let’s talk about your next step"
        body="Share what you need, whether tax preparation, tax planning, bookkeeping, systems help, or virtual CFO, and we’ll start from there."
      />
    </>
  );
}
