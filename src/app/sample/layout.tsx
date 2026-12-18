import type { Metadata } from "next";
import { Atkinson_Hyperlegible_Next, Courier_Prime, Spectral } from "next/font/google";
import { MobileCallBar, SampleFooter, SampleHeader } from "./_components/chrome";
import { BackToTop, CookieNotice, themeBootScript } from "./_components/enhance";
import "./sample.css";

/*
 * Design sample. Lives under /sample so the live site is untouched.
 * The root layout's header and footer are hidden here by sample.css,
 * and every page in this folder is kept out of search results.
 */

const serif = Spectral({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--sx-serif",
  display: "swap",
});

const sans = Atkinson_Hyperlegible_Next({
  subsets: ["latin"],
  variable: "--sx-sans",
  display: "swap",
});

const mono = Courier_Prime({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--sx-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Design sample", template: "%s | Design sample" },
  robots: { index: false, follow: false },
};

export default function SampleLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className={`sx ${serif.variable} ${sans.variable} ${mono.variable}`}>
      <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      <SampleHeader />
      <div className="sx-main">{children}</div>
      <SampleFooter />
      <BackToTop />
      <MobileCallBar />
      <CookieNotice />
    </div>
  );
}
