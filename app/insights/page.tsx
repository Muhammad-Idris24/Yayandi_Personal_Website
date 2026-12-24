import type { Metadata } from "next";
import { EmptyInsights } from "@/components/insights/EmptyInsights";
import { InsightsBrowser } from "@/components/insights/InsightsBrowser";
import { CallToAction } from "@/components/sections/CallToAction";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { getPublishedCategories, getPublishedPosts } from "@/lib/content/posts";
import { pageMetadata } from "@/lib/seo/metadata";
import { insights } from "@/lib/content/site";

export const metadata: Metadata = pageMetadata({
  ...insights.seo,
  path: "/insights",
});

export default function InsightsPage() {
  const posts = getPublishedPosts();
  // Only the fields the list needs are sent to the browser — never the article body.
  const cards = posts.map(
    ({ slug, title, excerpt, category, date, cover, readingMinutes, tags }) => ({
      slug,
      title,
      excerpt,
      category,
      date,
      cover,
      readingMinutes,
      tags,
    }),
  );
  return (
    <>
      <PageHeader title={insights.heading} photo={insights.photo}>
        {insights.intro}
      </PageHeader>
      <section aria-label="Articles" className="bg-white">
        <Container className="py-10 sm:py-12 lg:py-16">
          {cards.length > 0 ? (
            <InsightsBrowser posts={cards} categories={getPublishedCategories(posts)} />
          ) : (
            <EmptyInsights />
          )}
        </Container>
      </section>
      <CallToAction />
    </>
  );
}
