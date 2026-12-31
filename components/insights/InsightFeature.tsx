import Link from "next/link";
import { OptimisedImage } from "@/components/ui/OptimisedImage";
import { formatDate, postPath, type CardPost } from "@/lib/content/format";

/** The newest article, shown large. The whole block is one link target, as in InsightCard. */
export function InsightFeature({
  post,
  headingLevel = "h3",
}: {
  post: CardPost;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <article className="group relative grid gap-6 md:grid-cols-12 md:items-center md:gap-10 lg:gap-14">
      {post.cover ? (
        <div className="aspect-[4/3] overflow-hidden rounded-[3px] bg-line md:col-span-6">
          <OptimisedImage
            src={post.cover.src}
            alt=""
            width={post.cover.width}
            height={post.cover.height}
            sizes="(min-width: 768px) 46vw, 92vw"
            position="50% 45%"
            className="h-full w-full object-cover"
          />
        </div>
      ) : null}
      <div className={post.cover ? "md:col-span-6" : "md:col-span-9"}>
        <p className="font-medium text-forest">{post.category}</p>
        <Heading className="display-lg mt-3">
          <Link
            href={postPath(post.slug)}
            className="after:absolute after:inset-0 after:content-[''] group-hover:text-forest"
          >
            {post.title}
          </Link>
        </Heading>
        <p className="article-standfirst justified mt-4">{post.excerpt}</p>
        <p className="mt-5 text-[0.9375rem] text-grey">
          <time dateTime={post.date}>{formatDate(post.date)}</time>, {post.readingMinutes} min read
        </p>
        <p aria-hidden="true" className="link mt-4 font-medium">
          Read the article
        </p>
      </div>
    </article>
  );
}
