import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { getAllPosts } from "@/lib/blog";
import { faqs, services } from "@/lib/site";
import { base } from "../_components/chrome";
import { SearchBox, type SearchItem } from "./SearchBox";

export const metadata: Metadata = { title: "Search" };

function buildIndex(): SearchItem[] {
  const pages: SearchItem[] = [
    { kind: "Page", title: "About Kolby Benford", text: "CPA CFE MAcc Florence AL stewardship Air Force family credentials", href: `${base}/about` },
    { kind: "Page", title: "Contact and booking", text: "Book a free 30 minute call phone email tax returns start at $500", href: `${base}/contact` },
    { kind: "Page", title: "Frequently asked questions", text: "FAQ answers", href: `${base}/faq` },
  ];
  const svc: SearchItem[] = services.map((s) => ({
    kind: "Service",
    title: s.title,
    text: `${s.summary} ${s.whatItIs} ${s.whoItsFor}`,
    href: `${base}/services/${s.slug}`,
  }));
  const posts: SearchItem[] = getAllPosts().map((p) => ({
    kind: "Article",
    title: p.title,
    text: p.description,
    href: `${base}/blog/${p.slug}`,
  }));
  const qa: SearchItem[] = faqs.map((f) => ({
    kind: "FAQ",
    title: f.question,
    text: f.answer,
    href: `${base}/faq`,
  }));
  return [...svc, ...posts, ...qa, ...pages];
}

export default function SampleSearch() {
  return (
    <>
      <section className="sx-pagehead">
        <div className="sx-wrap">
          <p className="sx-crumbs">
            <Link href={base}>Home</Link> / Search
          </p>
          <h1>Search the site</h1>
          <p className="sx-lede">
            Services, articles, and answers to common questions.
          </p>
        </div>
      </section>
      <section className="sx-band">
        <div className="sx-wrap">
          <Suspense>
            <SearchBox items={buildIndex()} />
          </Suspense>
        </div>
      </section>
    </>
  );
}
