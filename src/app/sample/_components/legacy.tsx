"use client";

import { useRouter } from "next/navigation";
import { toSample } from "./links";

/**
 * Wraps a live page so it renders in the sample's style (see .sx-legacy in
 * sample.css) and keeps internal links inside the sample.
 */
export function Legacy({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  return (
    <div
      className="sx-legacy"
      onClickCapture={(e) => {
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        const a = (e.target as HTMLElement).closest("a");
        const href = a?.getAttribute("href");
        if (!a || !href || !href.startsWith("/") || a.target === "_blank") return;
        const next = toSample(href);
        if (next === href) return;
        e.preventDefault();
        e.stopPropagation();
        router.push(next);
      }}
    >
      {children}
    </div>
  );
}
