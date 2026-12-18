# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: small business owners in the Shoals (Florence, Muscle Shoals, Sheffield, Tuscumbia; Lauderdale and Colbert counties) who need tax preparation, tax planning, and bookkeeping handled together, usually arriving by referral and deciding whether to book a free 30 minute call.

Secondary: individuals and families who want a CPA to prepare their return, and real estate agents, Realtors, and investors with commission income or property.

## Product Purpose

Marketing site for Benford Consulting, LLC, a CPA practice in Florence, AL led by Kolby Benford, CPA, MAcc. It explains the services, shows who Kolby is, answers common questions, and turns visits into booked free calls. Success is a business owner booking a call (contact form, then the Google Calendar booking page) or calling 205-494-9224.

## Positioning

Faith and stewardship. The firm exists to help clients steward what they have been given with wisdom, clarity, and integrity, grounded in Kolby's Christian faith (the parable of the talents, Luke 16:10). It shows up as practical work, not a speech: returns that match the year, planning while the year is open, books you can read, plain language, no pressure sales. Clients do not need to share the faith to be welcome.

## Operating Context

Visitors are referred by a friend or find the firm locally, often on a phone. They compare a few local CPAs, read a service page, and decide whether to call. Existing clients use the Client Portal (Financial Cents). Meetings happen by phone, video, or in person in the Shoals, and virtually across Alabama.

## Capabilities and Constraints

- Next.js 16 App Router, Tailwind v4, deployed on Vercel from GitHub. Content lives in `src/lib/site.ts` and `content/blog/*.md`.
- Services in order: Tax Preparation (main service), Tax Planning (real estate taxation focus), Bookkeeping (including QuickBooks), Accounting System Setup, Virtual CFO, AI Implementation.
- Contact form posts to `/api/contact` (Resend, BotID), then the visitor picks a time on Google Calendar.
- Pricing on record: tax returns start at $500; monthly bookkeeping is quoted after the call. No other prices.
- No public street address. Do not add one. Phone and email are public.
- Credentials: CPA (Alabama, 2022) and MAcc only. CFE was removed and must not return. Do not add others.
- The redesign lives at `/sample` (noindex) and must not change the live pages.

## Brand Commitments

- Name: Benford Consulting, LLC. Tagline: "Faithful Stewardship. Sound Financial Guidance."
- Logo: the existing B-with-checkmark mark and wordmark (`public/logo.png`), unchanged. Transparent and white copies live in `public/sample/`.
- Primary color: a darker blue, chosen by the owner.
- Voice: plain language, calm, honest about limits ("not a guarantee of a tax result"), no hype.
- The owner asked to remove the AI-template look ("AI slop").

## Evidence on Hand

- Real family photo: `public/images/kolby-benford-family-florence-al.jpg`.
- Kolby's background: five years in public accounting, Controller for an insurance agency (2024), US Air Force and the Air Force Academy.
- 12 published blog posts, three guides, service FAQs.
- No testimonials, reviews, or client counts. Do not invent any.

## Product Principles

1. Stewardship shown through practical work, never preached at the visitor.
2. Plain answers before persuasion: say what the service is, who it fits, and what happens next.
3. One clear next step everywhere: book a free call, or call.
4. Local and personal: Kolby, by name and face, in the Shoals.
5. Only true claims: no invented proof, credentials, or results.

## Accessibility & Inclusion

Visitors include older business owners on phones. Keep text large and high-contrast, targets at least 44px, and support keyboard navigation, reduced motion, and dark mode.
