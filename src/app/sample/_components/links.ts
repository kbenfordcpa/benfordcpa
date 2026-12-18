import { base } from "./chrome";

const sampled = ["/services", "/blog", "/about", "/faq", "/contact", "/guides", "/privacy"];

/** Point internal links at the sample copy of a page when one exists. */
export function toSample(href: string): string {
  return sampled.some(
    (p) => href === p || href.startsWith(`${p}/`) || href.startsWith(`${p}#`),
  )
    ? `${base}${href}`
    : href;
}
