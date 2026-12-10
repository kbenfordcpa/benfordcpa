import type { Metadata } from "next";
import Link from "next/link";
import { CtaBanner } from "@/components/CtaBanner";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { openGraphWithDefault } from "@/lib/og";
import {
  breadcrumbJsonLd,
  faqPageJsonLd,
  webPageJsonLd,
} from "@/lib/schema";
import { siteConfig } from "@/lib/site";

const path = "/guides/shoals-tax-bookkeeping-faq";
const title = "Shoals Tax and Bookkeeping FAQ";
const description =
  "Questions people in Florence, Muscle Shoals, Sheffield, and Tuscumbia ask about working with a CPA: virtual or in person, what to bring, timing, and bookkeeping.";

const faqs = [
  {
    question: "Can we meet virtually, or do you meet in person?",
    answer:
      "Both. Clients in Florence, Muscle Shoals, Sheffield, and Tuscumbia can meet by phone, video, or in person. Clients elsewhere in Alabama meet virtually. You start by calling 205-494-9224 or using the contact form. Benford Consulting, LLC is a service-area firm in Florence, AL. The website does not list a street address.",
  },
  {
    question:
      "Do you work with people in Florence, Muscle Shoals, Sheffield, and Tuscumbia?",
    answer:
      "Yes. Benford Consulting, LLC serves Florence, Muscle Shoals, Sheffield, Tuscumbia, and the wider Shoals, including Lauderdale County and Colbert County. Virtual services are available across Alabama. Florence, AL is the locality for this service-area practice.",
  },
  {
    question: "What should I bring to the first conversation?",
    answer:
      "Bring last year’s tax return if you have it, personal and business if you file both. Bring any IRS or Alabama notice you want explained. Bring a short list of the decision you are trying to make. If you have a business, a recent profit and loss, or access to the QuickBooks file, is enough to see whether the books are current. You do not need a perfect folder before you call.",
  },
  {
    question: "Should I wait until tax season to call a CPA?",
    answer:
      "Tax preparation is for a year that has already closed. Tax planning is useful while you can still act: a hire, a property, a vehicle, estimated taxes, or a move into real estate sales. Bookkeeping through the year means April is not the first time the numbers are added up. If something material is happening now, call before the year closes. If you only need the return filed, tax season is the right window, and earlier is still calmer.",
  },
  {
    question: "How often is bookkeeping done?",
    answer:
      "Monthly is the usual cadence. Some businesses use a different rhythm, agreed at the start. If the file is months behind, catch-up work usually comes before the monthly rhythm. When the books are in QuickBooks, the monthly work can stay in that file: transactions, reconciliations, and statements you can read. Bookkeeping is the record. It is not the same service as tax preparation or virtual CFO advice.",
  },
  {
    question: "I am starting a small business in the Shoals. Where do we begin?",
    answer:
      "Start with how money will move and how the books should be set up. Accounting system setup is the service for choosing tools, designing a chart of accounts that matches the business, and going live. The tax side of ownership, such as a sole proprietorship, an LLC, or an S corporation, is a planning conversation based on your facts. An attorney handles the legal formation if you need one. We do not quote a package price for “starting a business,” because the work depends on what you are opening.",
  },
  {
    question: "Do you work with individuals, or only with businesses?",
    answer:
      "Both. Tax preparation covers individual returns and business returns, coordinated when you have both. Tax planning covers individuals, business owners, investors, and real estate agents and Realtors. Bookkeeping is for the business record. Many households in Florence, AL need more than one of those.",
  },
  {
    question: "How do I book a free call?",
    answer:
      "Fill out the short form at benfordcpa.com/contact, then pick a time for a free 30 minute call. You can also call 205-494-9224 or email kolby@benfordcpa.com. Say whether you need tax preparation, tax planning, bookkeeping, or help setting up a system. Most clients come by referral, and new clients are welcome.",
  },
] as const;

export const metadata: Metadata = {
  title: { absolute: `${title} | CPA in Florence, AL` },
  description,
  alternates: { canonical: path },
  openGraph: openGraphWithDefault({
    title: `${title} | CPA in Florence, AL`,
    description,
    url: path,
  }),
};

const linkClass =
  "font-medium text-navy underline-offset-2 hover:underline";

export default function ShoalsFaqGuidePage() {
  return (
    <>
      <JsonLd data={webPageJsonLd({ path, title, description })} />
      <JsonLd data={faqPageJsonLd(faqs)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "FAQ", path: "/faq" },
          { name: "Shoals FAQ", path },
        ])}
      />

      <section className="bg-navy text-cream">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-gold">
            FAQ
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-bold sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 text-cream/80">{siteConfig.founder.byline}</p>
          <p className="mt-4 max-w-2xl text-cream/85">
            Plain answers for people in Florence, Muscle Shoals, Sheffield,
            and Tuscumbia who are deciding whether to work with a CPA.
          </p>
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="text-lg leading-relaxed text-charcoal/85">
          {siteConfig.name} is a service-area CPA firm in Florence, AL.{" "}
          {siteConfig.founder.byline} helps individuals and business owners
          with tax preparation, tax planning, and bookkeeping. This page
          answers the questions people in the Shoals ask before the first
          conversation. The firm’s other{" "}
          <Link href="/faq" className={linkClass}>
            frequently asked questions
          </Link>{" "}
          cover services and credentials. This page is about how the work
          actually starts.
        </p>

        <section className="mt-12" aria-labelledby="areas-served">
          <h2
            id="areas-served"
            className="font-serif text-2xl font-semibold text-navy"
          >
            Areas served
          </h2>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            {siteConfig.serviceArea.areasServedLine} Call{" "}
            <a href={`tel:${siteConfig.telephone}`} className={linkClass}>
              {siteConfig.phoneDisplay}
            </a>{" "}
            or{" "}
            <Link href="/contact" className={linkClass}>
              use the contact form
            </Link>
            .
          </p>
        </section>

        <FaqSection
          title="Questions from the Shoals"
          intro="Written so a neighbor, and an answer engine, can quote them without adding details the firm has not published."
          items={faqs}
          embedded
        />

        <p className="mt-10 leading-relaxed text-charcoal/85">
          Real estate agents and Realtors can also read the{" "}
          <Link
            href="/guides/tax-planning-for-real-estate-agents-alabama"
            className={linkClass}
          >
            tax planning guide for agents in Alabama
          </Link>
          . The firm’s{" "}
          <Link href="/services" className={linkClass}>
            services
          </Link>{" "}
          are listed in the order most clients need them, starting with tax
          preparation, tax planning, and bookkeeping.
        </p>
      </article>

      <CtaBanner
        title="Ready to talk?"
        body="Call 205-494-9224 or book a free call. Serving individuals and business owners in Florence, AL and the wider Shoals, and virtually across Alabama."
      />
    </>
  );
}
