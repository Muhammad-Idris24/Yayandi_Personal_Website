/**
 * Browser-safe article helpers and types. This file must not import Node.js modules,
 * because client components (the Insights filter) use it.
 */

export type PostImage = { src: string; width: number; height: number; alt: string };

/** The fields an article card needs. Deliberately excludes the article body. */
export type CardPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  cover?: PostImage;
  readingMinutes: number;
};

export function formatDate(isoDay: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${isoDay}T00:00:00Z`));
}

/** Canonical article path. Extensionless — see docs/DECISIONS.md, ADR-005. */
export function postPath(slug: string): string {
  return `/insights/${slug}`;
}
