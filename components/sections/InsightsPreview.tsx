import { EmptyInsights } from "@/components/insights/EmptyInsights";
import { InsightCard } from "@/components/insights/InsightCard";
import { InsightFeature } from "@/components/insights/InsightFeature";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import type { Post } from "@/lib/content/posts";
import { insights } from "@/lib/content/site";

/** Home page preview of the latest published articles (never drafts). */
export function InsightsPreview({ posts }: { posts: Post[] }) {
  return (
    <section aria-labelledby="insights-heading" className="border-t border-line bg-ivory">
      <Container className="py-10 sm:py-12 lg:py-16">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading id="insights-heading" title={insights.heading}>
            {insights.intro}
          </SectionHeading>
          {posts.length > 0 ? (
            <p className="shrink-0">
              <TextLink href="/insights" className="-my-2.5 inline-block py-2.5">
                {insights.readAllLabel}
              </TextLink>
            </p>
          ) : null}
        </div>
        <div className="mt-6 md:mt-8">
          {posts.length === 1 && posts[0] ? (
            <InsightFeature post={posts[0]} />
          ) : posts.length > 0 ? (
            <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10">
              {posts.slice(0, 3).map((post) => (
                <li key={post.slug}>
                  <InsightCard post={post} />
                </li>
              ))}
            </ul>
          ) : (
            <EmptyInsights />
          )}
        </div>
      </Container>
    </section>
  );
}
