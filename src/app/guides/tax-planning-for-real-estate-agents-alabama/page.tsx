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

const path = "/guides/tax-planning-for-real-estate-agents-alabama";
const title = "Tax Planning for Real Estate Agents and Realtors in Alabama";
const description =
  "A practical tax planning guide for real estate agents and Realtors in Alabama: self-employment tax, S corp questions, mileage, home office, estimates, retirement, and records. Florence, AL.";

const faqs = [
  {
    question: "Who is tax planning for among real estate agents and Realtors?",
    answer:
      "It is for agents and Realtors in Alabama whose income, expenses, and any property they own need a plan before the return is due. That includes people paid by commission, people who also own a rental, and people asking whether a sole proprietorship, LLC, or S corporation still fits. Benford Consulting, LLC serves Florence, Muscle Shoals, Sheffield, Tuscumbia, and the wider Shoals, and meets virtually with clients across Alabama.",
  },
  {
    question: "Do real estate agents pay self-employment tax?",
    answer:
      "Many agents are self-employed, and net earnings from self-employment are generally subject to self-employment tax for Social Security and Medicare, in addition to income tax. Whether you are an independent contractor or an employee depends on the facts of how you work. IRS Publication 334, Tax Guide for Small Business, discusses this and points to Schedule SE. For 2026, Publication 334 states that the maximum net self-employment earnings subject to the social security part of the self-employment tax is $184,500. Confirm that figure in the current Schedule SE instructions before you plan around it.",
  },
  {
    question: "Should a Realtor elect S corporation status?",
    answer:
      "Sometimes, and sometimes not. An S election is made on Form 2553, and the instructions explain the timing. If you work in the corporation, wages have to be reasonable compensation, with payroll, not only distributions. An election adds a separate return, payroll, and state questions. It is not an automatic tax savings. Read the firm's note on reviewing S corporation payroll before year-end, then look at your own numbers before you elect.",
  },
  {
    question: "Can a real estate agent deduct mileage?",
    answer:
      "Business miles can be deductible when they are ordinary and necessary and you have records. IRS Publication 463, Travel, Gift, and Car Expenses, explains car expenses, including when the standard mileage rate is allowed and when actual expenses are required. For 2026, IRS Publication 334 states that the standard mileage rate for business use of a car, van, pickup, or panel truck is 72.5 cents a mile. Commuting to a regular office is generally personal. Confirm the current rate at IRS.gov, and keep a mileage log as you drive rather than reconstructing it in March.",
  },
  {
    question: "Can an agent deduct a home office?",
    answer:
      "Sometimes. IRS Publication 587, Business Use of Your Home, explains the tests, including regular and exclusive business use, and whether the space is your principal place of business. A room that is also the family room usually does not qualify. The publication describes a simplified method and an actual-expense method, and it notes exceptions such as certain storage and daycare uses. The deduction depends on your space and your records, not on a general rule that every agent gets one.",
  },
  {
    question: "How do quarterly estimated taxes work for commission income?",
    answer:
      "Commission checks usually do not have income tax withheld unless you arrange withholding. IRS Publication 505, Tax Withholding and Estimated Tax, is the guide for 2026. Publication 505 states that you generally have to pay estimated tax if you expect to owe at least $1,000 for 2026 after subtracting withholding and refundable credits. Form 1040-ES is the federal form Publication 334 points to. Alabama has its own income tax, so many Alabama agents also need a state estimate. The Alabama Department of Revenue publishes the current forms. Estimates are a cash-flow habit. They are not a promise that you will owe nothing in April.",
  },
  {
    question: "What retirement plans can a self-employed agent consider?",
    answer:
      "Self-employed agents often look at a SEP-IRA, a solo 401(k), or an IRA. Which one fits depends on whether you have employees and how the practice is taxed. Dollar limits and deadlines change and are in the current IRS instructions, so this guide does not list them. The firm's article on solo 401(k) and SEP-IRA choices walks through the questions. Check the current IRS limits before you contribute.",
  },
  {
    question: "What records should a real estate agent keep?",
    answer:
      "Keep commission statements, receipts for ordinary business costs, and a bank account that is not mixed with personal spending. For the car, Publication 463 explains the records that support the expense, including the business purpose of the miles. IRS Publication 535, Business Expenses, was discontinued after the 2022 edition. The IRS now points readers to Publication 334, Tax Guide for Small Business, and its guide to business expense resources. A deduction still has to be ordinary and necessary, and the record has to support it.",
  },
] as const;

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

export default function RealEstateAgentTaxGuidePage() {
  return (
    <>
      <JsonLd data={webPageJsonLd({ path, title, description })} />
      <JsonLd data={faqPageJsonLd(faqs)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tax Planning", path: "/services/tax-planning" },
          { name: "Agents and Realtors", path },
        ])}
      />

      <section className="bg-navy text-cream">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-gold">
            Guide
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-bold sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 text-cream/80">{siteConfig.founder.byline}</p>
          <p className="mt-4 max-w-2xl text-cream/85">
            A practical look at the tax questions agents and Realtors in
            Alabama ask during the year, not only in April.
          </p>
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="text-lg leading-relaxed text-charcoal/85">
          Real estate agents and Realtors in Alabama often earn uneven
          commission income, drive for a living, and sometimes own rental
          property on the side. This guide explains the planning topics that
          come up most often, in general terms. It is written by{" "}
          {siteConfig.founder.byline}, of {siteConfig.name} in Florence, AL. It
          is not a promise of a lower tax bill. Your result depends on your
          facts, and the IRS figures below should be checked on IRS.gov before
          you file.
        </p>

        <section className="mt-12" aria-labelledby="who-it-helps">
          <h2
            id="who-it-helps"
            className="font-serif text-2xl font-semibold text-navy"
          >
            Who it helps
          </h2>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            The guide is for people who sell real estate in Alabama and want a
            plan while the year is still open. A good fit includes:
          </p>
          <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-charcoal/85">
            <li>
              Agents paid by commission, including many who receive a Form
              1099-NEC and file a Schedule C.
            </li>
            <li>
              Agents who are employees, or who are not sure which they are,
              and need the plan to start from how they are actually paid.
            </li>
            <li>
              Agents who also own a rental or other investment property.
            </li>
            <li>
              Agents asking whether a sole proprietorship, an LLC, or an S
              corporation still fits the practice.
            </li>
          </ul>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            {siteConfig.serviceArea.areasServedLine} Most clients come by
            referral. New clients are welcome.
          </p>
        </section>

        <section className="mt-12" aria-labelledby="self-employment-tax">
          <h2
            id="self-employment-tax"
            className="font-serif text-2xl font-semibold text-navy"
          >
            Self-employment tax
          </h2>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            Many agents are self-employed. Net earnings from self-employment
            are generally subject to self-employment tax, which funds Social
            Security and Medicare, on top of income tax. Publication 334 describes an independent contractor as a person
            who offers services to the public in an independent trade, and it
            says those earnings are subject to self-employment tax. Whether
            someone is an employee or a contractor depends on the facts,
            including whether the payer controls only the result of the work
            or also how it is done. The label on a contract is not the whole
            test. Publication 15-A is the IRS guide Publication 334 names for
            that question.
          </p>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            The tax is computed on Schedule SE. For 2026, Publication 334
            states that the maximum net self-employment earnings subject to
            the social security part of the self-employment tax is $184,500.
            The Medicare part is separate. Use the current Schedule SE
            instructions for the calculation rather than a rate remembered
            from an older year.
          </p>
        </section>

        <section className="mt-12" aria-labelledby="s-corp">
          <h2
            id="s-corp"
            className="font-serif text-2xl font-semibold text-navy"
          >
            S corporation election
          </h2>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            Agents sometimes ask whether electing S corporation status would
            change the tax on commission income. The election is Form 2553,
            Election by a Small Business Corporation. The form instructions
            explain who can elect and when the form is due, including the
            rules for a late election. An election is not a savings by itself.
          </p>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            If you work in the business, the IRS expects reasonable
            compensation as wages, with payroll tax, not only distributions.
            That is a planning conversation, and it is the subject of the
            firm’s article{" "}
            <Link
              href="/blog/s-corporation-year-end-payroll-review-florence"
              className={linkClass}
            >
              S corporation owners: review your payroll before year-end
            </Link>
            . An S corporation also means a separate return and Alabama
            filings of its own. Look at your numbers before you elect. Do not
            elect because a podcast said every agent should.
          </p>
        </section>

        <section className="mt-12" aria-labelledby="mileage">
          <h2
            id="mileage"
            className="font-serif text-2xl font-semibold text-navy"
          >
            Mileage and vehicle expenses
          </h2>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            Showing property, meeting clients, and driving to closings are
            ordinary costs of many sales practices.{" "}
            <a
              href="https://www.irs.gov/forms-pubs/about-publication-463"
              className={linkClass}
            >
              IRS Publication 463, Travel, Gift, and Car Expenses
            </a>
            , explains what is deductible, how to report it, and what records
            you need. You generally use either the standard mileage rate or
            actual expenses. Publication 463 explains when you may choose the
            rate, including different rules for a car you own and a car you
            lease, and when the rate is not allowed.
          </p>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            For 2026,{" "}
            <a
              href="https://www.irs.gov/publications/p334"
              className={linkClass}
            >
              IRS Publication 334
            </a>{" "}
            states that the standard mileage rate for business use of a car,
            van, pickup, or panel truck is 72.5 cents a mile. Business parking
            and tolls are separate from that rate. Miles from home to a
            regular office are generally commuting, which is personal. A log
            kept at the time of the trip, with the business purpose, is the
            record Publication 463 is aimed at. A guess in March is not. Rates
            change. Confirm the current figure at IRS.gov before you use it on
            a return.
          </p>
        </section>

        <section className="mt-12" aria-labelledby="home-office">
          <h2
            id="home-office"
            className="font-serif text-2xl font-semibold text-navy"
          >
            Home office
          </h2>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            <a
              href="https://www.irs.gov/publications/p587"
              className={linkClass}
            >
              IRS Publication 587, Business Use of Your Home
            </a>
            , explains when you can deduct expenses for business use of your
            home. In general, the space must be used regularly and exclusively
            for business, and it must be your principal place of business or
            meet another test in the publication. A corner of the dining table
            that is also family space usually fails the exclusive-use test.
            The publication describes both a simplified method and an
            actual-expense method, and it describes exceptions, including some
            storage and daycare situations.
          </p>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            This page does not quote a dollar rate for the simplified method.
            Use Publication 587 and the form instructions for the year you are
            filing. The deduction, if you qualify, is part of the return. It
            is not a reason to claim a room you do not actually use only for
            business.
          </p>
        </section>

        <section className="mt-12" aria-labelledby="estimates">
          <h2
            id="estimates"
            className="font-serif text-2xl font-semibold text-navy"
          >
            Quarterly estimated taxes
          </h2>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            A commission check is not a paycheck. Unless you have arranged
            withholding, nothing is held back for income tax or
            self-employment tax.{" "}
            <a
              href="https://www.irs.gov/publications/p505"
              className={linkClass}
            >
              IRS Publication 505, Tax Withholding and Estimated Tax
            </a>
            , for use in 2026, is the IRS guide. Publication 505 states that
            you generally must pay estimated tax if you expect to owe at least
            $1,000 for 2026 after subtracting income tax withholding and
            refundable credits. Publication 334 points self-employed people to
            Form 1040-ES to figure and pay the federal tax.
          </p>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            Alabama taxes income too. An agent who will owe Alabama tax
            generally needs a state plan alongside the federal one. The
            Alabama Department of Revenue publishes the current forms and
            instructions. Pay attention to both. Estimated payments are how
            you keep April from being the first time the year is added up.
            They do not guarantee a zero balance.
          </p>
        </section>

        <section className="mt-12" aria-labelledby="retirement">
          <h2
            id="retirement"
            className="font-serif text-2xl font-semibold text-navy"
          >
            Retirement options
          </h2>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            Self-employed agents often have access to a SEP-IRA, a solo
            401(k), or an IRA. The right one depends on employees, the entity,
            and cash. Contribution limits and deadlines are in the current IRS
            publications and form instructions, and they change. This guide
            does not list dollar limits. The firm’s article{" "}
            <Link
              href="/blog/year-end-solo-401k-sep-ira-business-owners-florence"
              className={linkClass}
            >
              Solo 401(k) or SEP-IRA? Year-end retirement moves for business
              owners
            </Link>{" "}
            walks through the choice. Check the current IRS limits before you
            write the check.
          </p>
        </section>

        <section className="mt-12" aria-labelledby="records">
          <h2
            id="records"
            className="font-serif text-2xl font-semibold text-navy"
          >
            Recordkeeping
          </h2>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            The IRS discontinued Publication 535, Business Expenses, after the
            2022 edition. Its{" "}
            <a
              href="https://www.irs.gov/forms-pubs/guide-to-business-expense-resources"
              className={linkClass}
            >
              guide to business expense resources
            </a>{" "}
            now points ordinary business-expense questions to Publication 334
            and to topic-specific publications, including Publication 463 for
            car expenses and Publication 587 for the home. Publication 334
            states the basic test: a business expense must be ordinary and
            necessary. Ordinary means common and accepted in your field.
            Necessary means helpful and appropriate. It does not have to be
            indispensable. A cost that is partly personal has to be split. The
            personal part is generally not deductible.
          </p>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            For an agent, the useful file is simple: commission statements, a
            mileage log, receipts, and a bank account used for the practice.
            Publication 463 explains what a car record needs to show,
            including the business purpose. If the books live in QuickBooks,
            monthly bookkeeping can keep that file current so planning is not
            a reconstruction.
          </p>
        </section>

        <section className="mt-12" aria-labelledby="how-we-help">
          <h2
            id="how-we-help"
            className="font-serif text-2xl font-semibold text-navy"
          >
            How Benford Consulting helps
          </h2>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            <Link href="/services/tax-planning" className={linkClass}>
              Tax planning
            </Link>{" "}
            at {siteConfig.name} is a written look at estimates, timing,
            entity questions, and real estate you own, while you can still
            act. {siteConfig.founder.byline} works with agents and Realtors in
            Florence, AL and the wider Shoals, and virtually across Alabama.
            Tax preparation still files the return when the year closes.
            Bookkeeping keeps the records the plan depends on.
          </p>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            Planning does not guarantee a smaller tax bill. It is a clear
            conversation about the choices that are still open. Call{" "}
            <a href={`tel:${siteConfig.telephone}`} className={linkClass}>
              {siteConfig.phoneDisplay}
            </a>{" "}
            or{" "}
            <Link href="/contact" className={linkClass}>
              request a consultation
            </Link>
            . Questions about meeting in the Shoals are answered in the{" "}
            <Link href="/guides/shoals-tax-bookkeeping-faq" className={linkClass}>
              Shoals tax and bookkeeping FAQ
            </Link>
            .
          </p>
        </section>

        <section className="mt-12" aria-labelledby="areas-served">
          <h2
            id="areas-served"
            className="font-serif text-2xl font-semibold text-navy"
          >
            Areas served
          </h2>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            {siteConfig.serviceArea.areasServedLine}
          </p>
        </section>

        <FaqSection
          title="Questions agents and Realtors ask"
          intro="Short answers you can check against the IRS publications named above."
          items={faqs}
          embedded
        />
      </article>

      <CtaBanner
        title="Planning a year of commissions?"
        body="Request a consultation with Benford Consulting, LLC. Serving real estate agents and Realtors in Florence, AL, the Shoals, and virtually across Alabama."
      />
    </>
  );
}
