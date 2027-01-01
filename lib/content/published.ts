import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

/**
 * Whether a published article uses this slug.
 *
 * For code that runs on the live server (the view counter). It reads only content/posts, which
 * next.config.ts includes in that function; lib/content/posts.ts also needs the photos in public/,
 * which are not available there.
 */
export function isPublishedSlug(
  slug: string,
  dir: string = path.join(process.cwd(), "content", "posts"),
): boolean {
  return fs
    .readdirSync(/* turbopackIgnore: true */ dir)
    .filter((name) => /\.mdx?$/i.test(name) && !name.startsWith("."))
    .some((name) => {
      const raw = fs.readFileSync(path.join(/* turbopackIgnore: true */ dir, name), "utf8");
      try {
        const { data } = matter(raw);
        return data.draft === false && String(data.slug).trim() === slug;
      } catch {
        return false; // An unreadable draft; an unreadable published article fails the build.
      }
    });
}
