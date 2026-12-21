import type { Metadata } from "next";
import { site } from "@/lib/site";

export function absoluteUrl(pathname = "/"): string {
  return new URL(pathname, site.url).toString();
}

export const rssAlternate = {
  "application/rss+xml": [{ url: "/rss.xml", title: `Insights — ${site.name}` }],
};

/**
 * The 1200 × 630 sharing card shown by LinkedIn, WhatsApp, Facebook, Slack, X and others.
 * The file is public/images/social-card.jpg; its design source is scripts/social-card/card.html.
 */
export const defaultSocialImage = {
  url: "/images/social-card.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Mohammed Bayero Yayandi — Founder and CEO of YandyTech Community, Founder and Chairman of Navis Green Ltd. Building technology ecosystems that expand opportunity.",
};

type PageMeta = {
  title: string;
  description: string;
  path: string;
  /** Use the title exactly as given instead of appending the site name. */
  absoluteTitle?: boolean;
  /** Open Graph type. "profile" is used for the About page. */
  type?: "website" | "profile";
};

/**
 * Unique title, search description, canonical URL and social cards for a standard page.
 *
 * Every page carries the default sharing card; articles with a featured image use that instead.
 */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle,
  type = "website",
}: PageMeta): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} — ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path, types: rssAlternate },
    openGraph: {
      ...(type === "profile"
        ? { type: "profile" as const, firstName: "Mohammed Bayero", lastName: "Yayandi" }
        : { type: "website" as const }),
      url: path,
      title: fullTitle,
      description,
      siteName: site.name,
      locale: site.locale,
      images: [defaultSocialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [defaultSocialImage],
    },
  };
}
