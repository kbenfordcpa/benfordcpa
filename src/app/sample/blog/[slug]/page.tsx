import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, getPublishedSlugs } from "@/lib/blog";
import { getServiceBySlug } from "@/lib/site";
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { CallBand, base, formatDate } from "../../_components/chrome";
import { PrintButton, ReadingProgress } from "../../_components/enhance";

/**
 * Optional `updated: "YYYY-MM-DD"` in a post's front matter shows an
 * "Updated" date. No post sets it yet, so nothing shows until one does.
 */
function getUpdated(slug: string): string | null {
  const dir = path.join(process.cwd(), "content/blog");
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".md"))) {
    const { data } = matter(fs.readFileSync(path.join(dir, file), "utf8"));
    const fileSlug = typeof data.slug === "string" && data.slug ? data.slug : file.replace(/\.md$/, "");
    if (fileSlug === slug) {
      return typeof data.updated === "string" ? data.updated : null;
    }
  }
  return null;
}

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getPublishedSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  return { title: post ? post.title : "Article not found" };
}

export default async function SamplePost({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  // Keep in-article links inside the sample where a sample page exists.
  const html = post.contentHtml.replace(
    /href="\/(services|blog|about|faq|contact|guides|privacy)(?=[/"#])/g,
    `href="${base}/$1`,
  );
  const updated = getUpdated(post.slug);
  const related = post.relatedServices.flatMap((s) => {
    const svc = getServiceBySlug(s);
    return svc ? [svc] : [];
  });

  return (
    <>
      <ReadingProgress />
      <section className="sx-pagehead">
        <div className="sx-wrap">
          <p className="sx-crumbs">
            <Link href={base}>Home</Link> / <Link href={`${base}/blog`}>Blog</Link>
          </p>
          <h1 style={{ maxWidth: "24ch" }}>{post.title}</h1>
          <p className="sx-lede">
            {post.author} · <time dateTime={post.date}>{formatDate(post.date)}</time>
            {updated && updated !== post.date ? (
              <>
                {" "}
                · Updated <time dateTime={updated}>{formatDate(updated)}</time>
              </>
            ) : null}
          </p>
        </div>
      </section>
      <section className="sx-band">
        <div className="sx-wrap sx-split sx-split-21">
          <div>
            <article className="sx-prose" dangerouslySetInnerHTML={{ __html: html }} />
            <p className="sx-noprint" style={{ marginTop: 40 }}>
              <PrintButton />
            </p>
          </div>
          {related.length > 0 ? (
            <aside className="sx-aside" style={{ position: "sticky", top: 100 }}>
              <h2>Related services</h2>
              <ul>
                {related.map((s) => (
                  <li key={s.slug}>
                    <Link href={`${base}/services/${s.slug}`} className="sx-link">
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          ) : null}
        </div>
      </section>
      <CallBand />
    </>
  );
}
