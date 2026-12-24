import type { Metadata, Viewport } from "next";
import { Inter, Manrope, Source_Serif_4 } from "next/font/google";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { JsonLd } from "@/components/ui/JsonLd";
import { defaultSocialImage, rssAlternate } from "@/lib/seo/metadata";
import { siteGraph } from "@/lib/seo/structured-data";
import { home, settings } from "@/lib/content/site";
import { site } from "@/lib/site";
import "./globals.css";

// Next.js downloads these at build time and serves them from this site, so visitors' browsers make
// no requests to third-party font services. Each is a variable font under the SIL Open Font License.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
// Articles and quotations only, so it is not preloaded on every page.
const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-source-serif",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: home.seo.title, template: `%s — ${settings.name}` },
  description: home.seo.description,
  applicationName: settings.name,
  authors: [{ name: settings.name, url: site.url }],
  creator: settings.name,
  // Canonical URLs are set per page (lib/seo/metadata.ts) so error pages never inherit one.
  alternates: { types: rssAlternate },
  openGraph: {
    type: "website",
    siteName: settings.name,
    title: home.seo.title,
    description: home.seo.description,
    locale: site.locale,
    images: [defaultSocialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: home.seo.title,
    description: home.seo.description,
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
    <html
      lang={site.language}
      className={`${inter.variable} ${manrope.variable} ${sourceSerif.variable}`}
    >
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
