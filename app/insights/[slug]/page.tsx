import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleContents } from "@/components/insights/ArticleContents";
import { ArticleHeader } from "@/components/insights/ArticleHeader";
import { AuthorNote } from "@/components/insights/AuthorNote";
import { InsightCard } from "@/components/insights/InsightCard";
import { ShareLinks } from "@/components/insights/ShareLinks";
import { CallToAction } from "@/components/sections/CallToAction";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/ui/JsonLd";
import { renderMarkdown } from "@/lib/content/markdown";
import {
  getPublishedPost,
  getPublishedPosts,
  getRelatedPosts,
  postPath,
} from "@/lib/content/posts";
import { absoluteUrl, defaultSocialImage, rssAlternate } from "@/lib/seo/metadata";
import { articleGraph } from "@/lib/seo/structured-data";
import { settings } from "@/lib/content/site";
import { site } from "@/lib/site";

type Params = { slug: string };

// Only published articles get a route. Drafts and unknown slugs return the not-found page.
export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return getPublishedPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPublishedPost(slug);
  if (!post) return { title: "Article not found", robots: { index: false, follow: false } };
  const path = postPath(post.slug);
  return {
    title: post.seoTitle,
    description: post.seoDescription,
    alternates: { canonical: path, types: rssAlternate },
    authors: [{ name: post.author, url: absoluteUrl("/about") }],
    openGraph: {
      type: "article",
      url: path,
      title: post.seoTitle,
      description: post.seoDescription,
      siteName: settings.name,
      locale: site.locale,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [post.author],
      section: post.category,
      tags: post.tags,
      images: post.cover
        ? [
            {
              url: post.cover.src,
              width: post.cover.width,
              height: post.cover.height,
              alt: post.cover.alt || post.title,
            },
          ]
        : [defaultSocialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: post.seoTitle,
      description: post.seoDescription,
      images: post.cover ? [post.cover.src] : [defaultSocialImage],
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = getPublishedPost(slug);
  if (!post) notFound();

  const { html, toc } = await renderMarkdown(post.body);
  const related = getRelatedPosts(post, getPublishedPosts());
  const sections = toc.filter((item) => item.level === 2);
  const showContents = sections.length >= 3;

  return (
    <>
      <JsonLd data={articleGraph(post)} />
      <article>
        <ArticleHeader post={post} />

        <div className="bg-white">
          <Container className="justify-center gap-x-12 pb-12 pt-8 sm:pt-10 lg:grid lg:grid-cols-[14rem_minmax(0,42rem)] lg:pb-16 lg:pt-14 xl:grid-cols-[15rem_minmax(0,42rem)_15rem]">
            <div className="hidden lg:block">
              {showContents ? (
                <div className="no-print sticky top-28">
                  <ArticleContents items={sections} />
                </div>
              ) : null}
            </div>
            <div className="mx-auto w-full max-w-[42rem]">
              {showContents ? (
                <details className="no-print mb-8 border-y border-line lg:hidden">
                  <summary className="min-h-12 cursor-pointer py-3 font-medium">
                    In this article
                  </summary>
                  <ol className="pb-3">
                    {sections.map((item) => (
                      <li key={item.id}>
                        <a href={`#${item.id}`} className="link inline-flex min-h-11 items-center">
                          {item.text}
                        </a>
                      </li>
                    ))}
                  </ol>
                </details>
              ) : null}
              <div className="prose-article" dangerouslySetInnerHTML={{ __html: html }} />

              <footer className="mt-10 border-t border-line pt-6">
                {post.tags.length > 0 ? (
                  <div>
                    <h2 className="font-sans text-sm font-medium text-grey">Topics</h2>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {post.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-[3px] border border-line px-3 py-1.5 text-[0.9375rem]"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                {post.author === settings.name ? <AuthorNote /> : null}
                <p className="mt-6 text-[0.9375rem] text-grey">
                  The views expressed in this article are the author’s own.
                </p>
                <ShareLinks title={post.title} url={absoluteUrl(postPath(post.slug))} />
                <p className="mt-8">
                  <Link
                    href="/insights"
                    className="link inline-flex min-h-11 items-center font-medium"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 20 20"
                      className="mr-2 size-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M17 10H4M9 5l-5 5 5 5" />
                    </svg>
                    Back to Insights
                  </Link>
                </p>
              </footer>
            </div>
          </Container>
        </div>
      </article>

      {related.length > 0 ? (
        <section aria-labelledby="related-heading" className="border-t border-line bg-ivory">
          <Container className="py-10 sm:py-12">
            <h2 id="related-heading" className="display-md">
              Related reading
            </h2>
            <ul className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {related.map((item) => (
                <li key={item.slug}>
                  <InsightCard post={item} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      <CallToAction />
    </>
  );
}
