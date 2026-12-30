import type { Metadata } from "next";
import Link from "next/link";
import { CtaBanner } from "@/components/CtaBanner";
import { JsonLd } from "@/components/JsonLd";
import { ServiceCard } from "@/components/ServiceCard";
import { breadcrumbJsonLd } from "@/lib/schema";
import { openGraphWithDefault } from "@/lib/og";
import { scriptureQuote, services, siteConfig } from "@/lib/site";

const serviceCardOrder = [
  "tax-preparation",
  "tax-planning",
  "bookkeeping",
  "accounting-system-setup",
  "virtual-cfo",
  "ai-implementation",
] as const;

const serviceCardSlugSet = new Set<string>(serviceCardOrder);

// Match the home page. `services` array order still drives the sitemap.
const serviceCards = [
  ...serviceCardOrder.flatMap((slug) => {
    const service = services.find((item) => item.slug === slug);
    return service ? [service] : [];
  }),
  ...services.filter((service) => !serviceCardSlugSet.has(service.slug)),
];

export const metadata: Metadata = {
  title: {
    absolute: "Tax Preparation, Tax Planning & Bookkeeping in Florence, AL",
  },
  description:
    "Tax preparation for personal and business returns in Florence, AL, with year-round tax planning, bookkeeping, accounting setup, virtual CFO, and AI tools.",
  alternates: { canonical: "/services" },
  openGraph: openGraphWithDefault({
    title: "Tax Preparation, Tax Planning & Bookkeeping in Florence, AL",
    description:
      "Tax preparation for personal and business returns in Florence, AL, with year-round tax planning, bookkeeping, accounting setup, virtual CFO, and AI tools.",
    url: "/services",
  }),
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />

      <section className="bg-navy text-cream">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-gold">
            Services
          </p>
          <h1 className="mt-3 font-serif text-4xl font-bold sm:text-5xl">
            Tax Preparation &amp; Tax Planning in Florence, AL
          </h1>
          <p className="mt-4 max-w-2xl text-cream/85">
            Six focused services to help individuals and business owners in
            Florence, AL manage their finances with wisdom, clarity, and
            integrity. Tax preparation comes first, with year-round tax
            planning close behind, followed by bookkeeping and accounting
            system setup.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <blockquote className="border-l-4 border-gold pl-5 font-serif text-xl italic text-navy/90">
          “{scriptureQuote.text}”
          <footer className="mt-2 text-sm not-italic text-charcoal/70">
            {scriptureQuote.citation}
          </footer>
        </blockquote>
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {serviceCards.map((service) => (
            <ServiceCard
              key={service.slug}
              title={service.title}
              subtitle={service.subtitle}
              summary={service.summary}
              href={`/services/${service.slug}`}
              headingLevel="h2"
              externalLink={
                service.slug === "ai-implementation"
                  ? {
                      href: "https://demos.benfordcpa.com",
                      label: "View Our Dashboard Portfolio",
                    }
                  : undefined
              }
            />
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        <p className="rounded-lg border border-navy/10 bg-cream-dark/40 p-5 text-charcoal/85">
          Curious who leads this work? Meet{" "}
          <Link
            href="/about"
            className="font-semibold text-navy underline-offset-2 hover:underline"
          >
            {siteConfig.founder.byline}
          </Link>
          , read the{" "}
          <Link
            href="/faq"
            className="font-semibold text-navy underline-offset-2 hover:underline"
          >
            FAQ
          </Link>
          , or{" "}
          <Link
            href="/contact"
            className="font-semibold text-navy underline-offset-2 hover:underline"
          >
            book a free call
          </Link>{" "}
          with {siteConfig.shortName}.
        </p>
      </section>

      <CtaBanner
        title="Book a free call"
        body="Tell us whether you need tax preparation or tax planning, bookkeeping, system setup, virtual CFO support, or AI help for finance workflows. We’ll start from your goals."
      />
    </>
  );
}
