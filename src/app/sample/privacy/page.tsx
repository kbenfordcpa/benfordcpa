import type { Metadata } from "next";
import LivePage, { metadata as live } from "@/app/privacy/page";
import { Legacy } from "../_components/legacy";

export const metadata: Metadata = { ...live, robots: { index: false, follow: false } };

export default function SamplePrivacy() {
  return (
    <Legacy>
      <LivePage />
    </Legacy>
  );
}
