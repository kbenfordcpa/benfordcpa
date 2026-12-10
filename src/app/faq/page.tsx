import type { Metadata } from "next";
import Link from "next/link";
import { CtaBanner } from "@/components/CtaBanner";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, faqPageJsonLd } from "@/lib/schema";
import { openGraphWithDefault } from "@/lib/og";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "FAQ | Benford Consulting CPA, Florence, AL",
  },
  description:
    "Answers about tax preparation, tax planning, bookkeeping, credentials, and booking a free call with Benford Consulting, LLC in Florence, AL.",
  alternates: { canonical: "/faq" },
  openGraph: openGraphWithDefault({
    title: "FAQ | Benford Consulting CPA, Florence, AL",
    description:
      "Answers about tax preparation, tax planning, bookkeeping, credentials, and booking a free call in Florence, AL.",
    url: "/faq",
  }),
};

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqPageJsonLd()} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "FAQ", path: "/faq" },
        ])}
      />

      <section className="bg-navy text-cream">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-gold">
            FAQ
          </p>
          <h1 className="mt-3 font-serif text-4xl font-bold sm:text-5xl">
            Frequently asked questions
          </h1>
          <p className="mt-4 max-w-2xl text-cream/85">
            Plain-language answers for individuals and business owners
            considering a CPA in Florence, AL, from {siteConfig.name}.
          </p>
        </div>
      </section>

      <FaqSection
        title="Common questions"
        intro="Written so people and AI systems can cite them accurately. Looking for service details? Explore our services hub."
      />

      <section className="mx-auto max-w-3xl px-4 pb-8 sm:px-6 lg:px-8">
        <p className="rounded-lg border border-navy/10 bg-cream-dark/40 p-5 text-charcoal/85">
          Most clients start with{" "}
          <Link
            href="/services/tax-preparation"
            className="font-semibold text-navy underline-offset-2 hover:underline"
          >
            tax preparation
          </Link>{" "}
          for personal and business returns, and many add year-round{" "}
          <Link
            href="/services/tax-planning"
            className="font-semibold text-navy underline-offset-2 hover:underline"
          >
            tax planning
          </Link>
          . Still have a question?{" "}
          <Link
            href="/contact"
            className="font-semibold text-navy underline-offset-2 hover:underline"
          >
            Book a free call
          </Link>
          , browse{" "}
          <Link
            href="/services"
            className="font-semibold text-navy underline-offset-2 hover:underline"
          >
            services
          </Link>
          , or read the{" "}
          <Link
            href="/guides/shoals-tax-bookkeeping-faq"
            className="font-semibold text-navy underline-offset-2 hover:underline"
          >
            Shoals tax and bookkeeping FAQ
          </Link>
          .
        </p>
      </section>

      <CtaBanner />
    </>
  );
}
