"use client";

import { useMemo, useState } from "react";
import type { CardPost } from "@/lib/content/format";
import { InsightCard } from "./InsightCard";
import { InsightFeature } from "./InsightFeature";

type BrowserPost = CardPost & { tags: string[] };

/**
 * Article list with a category filter and a search box.
 * All articles are in the server-rendered HTML; filtering only hides some of them.
 */
export function InsightsBrowser({
  posts,
  categories,
}: {
  posts: BrowserPost[];
  categories: string[];
}) {
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");
  const showControls = posts.length > 3 || categories.length > 1;

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return posts.filter((post) => {
      if (category !== "All" && post.category !== category) return false;
      if (!needle) return true;
      return [post.title, post.excerpt, post.category, ...post.tags]
        .join(" ")
        .toLowerCase()
        .includes(needle);
    });
  }, [posts, category, query]);

  // The newest article leads the page, unless the reader is filtering or searching.
  const browsing = category === "All" && query.trim() === "";
  const [first, ...others] = visible;
  const feature = browsing ? first : undefined;
  const cards = feature ? others : visible;

  return (
    <div>
      {showControls ? (
        <div className="mb-10 flex flex-col gap-5 lg:mb-14 lg:flex-row lg:items-center lg:justify-between">
          <fieldset>
            <legend className="sr-only">Filter articles by category</legend>
            <div className="-mx-1 flex flex-wrap gap-2 px-1">
              {["All", ...categories].map((name) => {
                const selected = category === name;
                return (
                  <button
                    key={name}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setCategory(name)}
                    className={`min-h-11 rounded-[3px] border px-4 text-[0.9375rem] transition-colors duration-150 ${
                      selected
                        ? "border-ash bg-ash font-medium text-white"
                        : "border-ink/30 text-ink hover:border-ink"
                    }`}
                  >
                    {name}
                  </button>
                );
              })}
            </div>
          </fieldset>
          <div className="w-full lg:w-72">
            <label htmlFor="insights-search" className="sr-only">
              Search articles
            </label>
            <input
              id="insights-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search articles"
              autoComplete="off"
              className="min-h-11 w-full rounded-[3px] border border-ink/30 bg-white px-4 text-base placeholder:text-grey hover:border-ink"
            />
          </div>
        </div>
      ) : null}

      <p className="sr-only" role="status">
        {visible.length} {visible.length === 1 ? "article" : "articles"} shown
      </p>

      {feature ? <InsightFeature post={feature} headingLevel="h2" /> : null}

      {cards.length > 0 ? (
        <ul
          className={`${feature ? "mt-12 lg:mt-16 " : ""}grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-10`}
        >
          {cards.map((post) => (
            <li key={post.slug}>
              <InsightCard post={post} headingLevel="h2" />
            </li>
          ))}
        </ul>
      ) : null}

      {visible.length === 0 ? (
        <div className="border-t border-ink/80 pt-6">
          <p className="display-sm">No articles match that search.</p>
          <p className="mt-3 text-[#3d4245]">Try a different word, or show every category.</p>
          <button
            type="button"
            onClick={() => {
              setCategory("All");
              setQuery("");
            }}
            className="link mt-4 min-h-11 font-medium"
          >
            Show all articles
          </button>
        </div>
      ) : null}
    </div>
  );
}
