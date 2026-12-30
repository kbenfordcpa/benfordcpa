# Benford Consulting — Marketing Site

Production-ready Next.js (App Router) marketing site for **Benford Consulting, LLC** (`benfordcpa.com`), replacing the current Squarespace site with stronger SEO and Generative Engine Optimization (GEO).

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4
- `next/font` — Libre Baskerville (serif) + Source Sans 3 (sans)
- Server Components for crawlable HTML; client components only for header mobile nav and contact form

## Pages

| URL | Purpose |
|-----|---------|
| `/` | Homepage (local keywords, services preview, FAQ + FAQPage schema) |
| `/about` | About Kolby Benford, CPA (+ Person schema) |
| `/services` | Full services (clean URL; not `/services-content`) |
| `/contact` | Consultation request (sent by the server through Resend) |
| `/privacy` | Privacy Policy and Cookie Notice |
| `/terms` | Terms of Service |
| `/llms.txt` | Concise firm summary for AI crawlers |
| `/sitemap.xml` | App Router `sitemap.ts` |
| `/robots.txt` | App Router `robots.ts` |

## Local development

```bash
cd /workspace/benfordcpa-site
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm run lint` | ESLint |
| `node scripts/indexnow.mjs` | Submit the production sitemap to IndexNow |

## IndexNow

Search engines that support IndexNow can be told about the current pages after a production deploy. The key file is `public/28055a6716073a83b35c79c5f85e8fa8.txt`. Next.js serves it at `https://www.benfordcpa.com/28055a6716073a83b35c79c5f85e8fa8.txt` as `text/plain`. The file contents are the key. Keep that file name and contents the same. If you replace the key, remove the old file so the script still finds exactly one.

The script reads that key, fetches `https://www.benfordcpa.com/sitemap.xml`, and POSTs the page URLs to `https://api.indexnow.org/indexnow`. It prints the HTTP status. `200` and `202` mean the list was accepted.

```bash
node scripts/indexnow.mjs
```

Run it by hand after production is live and the key file returns 200. It is not attached to GitHub Actions or a Vercel deploy hook, so a push cannot notify IndexNow before the new sitemap is on www.

`node scripts/indexnow.mjs --dry-run` prints the URL list and does not submit. Set `SITEMAP_URL` if you need to parse a different sitemap.

## Environment

The site builds with no environment variables. The consultation form cannot deliver email until the Resend variables below are set on the server (locally in `.env.local`, and on Vercel for Production). Do not commit API keys, and do not prefix these with `NEXT_PUBLIC_`.

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes, to send | Resend API key. Store it as a Vercel Secret. |
| `CONTACT_FROM_EMAIL` | Yes, to send | From address on a domain verified in Resend, such as `Benford Consulting <consultations@benfordcpa.com>`. |
| `CONTACT_TO_EMAIL` | No | Inbox that receives requests. Defaults to `kolby@benfordcpa.com`. |

If those required values are missing, the visitor sees a normal failure with the public email address. The server logs the configuration problem and does not show setup instructions on the page.

See `.env.example`. Analytics IDs (`NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_CLARITY_PROJECT_ID`) stay optional.

## NAP / content policy

- **Email (public):** `kolby@benfordcpa.com`
- **Phone (public):** 205-494-9224, schema telephone `+1-205-494-9224`, linked with `tel:+1-205-494-9224` in the footer and on the contact page.
- **Street address:** not public. Do not add a street address to pages or JSON-LD.
- Service area wording: Florence, AL, plus the Shoals cities and counties in `areaServed`.

## Deploy to Vercel

1. Push this repo to GitHub (when auth is ready — not part of this scaffold’s deliverables).
2. In [Vercel](https://vercel.com): **Add New Project** → import the repo.
3. Framework preset: Next.js (auto-detected). Root directory: project root.
4. Build command: `npm run build` · Output: default `.next`.
5. Deploy. Confirm `https://<project>.vercel.app` loads all four routes, `/sitemap.xml`, `/robots.txt`, and `/llms.txt`.
6. Set Production domain to `www.benfordcpa.com` (and apex redirect) when DNS cutover is scheduled.

### Domain cutover notes (DNS later)

1. In Vercel → Project → Domains: add `www.benfordcpa.com` and `benfordcpa.com`.
2. Prefer **www as primary**; redirect apex → www (matches `metadataBase`).
3. At the DNS host (currently Squarespace DNS or registrar):
   - Point `www` CNAME to `cname.vercel-dns.com` (or the target Vercel shows).
   - Point apex with A/ALIAS records per Vercel’s domain instructions.
4. Keep Squarespace live until SSL + redirects verify on Vercel.
5. After cutover: submit the new sitemap in Google Search Console; spot-check canonicals and Open Graph.
6. Update any Squarespace email/forms forwarding if still in use.

## Project layout

```
src/app/           # Routes, layout, sitemap, robots
src/components/    # Header, Footer, forms, FAQ, JSON-LD
src/lib/site.ts    # Brand, services, FAQs (single source of truth)
src/lib/schema.ts  # JSON-LD builders
public/            # logo.png, og-default.svg, llms.txt, IndexNow key
scripts/indexnow.mjs
NOTES.md           # SEO/GEO improvements vs Squarespace
```

## License

Private site for Benford Consulting, LLC. All rights reserved.
