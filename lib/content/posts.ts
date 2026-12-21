import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { imageSize } from "image-size";
import { categories, site } from "@/lib/site";
import type { PostImage } from "./format";

/**
 * Article content layer.
 *
 * Articles are Markdown files with YAML front matter in content/posts, edited through
 * Pages CMS and committed to Git. This module reads, validates and filters them.
 *
 * Publishing rule (see docs/DECISIONS.md, ADR-004): an article is public ONLY when its
 * front matter contains `draft: false`. A missing or non-boolean `draft` is treated as draft.
 */

export const POSTS_DIR = path.join(process.cwd(), "content", "posts");
export const PUBLIC_DIR = path.join(process.cwd(), "public");

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
/** Images must live in the repository: public/uploads (CMS) or public/images (developer). */
const LOCAL_IMAGE_PATTERN =
  /^\/(?:uploads|images)\/[A-Za-z0-9][A-Za-z0-9._\-/ %()]*\.(?:jpe?g|png|webp|avif|gif)$/i;

export type { CardPost, PostImage } from "./format";

export type Post = {
  slug: string;
  title: string;
  date: string;
  updated?: string;
  excerpt: string;
  category: string;
  tags: string[];
  draft: boolean;
  author: string;
  seoTitle: string;
  seoDescription: string;
  cover?: PostImage;
  /** Raw Markdown body. */
  body: string;
  readingMinutes: number;
  sourceFile: string;
};

export class ContentError extends Error {
  constructor(
    public file: string,
    public field: string,
    message: string,
  ) {
    super(`Invalid article "${file}" — field "${field}": ${message}`);
    this.name = "ContentError";
  }
}

function asTrimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

/** Accepts "2026-12-21", "2026-12-21T09:00", or a YAML date; returns "YYYY-MM-DD" or "". */
export function normaliseDate(value: unknown): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  if (typeof value === "string") {
    const day = value.trim().slice(0, 10);
    if (DATE_PATTERN.test(day)) {
      const parsed = new Date(`${day}T00:00:00Z`);
      if (!Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === day) return day;
    }
  }
  return "";
}

export function isSafeSlug(slug: string): boolean {
  return slug.length <= 120 && SLUG_PATTERN.test(slug);
}

/** True for a repository-hosted image path with no traversal. */
export function isLocalImagePath(src: string): boolean {
  return LOCAL_IMAGE_PATTERN.test(src) && !src.includes("..") && !src.includes("//");
}

/** Reads width/height for a local image under /public. Returns null if missing or unreadable. */
export function readLocalImageSize(
  src: string,
  publicDir: string = PUBLIC_DIR,
): { width: number; height: number } | null {
  if (!isLocalImagePath(src)) return null;
  let decoded: string;
  try {
    decoded = decodeURIComponent(src);
  } catch {
    return null;
  }
  const absolute = path.join(/* turbopackIgnore: true */ publicDir, decoded);
  if (!absolute.startsWith(publicDir + path.sep)) return null;
  try {
    const { width, height } = imageSize(fs.readFileSync(/* turbopackIgnore: true */ absolute));
    if (!width || !height) return null;
    return { width, height };
  } catch {
    return null;
  }
}

export function estimateReadingMinutes(markdown: string): number {
  const words = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#>*_`~\[\]()!-]/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

/**
 * Parses and validates one article file. Throws ContentError naming the file and field.
 */
export function parsePost(raw: string, file: string, publicDir: string = PUBLIC_DIR): Post {
  let parsed: matter.GrayMatterFile<string>;
  try {
    parsed = matter(raw);
  } catch (error) {
    throw new ContentError(
      file,
      "front matter",
      `the YAML block at the top of the file could not be read (${(error as Error).message})`,
    );
  }
  const data = parsed.data as Record<string, unknown>;

  const title = asTrimmedString(data.title);
  if (!title) throw new ContentError(file, "title", "a title is required");

  const slug = asTrimmedString(data.slug);
  if (!slug) throw new ContentError(file, "slug", "a slug is required");
  if (!isSafeSlug(slug)) {
    throw new ContentError(
      file,
      "slug",
      `"${slug}" is not URL-safe; use lowercase letters, numbers and single hyphens only`,
    );
  }

  const date = normaliseDate(data.date);
  if (!date) {
    throw new ContentError(file, "date", "a valid publication date (YYYY-MM-DD) is required");
  }

  const excerpt = asTrimmedString(data.excerpt);
  if (!excerpt) throw new ContentError(file, "excerpt", "an article summary is required");

  const category = asTrimmedString(data.category);
  if (!category) throw new ContentError(file, "category", "a category is required");

  if (data.draft !== undefined && data.draft !== null && typeof data.draft !== "boolean") {
    throw new ContentError(file, "draft", "must be true or false");
  }
  // Safest default: anything not explicitly `draft: false` stays hidden.
  const draft = data.draft !== false;

  let tags: string[] = [];
  if (Array.isArray(data.tags)) {
    tags = [...new Set(data.tags.map(asTrimmedString).filter(Boolean))];
  } else if (data.tags !== undefined && data.tags !== null && data.tags !== "") {
    throw new ContentError(file, "tags", "must be a list of short text labels");
  }

  const updatedRaw = data.updated;
  let updated: string | undefined;
  if (updatedRaw !== undefined && updatedRaw !== null && updatedRaw !== "") {
    const normalised = normaliseDate(updatedRaw);
    if (!normalised) throw new ContentError(file, "updated", "must be a valid date (YYYY-MM-DD)");
    // Only meaningful when later than the publication date.
    if (normalised > date) updated = normalised;
  }

  let cover: PostImage | undefined;
  const coverSrc = asTrimmedString(data.cover);
  if (coverSrc) {
    if (!isLocalImagePath(coverSrc)) {
      throw new ContentError(
        file,
        "cover",
        `"${coverSrc}" must be an image uploaded through the CMS (a path starting with /uploads/)`,
      );
    }
    const size = readLocalImageSize(coverSrc, publicDir);
    if (size) {
      cover = { src: coverSrc, ...size, alt: asTrimmedString(data.cover_alt) };
    } else {
      // A missing file should not take the whole site down; the article renders without a cover.
      console.warn(
        `[content] ${file}: cover image "${coverSrc}" was not found in /public; skipping it.`,
      );
    }
  }

  const body = parsed.content.trim();

  return {
    slug,
    title,
    date,
    updated,
    excerpt,
    category,
    tags,
    draft,
    author: asTrimmedString(data.author) || site.name,
    seoTitle: asTrimmedString(data.seo_title) || title,
    seoDescription: asTrimmedString(data.seo_description) || excerpt,
    cover,
    body,
    readingMinutes: estimateReadingMinutes(body),
    sourceFile: file,
  };
}

export type LoadOptions = { dir?: string; publicDir?: string };

/**
 * Loads every article (drafts included). For internal use and tests only —
 * public pages must call getPublishedPosts().
 *
 * - A published article (`draft: false`) with invalid metadata fails the build with a clear error.
 * - An invalid draft is skipped with a warning so unfinished work can never break the live site.
 */
// All pages are generated at build time, so these reads never run on a live server.
// The turbopackIgnore comments tell the bundler not to trace the whole project for them.
export function loadAllPosts(options: LoadOptions = {}): Post[] {
  const dir = options.dir ?? POSTS_DIR;
  const publicDir = options.publicDir ?? PUBLIC_DIR;
  if (!fs.existsSync(/* turbopackIgnore: true */ dir)) return [];

  const files = fs
    .readdirSync(/* turbopackIgnore: true */ dir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && /\.mdx?$/i.test(entry.name) && !entry.name.startsWith("."))
    .map((entry) => entry.name)
    .sort();

  const posts: Post[] = [];
  for (const file of files) {
    const raw = fs.readFileSync(path.join(/* turbopackIgnore: true */ dir, file), "utf8");
    try {
      posts.push(parsePost(raw, file, publicDir));
    } catch (error) {
      if (error instanceof ContentError && !/^\s*draft:\s*false\s*$/m.test(frontMatterOf(raw))) {
        console.warn(`[content] Skipping draft with a problem. ${error.message}`);
        continue;
      }
      throw error;
    }
  }

  const seen = new Map<string, string>();
  for (const post of posts.filter((p) => !p.draft)) {
    const existing = seen.get(post.slug);
    if (existing) {
      throw new ContentError(
        post.sourceFile,
        "slug",
        `"${post.slug}" is already used by ${existing}; published slugs must be unique`,
      );
    }
    seen.set(post.slug, post.sourceFile);
  }

  return posts.sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title, "en"));
}

function frontMatterOf(raw: string): string {
  const match = /^---\r?\n([\s\S]*?)\r?\n---/.exec(raw);
  return match?.[1] ?? "";
}

/** The only list public pages, the sitemap and the RSS feed may use. */
export function getPublishedPosts(options: LoadOptions = {}): Post[] {
  return loadAllPosts(options).filter((post) => !post.draft);
}

/** Looks up a published article. Drafts and unknown or unsafe slugs return undefined. */
export function getPublishedPost(slug: string, options: LoadOptions = {}): Post | undefined {
  if (!isSafeSlug(slug)) return undefined;
  return getPublishedPosts(options).find((post) => post.slug === slug);
}

export function getRelatedPosts(post: Post, all: Post[], limit = 2): Post[] {
  return all
    .filter((other) => other.slug !== post.slug)
    .map((other) => ({
      other,
      score:
        (other.category === post.category ? 2 : 0) +
        other.tags.filter((tag) => post.tags.includes(tag)).length,
    }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || b.other.date.localeCompare(a.other.date))
    .slice(0, limit)
    .map((entry) => entry.other);
}

export function getPublishedCategories(posts: Post[]): string[] {
  const used = new Set(posts.map((post) => post.category));
  const known = categories.filter((category) => used.has(category)) as string[];
  const extra = [...used].filter((category) => !known.includes(category)).sort();
  return [...known, ...extra];
}

export { formatDate, postPath } from "./format";
