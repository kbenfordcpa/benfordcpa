import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import { siteConfig } from "@/lib/site";
import { CallBand, base, formatDate } from "../_components/chrome";

export const metadata: Metadata = { title: "Blog" };

export default function SampleBlog() {
  const posts = getAllPosts();
  return (
    <>
      <section className="sx-pagehead">
        <div className="sx-wrap">
          <p className="sx-crumbs">
            <Link href={base}>Home</Link> / Blog
          </p>
          <h1>Insights for Florence stewards</h1>
          <p className="sx-lede">
            Practical notes on tax, bookkeeping, and financial clarity for
            individuals and business owners in Florence, AL, from{" "}
            {siteConfig.shortName}.
          </p>
        </div>
      </section>
      <section className="sx-band">
        <div className="sx-wrap">
          <ul className="sx-posts">
            {posts.map((p) => (
              <li key={p.slug}>
                <time dateTime={p.date}>{formatDate(p.date)}</time>
                <div>
                  <h3>
                    <Link href={`${base}/blog/${p.slug}`}>{p.title}</Link>
                  </h3>
                  <p>{p.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CallBand />
    </>
  );
}
