import Link from "next/link";
import type { ReactNode } from "react";

export type InlineLink = {
  phrase: string;
  href: string;
};

const linkClass =
  "font-semibold text-navy underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

/**
 * Renders public copy with optional phrases wrapped in links.
 * The surrounding text is unchanged.
 */
export function LinkedText({
  text,
  links,
}: {
  text: string;
  links?: readonly InlineLink[];
}) {
  if (!links || links.length === 0) {
    return text;
  }

  const ordered = links
    .map((link) => {
      const index = text.indexOf(link.phrase);
      if (index === -1) {
        throw new Error(`Linked text is missing the phrase "${link.phrase}".`);
      }
      return { ...link, index };
    })
    .sort((a, b) => a.index - b.index);

  const nodes: ReactNode[] = [];
  let cursor = 0;

  for (const link of ordered) {
    if (link.index < cursor) {
      throw new Error(`Overlapping link phrase "${link.phrase}".`);
    }
    if (link.index > cursor) {
      nodes.push(text.slice(cursor, link.index));
    }
    nodes.push(
      <Link
        key={`${link.href}:${link.index}`}
        href={link.href}
        className={linkClass}
      >
        {link.phrase}
      </Link>,
    );
    cursor = link.index + link.phrase.length;
  }

  if (cursor < text.length) {
    nodes.push(text.slice(cursor));
  }

  return <>{nodes}</>;
}
