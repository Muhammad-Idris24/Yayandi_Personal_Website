import { EmptyInsights } from "@/components/insights/EmptyInsights";
import { InsightCard } from "@/components/insights/InsightCard";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import type { Post } from "@/lib/content/posts";
import { insightsIntro } from "@/lib/site";

/** Home page preview of the latest published articles (never drafts). */
export function InsightsPreview({ posts }: { posts: Post[] }) {
  return (
    <section aria-labelledby="insights-heading" className="border-t border-line bg-ivory">
      <Container className="py-16 sm:py-20 lg:py-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading id="insights-heading" title={insightsIntro.heading}>
            {insightsIntro.text}
          </SectionHeading>
          {posts.length > 0 ? (
            <p className="shrink-0">
              <TextLink href="/insights">Read all insights</TextLink>
            </p>
          ) : null}
        </div>
        <div className="mt-10 md:mt-14">
          {posts.length > 0 ? (
            <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10">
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
