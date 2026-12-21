import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { formatDate, type Post } from "@/lib/content/posts";

export function ArticleHeader({ post }: { post: Post }) {
  return (
    <header className="bg-ivory">
      <Container className="max-w-[64rem] pb-10 pt-8 sm:pb-14 sm:pt-12 lg:pt-16">
        <nav aria-label="Breadcrumb" className="text-[0.9375rem] text-grey">
          <ol className="flex flex-wrap items-center gap-x-2">
            <li>
              <Link
                href="/"
                className="inline-flex min-h-9 items-center hover:text-ink hover:underline"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                href="/insights"
                className="inline-flex min-h-9 items-center hover:text-ink hover:underline"
              >
                Insights
              </Link>
            </li>
          </ol>
        </nav>

        <p className="mt-8 font-medium text-forest sm:mt-10">{post.category}</p>
        <h1 className="display-lg mt-4 max-w-[22ch]">{post.title}</h1>
        <p className="lead mt-6 max-w-[42rem] text-[#3d4245]">{post.excerpt}</p>

        <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-5 text-[0.9375rem]">
          <div>
            <dt className="text-grey">Written by</dt>
            <dd className="font-medium">
              <Link href="/about" className="hover:underline">
                {post.author}
              </Link>
            </dd>
          </div>
          <div>
            <dt className="text-grey">Published</dt>
            <dd className="font-medium">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </dd>
          </div>
          {post.updated ? (
            <div>
              <dt className="text-grey">Updated</dt>
              <dd className="font-medium">
                <time dateTime={post.updated}>{formatDate(post.updated)}</time>
              </dd>
            </div>
          ) : null}
          <div>
            <dt className="text-grey">Reading time</dt>
            <dd className="font-medium">{post.readingMinutes} min</dd>
          </div>
        </dl>
      </Container>
    </header>
  );
}
