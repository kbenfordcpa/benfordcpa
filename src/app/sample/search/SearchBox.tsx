"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

export type SearchItem = { kind: string; title: string; text: string; href: string };

const suggestions = ["S corporation", "QuickBooks", "real estate", "1099", "virtual CFO"];

function score(item: SearchItem, words: string[]): number {
  const title = item.title.toLowerCase();
  const text = item.text.toLowerCase();
  let total = 0;
  for (const w of words) {
    if (title.includes(w)) total += 3;
    else if (text.includes(w)) total += 1;
    else return 0;
  }
  return total;
}

export function SearchBox({ items }: { items: SearchItem[] }) {
  const params = useSearchParams();
  const [q, setQ] = useState(() => params.get("q") ?? "");

  useEffect(() => {
    const url = new URL(window.location.href);
    if (q) url.searchParams.set("q", q);
    else url.searchParams.delete("q");
    window.history.replaceState(null, "", url);
  }, [q]);

  const results = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (words.length === 0) return [];
    return items
      .map((item) => ({ item, s: score(item, words) }))
      .filter((r) => r.s > 0)
      .sort((a, b) => b.s - a.s)
      .map((r) => r.item);
  }, [q, items]);

  return (
    <div className="sx-search">
      <label htmlFor="sx-search-input" className="sr-only">
        Search
      </label>
      <input
        id="sx-search-input"
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Try “QuickBooks” or “real estate”"
        autoComplete="off"
        autoFocus
      />
      {q.trim() === "" ? (
        <p className="sx-search-hint">
          Popular:{" "}
          {suggestions.map((s, i) => (
            <span key={s}>
              <button type="button" onClick={() => setQ(s)}>
                {s}
              </button>
              {i < suggestions.length - 1 ? ", " : ""}
            </span>
          ))}
        </p>
      ) : (
        <p className="sx-search-hint" aria-live="polite">
          {results.length === 0
            ? `Nothing matches “${q}”. Try a shorter word, or call 205-494-9224.`
            : `${results.length} result${results.length === 1 ? "" : "s"}`}
        </p>
      )}
      <ul className="sx-posts">
        {results.map((r) => (
          <li key={r.kind + r.title}>
            <span className="sx-kind">{r.kind}</span>
            <div>
              <h3>
                <Link href={r.href}>{r.title}</Link>
              </h3>
              <p>{r.text.length > 180 ? r.text.slice(0, 180).trimEnd() + "…" : r.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
