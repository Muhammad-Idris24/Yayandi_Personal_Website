import Link from "next/link";
import { OptimisedImage } from "@/components/ui/OptimisedImage";
import { formatDate, postPath, type CardPost } from "@/lib/content/format";

/** Article summary. The whole card is one link target via the title's stretched hit area. */
export function InsightCard({
  post,
  headingLevel = "h3",
}: {
  post: CardPost;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <article className="group relative flex h-full flex-col border-t border-ink/80 pt-6">
      {post.cover ? (
        <div className="mb-6 aspect-[3/2] overflow-hidden rounded-[3px] bg-line">
          <OptimisedImage
            src={post.cover.src}
            alt=""
            width={post.cover.width}
            height={post.cover.height}
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
            className="h-full w-full object-cover"
          />
        </div>
      ) : null}
      <p className="text-[0.9375rem] font-medium text-forest">{post.category}</p>
      <Heading className="display-sm mt-3">
        <Link
          href={postPath(post.slug)}
          className="after:absolute after:inset-0 after:content-[''] group-hover:text-forest"
        >
          {post.title}
        </Link>
      </Heading>
      <p className="justified mt-3 text-[#3d4245]">{post.excerpt}</p>
      <p className="mt-auto pt-6 text-[0.9375rem] text-grey">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <span aria-hidden="true"> / </span>
        <span>{post.readingMinutes} min read</span>
      </p>
    </article>
  );
}
