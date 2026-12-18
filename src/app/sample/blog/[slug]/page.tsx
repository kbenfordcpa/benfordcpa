import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, getPublishedSlugs } from "@/lib/blog";
import { getServiceBySlug } from "@/lib/site";
import { CallBand, base, formatDate } from "../../_components/chrome";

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
    /href="\/(services|blog|about|faq|contact)(?=[/"#])/g,
    `href="${base}/$1`,
  );
  const related = post.relatedServices.flatMap((s) => {
    const svc = getServiceBySlug(s);
    return svc ? [svc] : [];
  });

  return (
    <>
      <section className="sx-pagehead">
        <div className="sx-wrap">
          <p className="sx-crumbs">
            <Link href={base}>Home</Link> / <Link href={`${base}/blog`}>Blog</Link>
          </p>
          <h1 style={{ maxWidth: "24ch" }}>{post.title}</h1>
          <p className="sx-lede">
            {post.author} · <time dateTime={post.date}>{formatDate(post.date)}</time>
          </p>
        </div>
      </section>
      <section className="sx-band">
        <div className="sx-wrap sx-split" style={{ gridTemplateColumns: "minmax(0,2fr) minmax(0,1fr)" }}>
          <article className="sx-prose" dangerouslySetInnerHTML={{ __html: html }} />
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
