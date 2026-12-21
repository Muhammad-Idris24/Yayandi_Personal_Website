import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { JsonLd } from "@/components/ui/JsonLd";
import { defaultSocialImage, rssAlternate } from "@/lib/seo/metadata";
import { siteGraph } from "@/lib/seo/structured-data";
import { site } from "@/lib/site";
import "./globals.css";

// Open Sans is used for all text on the site. It is self-hosted (SIL Open Font License),
// so no requests go to third-party font services.
const openSans = localFont({
  src: [
    { path: "./fonts/OpenSans-latin-wght.woff2", weight: "300 800", style: "normal" },
    { path: "./fonts/OpenSans-latin-wght-italic.woff2", weight: "300 800", style: "italic" },
  ],
  variable: "--font-open-sans",
  display: "swap",
  preload: true,
  fallback: ["system-ui", "Segoe UI", "Arial", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s — ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  // Canonical URLs are set per page (lib/seo/metadata.ts) so error pages never inherit one.
  alternates: { types: rssAlternate },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: site.locale,
    images: [defaultSocialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [defaultSocialImage],
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#252A2D",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={site.language} className={openSans.variable}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[3px] focus:bg-white focus:px-4 focus:py-3 focus:text-ink"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <SiteFooter />
        {/* Person + WebSite structured data, on every page. */}
        <JsonLd data={siteGraph()} />
      </body>
    </html>
  );
}
