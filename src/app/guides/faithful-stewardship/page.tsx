import type { Metadata } from "next";
import Link from "next/link";
import { CtaBanner } from "@/components/CtaBanner";
import { JsonLd } from "@/components/JsonLd";
import { openGraphWithDefault } from "@/lib/og";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/schema";
import { scriptureQuote, siteConfig } from "@/lib/site";

const path = "/guides/faithful-stewardship";
const title = "Our Approach: Faithful Stewardship";
const description =
  "How Benford Consulting, LLC approaches money and advice. Faithful Stewardship. Sound Financial Guidance. Clients of any background are welcome in Florence, AL.";

export const metadata: Metadata = {
  title: { absolute: `${title} | Benford Consulting` },
  description,
  alternates: { canonical: path },
  openGraph: openGraphWithDefault({
    title,
    description,
    url: path,
  }),
};

const linkClass =
  "font-medium text-navy underline-offset-2 hover:underline";

export default function FaithfulStewardshipPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd({ path, title, description })} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
          { name: "Faithful Stewardship", path },
        ])}
      />

      <section className="bg-navy text-cream">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-gold">
            Our approach
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-bold sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 text-cream/80">{siteConfig.founder.byline}</p>
          <p className="mt-4 max-w-2xl font-serif text-xl text-cream/90">
            {siteConfig.tagline}
          </p>
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="text-lg leading-relaxed text-charcoal/85">
          {siteConfig.name} helps individuals and business owners in Florence,
          AL manage their finances with wisdom, clarity, and integrity. The
          tagline is the job description: faithful stewardship, and sound
          financial guidance. This page says what that means, and who it is
          for.
        </p>

        <section className="mt-12" aria-labelledby="foundation">
          <h2
            id="foundation"
            className="font-serif text-2xl font-semibold text-navy"
          >
            The picture Kolby starts from
          </h2>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            Kolby Benford considers Matthew 25:14-30, the parable of the
            talents, the foundation of the business. In that story a master
            leaves his property in the care of his servants. He gives each one
            an amount that fits that servant’s ability. Two of them put what
            they were given to work. When the master returns, they have
            something to show, and they are welcomed. One servant hides what
            he was given. He has nothing to show for the trust, and the master
            does not commend him.
          </p>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            That is a paraphrase of the passage, not a quotation. Kolby reads
            it as a picture of stewardship: money, time, and ability are meant
            to be put to work with care. They are not meant to be buried until
            a crisis, a lender, or tax season forces a reckoning. He founded{" "}
            {siteConfig.shortName} on that conviction. The firm exists to help
            clients steward what they have been given so they can pursue what
            they are here to do.
          </p>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            The short line already on this website comes from the same idea.
            Luke 16:10: “{scriptureQuote.text}”
          </p>
        </section>

        <section className="mt-12" aria-labelledby="in-the-work">
          <h2
            id="in-the-work"
            className="font-serif text-2xl font-semibold text-navy"
          >
            What that looks like in the work
          </h2>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            Stewardship, in this practice, is practical. It shows up in the
            services, not in a speech.
          </p>
          <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-charcoal/85">
            <li>
              A return that matches the year you actually had. Tax preparation
              files individual and business returns from the same facts.
            </li>
            <li>
              Planning while the year is open. Tax planning looks at timing,
              estimates, and ownership before December, including real estate
              and the questions agents and Realtors bring.
            </li>
            <li>
              Books you can read. Monthly bookkeeping, including QuickBooks
              when that is your system, so you know where the business stands
              before someone else asks.
            </li>
            <li>
              Plain language. You should be able to repeat the advice without
              a glossary.
            </li>
            <li>
              No pressure to buy a service you do not need. If bookkeeping has
              to come before a forecast, we say so.
            </li>
          </ul>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            The guidance is professional. {siteConfig.founder.byline} is a
            licensed CPA in Alabama. Advice is general until it is about your
            facts, and it is not a guarantee of a particular tax result.
          </p>
        </section>

        <section className="mt-12" aria-labelledby="welcome">
          <h2
            id="welcome"
            className="font-serif text-2xl font-semibold text-navy"
          >
            You are welcome here
          </h2>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            You do not have to share Kolby’s faith to be a client. The
            conviction shapes how he works: honesty, care, and a next step you
            can actually take. It is not a test for who may call. Individuals
            and business owners of any background are welcome.
          </p>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            Most clients come by referral. If a friend in Florence, Muscle
            Shoals, Sheffield, or Tuscumbia sent you, or you found the firm on
            your own, the first step is the same. Call{" "}
            <a href={`tel:${siteConfig.telephone}`} className={linkClass}>
              {siteConfig.phoneDisplay}
            </a>{" "}
            or{" "}
            <Link href="/contact" className={linkClass}>
              request a consultation
            </Link>
            . Questions about how meetings work in the Shoals are on the{" "}
            <Link href="/guides/shoals-tax-bookkeeping-faq" className={linkClass}>
              Shoals tax and bookkeeping FAQ
            </Link>
            .
          </p>
        </section>

        <section className="mt-12" aria-labelledby="more">
          <h2
            id="more"
            className="font-serif text-2xl font-semibold text-navy"
          >
            More of the story
          </h2>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            <Link href="/about" className={linkClass}>
              About {siteConfig.founder.byline}
            </Link>{" "}
            covers his credentials, his years in public accounting, and his
            family in Florence, AL. The{" "}
            <Link href="/services" className={linkClass}>
              services
            </Link>{" "}
            start with tax preparation, tax planning, and bookkeeping. Agents
            and Realtors can read the{" "}
            <Link
              href="/guides/tax-planning-for-real-estate-agents-alabama"
              className={linkClass}
            >
              tax planning guide for real estate agents in Alabama
            </Link>
            .
          </p>
        </section>
      </article>

      <CtaBanner
        title="Faithful Stewardship. Sound Financial Guidance."
        body="When you are ready, request a consultation with Benford Consulting, LLC. Serving individuals and business owners in Florence, AL and the wider Shoals, and virtually across Alabama."
      />
    </>
  );
}
