"use client";

import { useEffect, useState } from "react";
import type { TocItem } from "@/lib/content/markdown";

/** Contents list beside an article on wide screens. Marks the section being read. */
export function ArticleContents({ items }: { items: TocItem[] }) {
  const [current, setCurrent] = useState<string>();

  useEffect(() => {
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((element) => element !== null);
    let frame = 0;
    const update = () => {
      frame = 0;
      // The section being read is the last one whose heading has passed the upper third.
      const line = window.innerHeight / 3;
      setCurrent(headings.findLast((heading) => heading.getBoundingClientRect().top < line)?.id);
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [items]);

  return (
    <nav aria-labelledby="contents-heading">
      <h2 id="contents-heading" className="font-sans text-[0.9375rem] font-medium text-ink">
        In this article
      </h2>
      <ol className="mt-3 border-l border-line">
        {items.map((item) => {
          const active = item.id === current;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active ? "location" : undefined}
                className={`-ml-px block border-l-2 py-2 pl-4 text-[0.9375rem] leading-snug transition-colors duration-150 ${
                  active
                    ? "border-forest font-medium text-forest"
                    : "border-transparent text-grey hover:text-ink"
                }`}
              >
                {item.text}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
