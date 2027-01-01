import Link from "next/link";
import { AuthorPhoto } from "@/components/insights/AuthorNote";
import { ViewCount } from "@/components/insights/ViewCount";
import { Container } from "@/components/ui/Container";
import { OptimisedImage } from "@/components/ui/OptimisedImage";
import { formatDate, type Post } from "@/lib/content/posts";
import { settings } from "@/lib/content/site";

/**
 * Article opening. A square or portrait cover stands beside the title; a landscape cover runs
 * under it. Neither is cropped hard, so people in the photo are not cut off.
 */
export function ArticleHeader({ post }: { post: Post }) {
  const { cover } = post;
  const beside = cover !== undefined && cover.width / cover.height < 1.3;
  return (
    <header className="border-b border-line bg-ivory">
      <Container className="pb-8 pt-5 sm:pb-10 lg:pb-12 lg:pt-6">
        <nav aria-label="Breadcrumb" className="text-[0.9375rem]">
          <Link href="/insights" className="link inline-flex min-h-11 items-center">
            All insights
          </Link>
        </nav>

        <div
          className={
            beside
              ? "mt-3 grid gap-8 md:grid-cols-12 md:items-center md:gap-10 lg:gap-14"
              : "mt-3 lg:mt-5"
          }
        >
          <div className={beside ? "md:col-span-7" : "max-w-[52rem]"}>
            <p className="font-medium text-forest">{post.category}</p>
            <h1 className="article-title mt-3">{post.title}</h1>
            <p className="article-standfirst justified mt-5 max-w-[38rem]">{post.excerpt}</p>
            <div className="mt-7 flex items-center gap-3.5 text-[0.9375rem] leading-snug">
              {post.author === settings.name ? <AuthorPhoto className="size-12" /> : null}
              <div>
                <p className="font-medium">{post.author}</p>
                <p className="mt-0.5 text-grey">
                  <time dateTime={post.date}>{formatDate(post.date)}</time>, {post.readingMinutes}{" "}
                  min read
                  <ViewCount slug={post.slug} />
                </p>
                {post.updated ? (
                  <p className="mt-0.5 text-grey">
                    Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
                  </p>
                ) : null}
              </div>
            </div>
          </div>

          {cover ? (
            <div
              className={`overflow-hidden rounded-[3px] bg-line ${
                beside
                  ? "aspect-square md:col-span-5 lg:max-h-[34rem] lg:w-full"
                  : "mt-8 aspect-[3/2] lg:mt-10 lg:aspect-[2/1]"
              }`}
            >
              <OptimisedImage
                src={cover.src}
                alt={cover.alt}
                width={cover.width}
                height={cover.height}
                sizes={beside ? "(min-width: 768px) 38vw, 92vw" : "(min-width: 1280px) 74rem, 92vw"}
                priority
                position="50% 40%"
                className="h-full w-full object-cover"
              />
            </div>
          ) : null}
        </div>
      </Container>
    </header>
  );
}
