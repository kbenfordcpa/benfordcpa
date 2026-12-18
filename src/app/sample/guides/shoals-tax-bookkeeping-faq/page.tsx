import type { Metadata } from "next";
import LivePage, { metadata as live } from "@/app/guides/shoals-tax-bookkeeping-faq/page";
import { Legacy } from "../../_components/legacy";

export const metadata: Metadata = { ...live, robots: { index: false, follow: false } };

export default function SampleGuide() {
  return (
    <Legacy>
      <LivePage />
    </Legacy>
  );
}
