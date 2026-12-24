import type { Metadata } from "next";
import { readLocalImageSize } from "@/lib/content/images";
import { settings } from "@/lib/content/site";
import { site } from "@/lib/site";

export function absoluteUrl(pathname = "/"): string {
  return new URL(pathname, site.url).toString();
}

export const rssAlternate = {
  "application/rss+xml": [{ url: "/rss.xml", title: `Insights — ${settings.name}` }],
};

/**
 * The 1200 × 630 sharing card shown by LinkedIn, WhatsApp, Facebook, Slack, X and others.
 * Chosen in Site Settings in the CMS. The design source of the original is scripts/social-card/.
 */
export const defaultSocialImage = {
  url: settings.shareImage.src,
  ...readLocalImageSize(settings.shareImage.src)!,
  type: `image/${settings.shareImage.src.split(".").pop()!.toLowerCase().replace("jpg", "jpeg")}`,
  alt: settings.shareImage.alt,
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
  const fullTitle = absoluteTitle ? title : `${title} — ${settings.name}`;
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
      siteName: settings.name,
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
