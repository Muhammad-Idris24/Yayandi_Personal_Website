import type { MetadataRoute } from "next";
import { getPublishedPosts, postPath } from "@/lib/content/posts";
import { absoluteUrl } from "@/lib/seo/metadata";

/** Canonical public pages and published articles only. Drafts are never listed. */
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPublishedPosts();
  const latest = posts[0]?.updated ?? posts[0]?.date;
  const pages: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), changeFrequency: "monthly", priority: 1 },
    { url: absoluteUrl("/about"), changeFrequency: "yearly", priority: 0.8 },
    { url: absoluteUrl("/work"), changeFrequency: "yearly", priority: 0.8 },
    { url: absoluteUrl("/speaking"), changeFrequency: "monthly", priority: 0.8 },
    {
      url: absoluteUrl("/insights"),
      changeFrequency: "weekly",
      priority: 0.9,
      ...(latest ? { lastModified: latest } : {}),
    },
    { url: absoluteUrl("/contact"), changeFrequency: "yearly", priority: 0.6 },
    { url: absoluteUrl("/privacy"), changeFrequency: "yearly", priority: 0.2 },
  ];
  const articles: MetadataRoute.Sitemap = posts.map((post) => ({
    url: absoluteUrl(postPath(post.slug)),
    lastModified: post.updated ?? post.date,
    changeFrequency: "yearly",
    priority: 0.7,
  }));
  return [...pages, ...articles];
}
