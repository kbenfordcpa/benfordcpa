import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/schema";
import { openGraphWithDefault } from "@/lib/og";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Terms of Service | Benford Consulting, LLC Website" },
  description:
    "Terms for using the Benford Consulting, LLC website. Informational content only. No client relationship is formed by visiting or sending a form.",
  alternates: { canonical: "/terms" },
  openGraph: openGraphWithDefault({
    title: "Terms of Service | Benford Consulting, LLC Website",
    description:
      "Terms for using the Benford Consulting, LLC website, including informational content and consultation requests.",
    url: "/terms",
  }),
};

const linkClass =
  "font-medium text-navy underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy";

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Terms of Service", path: "/terms" },
        ])}
      />

      <section className="bg-navy text-cream">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-gold">
            Legal
          </p>
          <h1 className="mt-3 font-serif text-4xl font-bold sm:text-5xl">
            Terms of Service
          </h1>
          <p className="mt-4 max-w-2xl text-cream/85">
            {siteConfig.name}. Last updated December 22, 2026.
          </p>
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="leading-relaxed text-charcoal/85">
          These terms apply to your use of the website at{" "}
          <a href="https://www.benfordcpa.com" className={linkClass}>
            www.benfordcpa.com
          </a>
          , operated by Benford Consulting, LLC. By using the site, you agree to
          these terms and to our{" "}
          <Link href="/privacy" className={linkClass}>
            Privacy Policy
          </Link>
          .
        </p>

        <section className="mt-12" aria-labelledby="informational-only">
          <h2
            id="informational-only"
            className="font-serif text-2xl font-semibold text-navy"
          >
            Informational content only
          </h2>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            The articles, guides, FAQs, and service pages on this site are
            general information. They are not tax advice, accounting advice, or
            legal advice. Tax and accounting rules depend on your facts, and
            they change. Do not rely on website content as a substitute for
            advice based on your situation.
          </p>
        </section>

        <section className="mt-12" aria-labelledby="no-client-relationship">
          <h2
            id="no-client-relationship"
            className="font-serif text-2xl font-semibold text-navy"
          >
            No CPA-client relationship from website use
          </h2>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            Visiting this site, sending the contact form, emailing the firm, or
            booking a consultation does not create a CPA-client relationship.
            A professional relationship begins only if the firm agrees to take
            on the work and both sides confirm the engagement. Until then, do
            not treat website content or a first conversation as a completed
            engagement.
          </p>
        </section>

        <section className="mt-12" aria-labelledby="contact-form">
          <h2
            id="contact-form"
            className="font-serif text-2xl font-semibold text-navy"
          >
            Contact form and consultations
          </h2>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            The contact form is a way to start a conversation. Please send only
            the details needed to respond, such as your name, email, optional
            phone number, and a short message. Do not send Social Security
            numbers, account numbers, tax documents, or other sensitive tax
            information through the website form. If we need those records, we
            will tell you a safer way to share them.
          </p>
        </section>

        <section className="mt-12" aria-labelledby="third-party">
          <h2
            id="third-party"
            className="font-serif text-2xl font-semibold text-navy"
          >
            Third-party links and services
          </h2>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            The site may link to other websites and services, including Google
            Calendar booking, the Financial Cents Client Portal, IRS pages, and
            a dashboard portfolio. Those services are not controlled by Benford
            Consulting, LLC. Their terms and privacy practices apply when you
            use them.
          </p>
        </section>

        <section className="mt-12" aria-labelledby="intellectual-property">
          <h2
            id="intellectual-property"
            className="font-serif text-2xl font-semibold text-navy"
          >
            Intellectual property
          </h2>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            The content on this site, including text, graphics, logos, and page
            design, belongs to Benford Consulting, LLC or is used with
            permission. You may read and share links to the pages. You may not
            copy the site content for commercial use without written permission,
            except for ordinary personal or professional reference.
          </p>
        </section>

        <section className="mt-12" aria-labelledby="acceptable-use">
          <h2
            id="acceptable-use"
            className="font-serif text-2xl font-semibold text-navy"
          >
            Acceptable use
          </h2>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            Do not misuse the site. That includes attempting to disrupt the
            site, sending spam through the contact form, or using the site to
            collect information about other people without a lawful reason.
          </p>
        </section>

        <section className="mt-12" aria-labelledby="disclaimer">
          <h2
            id="disclaimer"
            className="font-serif text-2xl font-semibold text-navy"
          >
            Disclaimer and limitation of liability
          </h2>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            The site is provided as a general information resource. To the
            fullest extent allowed by Alabama law, Benford Consulting, LLC is
            not liable for losses that come from relying on website content,
            from site downtime, or from third-party sites linked here. Nothing
            in these terms limits liability that cannot be limited under
            applicable law, including liability for professional services once
            an engagement is in place.
          </p>
        </section>

        <section className="mt-12" aria-labelledby="governing-law">
          <h2
            id="governing-law"
            className="font-serif text-2xl font-semibold text-navy"
          >
            Governing law
          </h2>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            These terms are governed by the laws of the State of Alabama,
            without regard to conflict-of-law rules. Courts located in Alabama
            have jurisdiction over disputes about these website terms, unless
            applicable law requires otherwise.
          </p>
        </section>

        <section className="mt-12" aria-labelledby="contact">
          <h2
            id="contact"
            className="font-serif text-2xl font-semibold text-navy"
          >
            Contact
          </h2>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            Questions about these terms:
          </p>
          <p className="mt-2 leading-relaxed text-charcoal/85">
            {siteConfig.name}
            <br />
            Florence, AL
            <br />
            Email:{" "}
            <a href={`mailto:${siteConfig.email}`} className={linkClass}>
              {siteConfig.email}
            </a>
            <br />
            Phone:{" "}
            <a href={`tel:${siteConfig.telephone}`} className={linkClass}>
              {siteConfig.phoneDisplay}
            </a>
          </p>
        </section>

        <section className="mt-12" aria-labelledby="changes">
          <h2
            id="changes"
            className="font-serif text-2xl font-semibold text-navy"
          >
            Changes
          </h2>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            We may update these terms from time to time. The “Last updated” date
            at the top will change when we do.
          </p>
        </section>
      </article>
    </>
  );
}
