/**
 * Technical constants. This file is safe to import from client components.
 *
 * The text and photographs of every page are edited in Pages CMS and live in content/site/*.json,
 * read through lib/content/site.ts.
 */

export const site = {
  url: "https://yayandi.com",
  locale: "en_GB",
  language: "en-GB",
} as const;

/**
 * Approved article categories. Keep in sync with the `category` select in .pages.yml.
 * Add "Community Resilience" to both places when the first relevant article is published.
 */
export const categories = [
  "Technology & Innovation",
  "Economic Inclusion",
  "Leadership & Development",
] as const;

export function hostnameOf(url: string): string {
  return new URL(url).hostname.replace(/^www\./, "");
}
