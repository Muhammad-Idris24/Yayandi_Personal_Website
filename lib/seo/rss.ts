import type { Post } from "@/lib/content/posts";
import { postPath } from "@/lib/content/format";
import { insights, settings } from "@/lib/content/site";
import { site } from "@/lib/site";
import { absoluteUrl } from "./metadata";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/** RSS 2.0 feed of published articles (title, link, summary). Pass published posts only. */
export function buildRssFeed(posts: Post[]): string {
  const items = posts
    .map((post) => {
      const url = absoluteUrl(postPath(post.slug));
      return [
        "    <item>",
        `      <title>${escapeXml(post.title)}</title>`,
        `      <link>${url}</link>`,
        `      <guid isPermaLink="true">${url}</guid>`,
        `      <pubDate>${new Date(`${post.date}T00:00:00Z`).toUTCString()}</pubDate>`,
        `      <category>${escapeXml(post.category)}</category>`,
        `      <description>${escapeXml(post.excerpt)}</description>`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  const lastBuild = posts[0]
    ? `\n    <lastBuildDate>${new Date(`${posts[0].updated ?? posts[0].date}T00:00:00Z`).toUTCString()}</lastBuildDate>`
    : "";

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(`Insights — ${settings.name}`)}</title>
    <link>${absoluteUrl("/insights")}</link>
    <description>${escapeXml(insights.intro)}</description>
    <language>${site.language}</language>
    <atom:link href="${absoluteUrl("/rss.xml")}" rel="self" type="application/rss+xml" />${lastBuild}
${items}
  </channel>
</rss>
`;
}
