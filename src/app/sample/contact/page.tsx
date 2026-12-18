import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ContactForm } from "@/components/ContactForm";
import { siteConfig } from "@/lib/site";
import { base } from "../_components/chrome";
import { CopyButton } from "../_components/enhance";
import { InterestPreset } from "./InterestPreset";

export const metadata: Metadata = { title: "Contact" };

export default function SampleContact() {
  return (
    <>
      <section className="sx-pagehead">
        <div className="sx-wrap">
          <p className="sx-crumbs">
            <Link href={base}>Home</Link> / Contact
          </p>
          <h1>Book a free 30 minute call</h1>
          <p className="sx-lede">
            Tell us a little about your situation, then pick a time that works
            for you. Tax returns start at $500. Monthly bookkeeping is quoted
            after the call.
          </p>
        </div>
      </section>

      <section className="sx-band sx-pale">
        <div className="sx-wrap sx-split sx-split-32">
          <div>
            <div className="sx-formcard">
              <ContactForm />
              <Suspense fallback={null}>
                <InterestPreset />
              </Suspense>
            </div>
            <p style={{ marginTop: 18, fontSize: 15 }}>
              <a
                href={siteConfig.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sx-link"
              >
                Already sent the form? Pick a time
              </a>
            </p>
          </div>
          <aside>
            <h2 style={{ fontSize: 28 }}>Reach us directly</h2>
            <ul className="sx-contact-list">
              <li>
                <span>Phone</span>
                <div className="sx-copyrow">
                  <a href={`tel:${siteConfig.telephone}`}>{siteConfig.phoneDisplay}</a>
                  <CopyButton value={siteConfig.phoneDisplay} label="phone number" />
                </div>
              </li>
              <li>
                <span>Email</span>
                <div className="sx-copyrow">
                  <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                  <CopyButton value={siteConfig.email} label="email address" />
                </div>
              </li>
              <li>
                <span>Firm</span>
                <strong>{siteConfig.name}</strong>
              </li>
            </ul>
            <p style={{ marginTop: 20, color: "var(--muted)", fontSize: 15 }}>
              {siteConfig.serviceArea.areasServedLine}
            </p>
            <h2 style={{ fontSize: 24, marginTop: 40 }}>What to expect</h2>
            <p style={{ marginTop: 12 }}>
              Share whether you’re interested in{" "}
              <Link href={`${base}/services`} className="sx-link">
                tax preparation, tax planning, bookkeeping, systems, virtual
                CFO, or AI support
              </Link>
              . We’ll use that context to shape the conversation, with the full
              range of services in view.
            </p>
            <p>
              Prefer to know who you’re working with first? Read{" "}
              <Link href={`${base}/about`} className="sx-link">
                About {siteConfig.founder.byline}
              </Link>
              . People in Florence, Muscle Shoals, Sheffield, and Tuscumbia can
              also start with the{" "}
              <Link href="/sample/guides/shoals-tax-bookkeeping-faq" className="sx-link">
                Shoals tax and bookkeeping FAQ
              </Link>
              .
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
