"use client";

import { siteConfig } from "@/lib/site";

export default function SampleError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <section className="sx-band sx-state">
      <div className="sx-wrap">
        <h1>Something went wrong on this page</h1>
        <p className="sx-lede">
          Please try again. If it keeps happening, call{" "}
          <a href={`tel:${siteConfig.telephone}`} className="sx-link">{siteConfig.phoneDisplay}</a>{" "}
          or email{" "}
          <a href={`mailto:${siteConfig.email}`} className="sx-link">{siteConfig.email}</a>.
        </p>
        <p style={{ marginTop: 28 }}>
          <button type="button" className="sx-btn" onClick={() => retry()}>Try again</button>
        </p>
      </div>
    </section>
  );
}
