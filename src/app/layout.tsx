import type { Metadata } from "next";
import { Libre_Baskerville, Source_Sans_3 } from "next/font/google";
import { Analytics } from "@/components/Analytics";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import {
  professionalServiceJsonLd,
  websiteJsonLd,
} from "@/lib/schema";
import { openGraphWithDefault } from "@/lib/og";
import { siteConfig } from "@/lib/site";
import "./globals.css";

const libreBaskerville = Libre_Baskerville({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-libre-baskerville",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "CPA in Florence, AL | Benford Consulting",
    template: "%s | Benford Consulting",
  },
  description:
    "CPA and MAcc helping individuals and business owners with tax, bookkeeping, and financial guidance in Florence, AL. Faithful stewardship. Sound advice.",
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.founder.byline, url: `${siteConfig.url}/about` }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  keywords: [
    "CPA Florence AL",
    "Florence AL CPA",
    "Florence Alabama CPA",
    "Alabama CPA",
    "tax planning Florence AL",
    "bookkeeping Florence AL",
    "virtual CFO Alabama",
    "real estate tax CPA",
    "Benford Consulting",
    "Kolby Benford CPA MAcc",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: openGraphWithDefault({
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "CPA in Florence, AL | Benford Consulting",
    description:
      "CPA and MAcc helping individuals and business owners with tax, bookkeeping, and financial guidance in Florence, AL.",
  }),
  twitter: {
    card: "summary_large_image",
    title: "CPA in Florence, AL | Benford Consulting",
    description:
      "Tax, bookkeeping, and financial guidance for Florence, AL.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "2jVY0OExv4_LNbT2r6hFFYK8_whI8EpPjYIrC_Pafw4",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${libreBaskerville.variable} ${sourceSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <Analytics />
        <JsonLd data={websiteJsonLd()} />
        <JsonLd data={professionalServiceJsonLd()} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus-visible:not-sr-only focus:absolute focus-visible:absolute focus:left-4 focus-visible:left-4 focus:top-4 focus-visible:top-4 focus:z-[100] focus-visible:z-[100] focus:rounded-md focus-visible:rounded-md focus:bg-gold focus-visible:bg-gold focus:px-4 focus-visible:px-4 focus:py-2 focus-visible:py-2 focus:text-navy focus-visible:text-navy"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
