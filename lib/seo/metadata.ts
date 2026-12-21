import type { Metadata } from "next";
import { site } from "@/lib/site";

export function absoluteUrl(pathname = "/"): string {
  return new URL(pathname, site.url).toString();
}

export const rssAlternate = {
  "application/rss+xml": [{ url: "/rss.xml", title: `Insights — ${site.name}` }],
};

type PageMeta = {
  title: string;
  description: string;
  path: string;
  /** Use the title exactly as given instead of appending the site name. */
  absoluteTitle?: boolean;
};

/** Unique title, description, canonical URL and social cards for a standard page. */
export function pageMetadata({ title, description, path, absoluteTitle }: PageMeta): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} — ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path, types: rssAlternate },
    openGraph: {
      type: "website",
      url: path,
      title: fullTitle,
      description,
      siteName: site.name,
      locale: site.locale,
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}
