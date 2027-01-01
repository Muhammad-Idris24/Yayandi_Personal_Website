import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Only local images (public/images and public/uploads) are used.
    // Add an explicit remotePatterns entry here if a remote host is ever approved.
    remotePatterns: [],
    formats: ["image/avif", "image/webp"],
    // 90 is used for the portrait, where image quality matters most; 75 for everything else.
    qualities: [75, 90],
  },
  // The view counter checks article names against these files while the site is running.
  outputFileTracingIncludes: { "/api/views/*": ["./content/posts/**/*"] },
  async redirects() {
    return [
      // One canonical address: www serves the same site, so send it to https://yayandi.com.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.yayandi.com" }],
        destination: "https://yayandi.com/:path*",
        permanent: true,
      },
      // The earlier static site and the editorial guide used ".html" URLs.
      // The canonical convention is extensionless (see docs/DECISIONS.md, ADR-005),
      // so any ".html" address permanently redirects to it.
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/about.html", destination: "/about", permanent: true },
      { source: "/work.html", destination: "/work", permanent: true },
      { source: "/contact.html", destination: "/contact", permanent: true },
      { source: "/privacy.html", destination: "/privacy", permanent: true },
      { source: "/insights/index.html", destination: "/insights", permanent: true },
      {
        source: "/insights/:slug([a-z0-9-]+).html",
        destination: "/insights/:slug",
        permanent: true,
      },
      // Add redirects for deliberately changed article slugs below, e.g.
      // { source: "/insights/old-slug", destination: "/insights/new-slug", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
