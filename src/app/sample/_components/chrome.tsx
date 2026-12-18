import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { MobileMenu, ThemeToggle } from "./enhance";

export const base = "/sample";

export const nav = [
  { href: `${base}/services`, label: "Services" },
  { href: `${base}/about`, label: "About" },
  { href: `${base}/blog`, label: "Blog" },
  { href: `${base}/faq`, label: "FAQ" },
] as const;

function Portal({ className }: { className?: string }) {
  return (
    <a
      href={siteConfig.clientPortal.href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {siteConfig.clientPortal.label}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function SearchLink() {
  return (
    <Link href={`${base}/search`} className="sx-icon-btn" aria-label="Search the site" title="Search">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m15.5 15.5 5 5" />
      </svg>
    </Link>
  );
}

/** Call and book buttons pinned to the bottom of small screens. */
export function MobileCallBar() {
  return (
    <div className="sx-callbar">
      <a href={`tel:${siteConfig.telephone}`}>Call {siteConfig.phoneDisplay}</a>
      <Link href={`${base}/contact`} className="sx-btn">
        Book a free call
      </Link>
    </div>
  );
}

export function SampleHeader() {
  return (
    <header className="sx-head">
      <div className="sx-wrap sx-head-row">
        <Link href={base} className="sx-logo" aria-label="Benford Consulting, home">
          <Image
            src="/sample/logo-transparent.png"
            alt="Benford Consulting"
            width={1024}
            height={276}
            priority
            className="sx-logo-light"
          />
          <Image
            src="/sample/logo-white.png"
            alt="Benford Consulting"
            width={1024}
            height={276}
            priority
            className="sx-logo-dark"
          />
        </Link>
        <nav className="sx-nav" aria-label="Primary">
          {nav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
          <Portal className="sx-nav-portal" />
          <SearchLink />
          <ThemeToggle />
          <Link href={`${base}/contact`} className="sx-btn">
            Book a free call
          </Link>
        </nav>
        <div className="sx-head-mobile">
          <SearchLink />
          <ThemeToggle />
          <MobileMenu>
            {nav.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
            <Portal />
            <Link href={`${base}/contact`} className="sx-btn">
              Book a free call
            </Link>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}

export function SampleFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="sx-foot">
      <div className="sx-wrap sx-foot-grid">
        <div>
          <Image
            src="/sample/logo-white.png"
            alt="Benford Consulting"
            width={1024}
            height={276}
            className="sx-foot-logo"
          />
          <p>{siteConfig.tagline}</p>
          <p className="sx-dim">Serving {siteConfig.serviceArea.label}</p>
        </div>
        <div>
          <h2>Contact</h2>
          <a href={`tel:${siteConfig.telephone}`}>{siteConfig.phoneDisplay}</a>
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          <span className="sx-dim">Florence, AL</span>
        </div>
        <div>
          <h2>Explore</h2>
          <Link href={base}>Home</Link>
          {nav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
          <Link href={`${base}/contact`}>Contact</Link>
          <Link href={`${base}/search`}>Search</Link>
          <Portal />
        </div>
      </div>
      <div className="sx-wrap sx-foot-base">
        © {year} {siteConfig.name}. All rights reserved. ·{" "}
        <Link href={`${base}/privacy`}>Privacy Policy</Link>
      </div>
    </footer>
  );
}

/** Closing call band shared by every sample page. */
export function CallBand({
  title = "Ready to talk about your finances?",
  body = "Whether you need tax preparation, tax planning, bookkeeping, or a clearer system, book a free call. Serving individuals and business owners in Florence, AL.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="sx-band sx-call">
      <div className="sx-wrap sx-call-grid">
        <div>
          <h2>{title}</h2>
          <p>{body}</p>
        </div>
        <div className="sx-call-actions">
          <Link href={`${base}/contact`} className="sx-btn sx-btn-light">
            Book a free call
          </Link>
          <a href={`tel:${siteConfig.telephone}`} className="sx-call-phone">
            or call {siteConfig.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}

export function formatDate(iso: string): string {
  const d = new Date(iso + (iso.length === 10 ? "T12:00:00" : ""));
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "America/Chicago",
  });
}
