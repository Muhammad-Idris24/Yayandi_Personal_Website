"use client";

import { useEffect, useState } from "react";

/**
 * "128 views" in the article header. Each browser is counted once per article; a note in the
 * browser's own storage remembers that. Shows nothing until a count arrives, or if none does.
 */
export function ViewCount({ slug }: { slug: string }) {
  const [views, setViews] = useState<number | null>(null);

  useEffect(() => {
    const key = `viewed:${slug}`;
    let active = true;

    async function load() {
      let counted = false;
      try {
        counted = localStorage.getItem(key) !== null;
        // Set before the request so that a second call cannot count the same visit twice.
        if (!counted) localStorage.setItem(key, "1");
      } catch {
        // Storage is blocked: the visit still counts, but cannot be remembered.
      }
      try {
        const response = await fetch(`/api/views/${slug}`, { method: counted ? "GET" : "POST" });
        if (!response.ok) throw new Error(`View count answered ${response.status}`);
        const data = (await response.json()) as { views: number };
        if (active) setViews(data.views);
      } catch {
        // Not counted, so let the next visit try again.
        try {
          if (!counted) localStorage.removeItem(key);
        } catch {}
      }
    }

    void load();
    return () => {
      active = false;
    };
  }, [slug]);

  if (!views) return null;
  return (
    <>
      , {views.toLocaleString("en-GB")} {views === 1 ? "view" : "views"}
    </>
  );
}
