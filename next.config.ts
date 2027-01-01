import path from "node:path";
import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const withMDX = createMDX({});

// next-intl reads its request config through the "next-intl/config" alias. We register the alias
// directly rather than via `next-intl/plugin`, which eagerly loads @swc/core's native binary
// (only needed for next-intl's optional message extraction) and fails on some Windows setups.
const intlRequestConfig = "./i18n/request.ts";

// The booking calendar (components/contact/CalEmbed.tsx) is the only third party the pages talk to.
const CAL = "https://app.cal.com https://cal.com";
const dev = process.env.NODE_ENV === "development";

const contentSecurityPolicy = [
  "default-src 'self'",
  // Next.js writes inline scripts into static pages; nonces would force every page to render per request.
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""} ${CAL}`,
  `style-src 'self' 'unsafe-inline' ${CAL}`,
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "media-src 'self'",
  `connect-src 'self'${dev ? " ws:" : ""} ${CAL}`,
  `frame-src ${CAL}`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "mdx"],
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  turbopack: {
    resolveAlias: { "next-intl/config": intlRequestConfig },
  },
  webpack(config) {
    config.resolve.alias["next-intl/config"] = path.resolve(intlRequestConfig);
    return config;
  },
};

export default withMDX(nextConfig);
