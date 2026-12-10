import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBanner } from "@/components/CtaBanner";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, personJsonLd } from "@/lib/schema";
import { openGraphWithDefault } from "@/lib/og";
import { siteConfig } from "@/lib/site";

const aboutTitle = "Kolby Benford, CPA, CFE, MAcc | Florence, AL";
const aboutDescription =
  "Meet Kolby Benford, CPA, CFE, and MAcc, founder of Benford Consulting, LLC in Florence, AL. Licensed Alabama CPA with a stewardship-minded practice.";

export const metadata: Metadata = {
  title: aboutTitle,
  description: aboutDescription,
  alternates: { canonical: "/about" },
  openGraph: openGraphWithDefault({
    title: `${aboutTitle} | ${siteConfig.shortName}`,
    description: aboutDescription,
    url: "/about",
  }),
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={personJsonLd()} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      <section className="bg-navy text-cream">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-gold">
            About
          </p>
          <h1 className="mt-3 font-serif text-4xl font-bold sm:text-5xl">
            {siteConfig.founder.byline}
          </h1>
          <p className="mt-4 max-w-2xl text-cream/85">
            Founder of {siteConfig.name} in Florence, AL.
          </p>
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="leading-relaxed text-charcoal/85">
          Kolby Benford, CPA, CFE, and MAcc, provides CPA services for
          individuals and business owners in Florence, AL. Most clients come by
          referral.
        </p>

        <section className="mt-12" aria-labelledby="conviction">
          <h2
            id="conviction"
            className="font-serif text-2xl font-semibold text-navy"
          >
            A conviction about stewardship
          </h2>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            Kolby founded Benford Consulting out of a simple conviction: the
            abilities we’re given are meant to be used well. Being a good steward
            of finances, of time, and of the gifts God has given each of us has
            become central not just to his career, but to how he tries to live
            day to day. He believes we all have a purpose, and Benford Consulting
            exists to help others steward what they’ve been given so they can
            pursue theirs.{" "}
            <Link
              href="/guides/faithful-stewardship"
              className="font-medium text-navy underline-offset-2 hover:underline"
            >
              Read how the firm approaches faithful stewardship
            </Link>
            .
          </p>
        </section>

        <section className="mt-12" aria-labelledby="expertise">
          <h2
            id="expertise"
            className="font-serif text-2xl font-semibold text-navy"
          >
            Credentials &amp; experience
          </h2>
          <ul className="mt-4 list-disc space-y-3 pl-5 text-charcoal/85 leading-relaxed">
            <li>
              <strong>Licensed CPA in Alabama</strong>, earning certification in
              2022.
            </li>
            <li>
              <strong>Certified Fraud Examiner (CFE)</strong>.
            </li>
            <li>
              <strong>Master of Accountancy (MAcc)</strong>.
            </li>
            <li>
              <strong>Five years in public accounting</strong> at a small firm,
              covering individual and corporate taxation, payroll tax and
              reporting, and monthly, quarterly, and annual bookkeeping, with{" "}
              <strong>real estate taxation</strong> as a particular focus.
            </li>
            <li>
              In <strong>2024</strong>, transitioned into industry as{" "}
              <strong>Controller</strong> for an insurance agency, leading the
              accounting department and overseeing financial reporting across
              multiple entities.
            </li>
          </ul>
          <p className="mt-4 text-charcoal/85 leading-relaxed">
            That mix of public accounting depth and controller-level leadership
            informs how Benford Consulting delivers{" "}
            <Link
              href="/services"
              className="font-medium text-navy underline-offset-2 hover:underline"
            >
              tax, bookkeeping, and virtual CFO services
            </Link>{" "}
            for local individuals and business owners.
          </p>
        </section>

        <section className="mt-12" aria-labelledby="service">
          <h2
            id="service"
            className="font-serif text-2xl font-semibold text-navy"
          >
            Service &amp; integrity
          </h2>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            Before his accounting career, Kolby served in the United States Air
            Force and attended the United States Air Force Academy in Colorado.
            The Air Force’s core values, integrity first, service before self,
            and excellence in all we do, became more than words he learned
            there; they’re principles he’s carried into his work every day since.
          </p>
        </section>

        <section className="mt-12" aria-labelledby="community">
          <h2
            id="community"
            className="font-serif text-2xl font-semibold text-navy"
          >
            Family and community
          </h2>
          <div className="mt-4 grid gap-8 sm:grid-cols-5 sm:items-start">
            <p className="leading-relaxed text-charcoal/85 sm:col-span-3">
              Kolby lives in Florence with his wife, Leann, and their
              son, Thomas. They’re active members of Spring Valley Church of God.
              Outside of work, Kolby enjoys spending time with his family, camping,
              and woodworking.
            </p>
            <figure className="mx-auto w-full max-w-xs sm:col-span-2 sm:max-w-none">
              <Image
                src="/images/kolby-benford-family-florence-al.jpg"
                alt="Kolby Benford, CPA, CFE, MAcc, with his family in Florence, AL"
                width={800}
                height={1200}
                sizes="(min-width: 640px) 300px, 320px"
                className="h-auto w-full rounded-xl border border-navy/10 shadow-sm"
              />
              <figcaption className="mt-3 text-center text-sm text-charcoal/70">
                Kolby with his family: faith, family, and faithful stewardship.
              </figcaption>
            </figure>
          </div>
        </section>

        <aside className="mt-12 rounded-xl border border-navy/10 bg-white p-6 shadow-sm">
          <h2 className="font-serif text-xl font-semibold text-navy">
            Work with Kolby
          </h2>
          <p className="mt-2 text-charcoal/80">
            Looking for a CPA who brings both technical skill and a
            stewardship mindset?{" "}
            <Link
              href="/contact"
              className="font-semibold text-navy underline-offset-2 hover:underline"
            >
              Request a consultation
            </Link>{" "}
            or explore{" "}
            <Link
              href="/services"
              className="font-semibold text-navy underline-offset-2 hover:underline"
            >
              services
            </Link>
            .
          </p>
        </aside>
      </article>

      <CtaBanner
        title="Let’s talk about your next step"
        body="Share what you need, whether tax preparation, tax planning, bookkeeping, systems help, or virtual CFO, and we’ll start from there."
      />
    </>
  );
}
