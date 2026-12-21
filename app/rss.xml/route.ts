import { getPublishedPosts } from "@/lib/content/posts";
import { buildRssFeed } from "@/lib/seo/rss";

export const dynamic = "force-static";

export function GET() {
  return new Response(buildRssFeed(getPublishedPosts()), {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
