"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

/* ---------- Dark mode ---------- */

const THEME_KEY = "sx-theme";

/** Runs before paint so the saved theme never flashes. */
export const themeBootScript = `try{var t=localStorage.getItem("${THEME_KEY}");if(t==="dark"||t==="light")document.documentElement.dataset.sxTheme=t}catch(e){}`;

function currentTheme(): "dark" | "light" {
  const set = document.documentElement.dataset.sxTheme;
  if (set === "dark" || set === "light") return set;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function subscribeTheme(cb: () => void) {
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  mq.addEventListener("change", cb);
  window.addEventListener("sx-theme", cb);
  return () => {
    mq.removeEventListener("change", cb);
    window.removeEventListener("sx-theme", cb);
  };
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeTheme, currentTheme, () => null);

  function toggle() {
    const next = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.sxTheme = next;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {}
    window.dispatchEvent(new Event("sx-theme"));
  }

  const label = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
  return (
    <button type="button" className="sx-icon-btn" onClick={toggle} aria-label={label} title={label}>
      {theme === "dark" ? (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4.5" />
          <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
        </svg>
      )}
    </button>
  );
}

/* ---------- Mobile menu that closes after navigating ---------- */

export function MobileMenu({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();
  useEffect(() => {
    if (ref.current) ref.current.open = false;
  }, [pathname]);
  return (
    <details className="sx-menu" ref={ref}>
      <summary>Menu</summary>
      <div>{children}</div>
    </details>
  );
}

/* ---------- Reading progress bar ---------- */

export function ReadingProgress() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function update() {
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      const pct = max > 0 ? Math.min(1, el.scrollTop / max) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${pct})`;
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <div className="sx-progress" aria-hidden="true">
      <div ref={bar} />
    </div>
  );
}

/* ---------- Back to top ---------- */

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 1200);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      type="button"
      className="sx-totop"
      data-show={show || undefined}
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      }}
    >
      Back to top
    </button>
  );
}

/* ---------- Copy button ---------- */

export function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }
  return (
    <button type="button" className="sx-copy" onClick={copy} aria-label={`Copy ${label}`}>
      {copied ? "Copied" : "Copy"}
      <span className="sr-only" aria-live="polite">
        {copied ? `${label} copied` : ""}
      </span>
    </button>
  );
}

/* ---------- Cookie notice ---------- */

const COOKIE_KEY = "sx-cookie-notice";

function cookieNoticeNeeded(): boolean {
  try {
    return localStorage.getItem(COOKIE_KEY) !== "ok";
  } catch {
    return false;
  }
}

function subscribeCookie(cb: () => void) {
  window.addEventListener("sx-cookie", cb);
  return () => window.removeEventListener("sx-cookie", cb);
}

export function CookieNotice() {
  const show = useSyncExternalStore(subscribeCookie, cookieNoticeNeeded, () => false);
  if (!show) return null;
  return (
    <div className="sx-cookie" role="region" aria-label="Cookie notice">
      <p>
        This site uses cookies from Google Analytics and Microsoft Clarity to
        understand how visitors use it. See the{" "}
        <Link href="/sample/privacy#cookies">privacy policy</Link> for details and your
        choices.
      </p>
      <button
        type="button"
        className="sx-btn"
        onClick={() => {
          try {
            localStorage.setItem(COOKIE_KEY, "ok");
          } catch {}
          window.dispatchEvent(new Event("sx-cookie"));
        }}
      >
        OK
      </button>
    </div>
  );
}

/* ---------- Print ---------- */

export function PrintButton() {
  return (
    <button type="button" className="sx-copy" onClick={() => window.print()}>
      Print this article
    </button>
  );
}
