import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { base } from "./_components/chrome";

export default function SampleNotFound() {
  return (
    <section className="sx-band sx-state">
      <div className="sx-wrap">
        <h1>We couldn’t find that page</h1>
        <p className="sx-lede">
          It may have moved. Try the{" "}
          <Link href={`${base}/search`} className="sx-link">site search</Link>, go to{" "}
          <Link href={`${base}/services`} className="sx-link">services</Link>, or call{" "}
          <a href={`tel:${siteConfig.telephone}`} className="sx-link">{siteConfig.phoneDisplay}</a>.
        </p>
        <p style={{ marginTop: 28 }}>
          <Link href={base} className="sx-btn">Back to the home page</Link>
        </p>
      </div>
    </section>
  );
}
