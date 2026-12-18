import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

// The site is fully static, has no forms, and loads no third-party scripts,
// fonts or images, so everything is locked to 'self'. Next.js inlines its
// bootstrap scripts, which needs 'unsafe-inline' unless nonces are used.
// Nonces would make every page dynamic, which this static site does not need.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self'${isDev ? " ws:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

// Old WordPress pages that search engines and visitors still link to. They
// point at the matching section of the interim page, and are temporary
// (307) so the full website can take these paths back later.
const legacyRedirects: Array<[string, string]> = [
  ["/home", "/"],
  ["/about-us", "/#about"],
  ["/contact", "/#contact"],
  ["/prayer-requests", "/#contact"],
  ["/give", "/#give"],
  ["/locations", "/#locations"],
  ["/fita-dcc-headquarters", "/#locations"],
  ["/mountain-of-blessing", "/#locations"],
  ["/mountain-of-joy", "/#locations"],
  ["/district-churches", "/#locations"],
  ["/event-calendar", "/#worship"],
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  reactStrictMode: true,
  turbopack: {
    // Pin the workspace root to this project so a stray lockfile in a parent
    // directory is never picked up.
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return legacyRedirects.map(([source, destination]) => ({
      source,
      destination,
      permanent: false,
    }));
  },
};

export default nextConfig;
