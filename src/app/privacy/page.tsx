import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/schema";
import { openGraphWithDefault } from "@/lib/og";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy and Cookie Notice | Benford Consulting" },
  description:
    "How Benford Consulting, LLC uses contact form details, cookies, Google Analytics, Microsoft Clarity, and related website services.",
  alternates: { canonical: "/privacy" },
  openGraph: openGraphWithDefault({
    title: "Privacy Policy and Cookie Notice | Benford Consulting",
    description:
      "How Benford Consulting, LLC uses website information, cookies, analytics, and contact form details.",
    url: "/privacy",
  }),
};

const linkClass =
  "font-medium text-navy underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy";

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Privacy", path: "/privacy" },
        ])}
      />

      <section className="bg-navy text-cream">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-gold">
            Legal
          </p>
          <h1 className="mt-3 font-serif text-4xl font-bold sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 max-w-2xl text-cream/85">
            {siteConfig.name}. Last updated December 22, 2026.
          </p>
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="leading-relaxed text-charcoal/85">
          Benford Consulting, LLC (“we,” “us”) respects your privacy. This page
          explains what information we collect through our website at{" "}
          <a href="https://www.benfordcpa.com" className={linkClass}>
            www.benfordcpa.com
          </a>
          , how we use it, and your choices. It also includes our Cookie Notice.
          Use of the site is also covered by our{" "}
          <Link href="/terms" className={linkClass}>
            Terms of Service
          </Link>
          .
        </p>

        <section className="mt-12" aria-labelledby="information-you-provide">
          <h2
            id="information-you-provide"
            className="font-serif text-2xl font-semibold text-navy"
          >
            Information you provide
          </h2>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            If you contact us through the website form, email, or phone, we
            collect the details you choose to send. On the contact form, that
            usually means your name, email address, optional phone number,
            optional service interest, and message. We use that information to
            respond to your inquiry, schedule a conversation, and provide CPA
            and related services you request. We do not sell your personal
            information.
          </p>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            Please do not send Social Security numbers, account numbers, tax
            documents, or other sensitive tax information through the website
            form. If we need those records, we will tell you a safer way to
            share them. Visiting the site, sending the form, or booking a call
            does not by itself create a CPA-client relationship.
          </p>
        </section>

        <section className="mt-12" aria-labelledby="form-delivery">
          <h2
            id="form-delivery"
            className="font-serif text-2xl font-semibold text-navy"
          >
            How the contact form is delivered
          </h2>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            The contact form is processed on our website server and emailed to
            the firm through Resend, an email delivery service. Resend receives
            the form contents so the message can be delivered to{" "}
            {siteConfig.email}. The website also uses Vercel BotID on form
            submissions to help tell automated traffic from people. BotID may
            process technical signals about the request, such as browser and
            network information, for that check.
          </p>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            To reduce spam, the server may briefly keep the visitor’s IP address
            in memory for rate limiting. That short-lived check is not a client
            file.
          </p>
        </section>

        <section className="mt-12" aria-labelledby="hosting">
          <h2
            id="hosting"
            className="font-serif text-2xl font-semibold text-navy"
          >
            Hosting and technical logs
          </h2>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            The website is hosted by Vercel. Like other hosts, Vercel may
            process technical information needed to deliver the site and keep it
            secure, such as IP address, browser type, requested pages, and
            timestamps. This site does not currently load Vercel Web Analytics
            or Vercel Speed Insights.
          </p>
        </section>

        <section className="mt-12" aria-labelledby="website-analytics">
          <h2
            id="website-analytics"
            className="font-serif text-2xl font-semibold text-navy"
          >
            Website analytics
          </h2>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            We use Google Analytics 4 to understand how visitors use our site,
            such as which pages are viewed and how people find us. Google may
            collect technical information such as IP address, browser type,
            device type, approximate location, and pages visited. Learn more in{" "}
            <a
              href="https://policies.google.com/privacy"
              className={linkClass}
              rel="noopener noreferrer"
              target="_blank"
            >
              Google’s privacy policy
            </a>
            . You can opt out of Google Analytics in many browsers with the{" "}
            <a
              href="https://tools.google.com/dlpage/gaoptout"
              className={linkClass}
              rel="noopener noreferrer"
              target="_blank"
            >
              Google Analytics opt-out browser add-on
            </a>
            .
          </p>
        </section>

        <section className="mt-12" aria-labelledby="session-replay">
          <h2
            id="session-replay"
            className="font-serif text-2xl font-semibold text-navy"
          >
            Session replay (Microsoft Clarity)
          </h2>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            We use Microsoft Clarity to improve the website experience. Clarity
            may record masked session activity on our site, such as mouse
            movements, clicks, and scrolling, so we can see how pages work in
            practice. Clarity can also collect technical information similar to
            other analytics tools. Session recordings are used to fix usability
            issues and improve content. They are not used to collect your CPA
            client file or tax data through this website. Learn more in{" "}
            <a
              href="https://privacy.microsoft.com/privacystatement"
              className={linkClass}
              rel="noopener noreferrer"
              target="_blank"
            >
              Microsoft’s privacy statement
            </a>
            .
          </p>
        </section>

        <section className="mt-12" aria-labelledby="cookie-notice">
          <h2
            id="cookie-notice"
            className="font-serif text-2xl font-semibold text-navy"
          >
            Cookie Notice
          </h2>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            Cookies are small files stored by your browser. This site uses
            cookies and similar technologies when analytics tools are active.
            Google Analytics and Microsoft Clarity may set cookies or use local
            storage to recognize a browser, measure visits, and support session
            replay. The site itself does not use advertising cookies, and it
            does not run a newsletter or email signup form.
          </p>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            You can control or delete cookies in your browser settings. You can
            also use the Google Analytics opt-out add-on linked above, and you
            can block third-party cookies if your browser allows it. Blocking
            some cookies may affect how we measure visits. It should not stop
            you from reading the site, calling, or emailing us.
          </p>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            We do not show a cookie consent banner on this site. The firm serves
            clients in Alabama and elsewhere in the United States. If that
            changes, we will update this notice.
          </p>
        </section>

        <section className="mt-12" aria-labelledby="third-party-services">
          <h2
            id="third-party-services"
            className="font-serif text-2xl font-semibold text-navy"
          >
            Other third-party services
          </h2>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            After you send the contact form, you can open a Google Calendar
            booking page to pick a time for a free call. That page is run by
            Google, and Google’s privacy practices apply there. Current clients
            can also open the Client Portal hosted by Financial Cents. That
            portal is a separate service with its own login and privacy terms.
          </p>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            Our site may link to other websites, including IRS pages and a
            dashboard portfolio at demos.benfordcpa.com. Their privacy practices
            are their own. This policy applies to benfordcpa.com.
          </p>
        </section>

        <section className="mt-12" aria-labelledby="retention">
          <h2
            id="retention"
            className="font-serif text-2xl font-semibold text-navy"
          >
            How long we keep information
          </h2>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            Contact messages are kept as long as needed to respond and for
            ordinary business or legal records. If you become a client, records
            related to that engagement are kept under the firm’s professional
            recordkeeping practices, which are separate from this website.
            Analytics and Clarity data are retained according to those
            providers’ settings and our business needs. Hosting and security
            logs are kept according to the host’s practices.
          </p>
        </section>

        <section className="mt-12" aria-labelledby="your-choices">
          <h2
            id="your-choices"
            className="font-serif text-2xl font-semibold text-navy"
          >
            Your choices and privacy requests
          </h2>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            You may ask us to tell you what contact-form information we have
            about you, to correct it, or to delete it, subject to records we
            must keep for legal or professional reasons. Email{" "}
            <a href={`mailto:${siteConfig.email}`} className={linkClass}>
              {siteConfig.email}
            </a>{" "}
            or call {siteConfig.phoneDisplay}. We will respond using the contact
            details you provide.
          </p>
        </section>

        <section className="mt-12" aria-labelledby="children">
          <h2
            id="children"
            className="font-serif text-2xl font-semibold text-navy"
          >
            Children
          </h2>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            This website is not directed at children under 13, and we do not
            knowingly collect personal information from children.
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
            Questions about this policy, cookies, or your information:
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
            We may update this policy from time to time. The “Last updated” date
            at the top will change when we do.
          </p>
        </section>
      </article>
    </>
  );
}
