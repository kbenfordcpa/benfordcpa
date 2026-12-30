import type { NextConfig } from "next";

/**
 * Content-Security-Policy-Report-Only: reports violations in the browser
 * console but blocks nothing. It lists what the site loads today:
 * Google Analytics / Tag Manager and Microsoft Clarity (only when their
 * NEXT_PUBLIC_* IDs are set), Vercel analytics hosts, and self-hosted fonts
 * (next/font). Inline script is allowed because Next.js bootstrap scripts and
 * the analytics config snippets are inline. Tighten with nonces once the
 * report-only output has been clean for a while, then switch to enforcing.
 * frame-ancestors is ignored in report-only mode; X-Frame-Options covers it.
 */
const contentSecurityPolicyReportOnly = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.clarity.ms https://scripts.clarity.ms https://va.vercel-scripts.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.googletagmanager.com https://*.google-analytics.com https://*.clarity.ms https://c.bing.com",
  "font-src 'self' data:",
  "connect-src 'self' https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com https://*.clarity.ms https://c.bing.com https://vitals.vercel-insights.com",
  "worker-src 'self' blob:",
  "frame-src 'self' https://calendar.google.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

/**
 * Strict-Transport-Security is left to Vercel's default (max-age=63072000).
 * includeSubDomains is intentionally not set: the DNS zone cannot be listed
 * from outside, so we cannot prove every subdomain is HTTPS-only.
 */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(), geolocation=(), payment=(), usb=(), serial=(), accelerometer=(), gyroscope=(), magnetometer=(), browsing-topics=()",
  },
  {
    key: "Content-Security-Policy-Report-Only",
    value: contentSecurityPolicyReportOnly,
  },
];

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "benfordcpa.com",
          },
        ],
        destination: "https://www.benfordcpa.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
