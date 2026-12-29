import path from "node:path";
import { describe, expect, it, vi } from "vitest";
import { renderMarkdown } from "@/lib/content/markdown";
import {
  ContentError,
  getPublishedPost,
  getPublishedPosts,
  getRelatedPosts,
  isLocalImagePath,
  isSafeSlug,
  loadAllPosts,
  normaliseDate,
  parsePost,
} from "@/lib/content/posts";
import { buildRssFeed } from "@/lib/seo/rss";

const fixtures = path.join(__dirname, "fixtures");
const options = { dir: path.join(fixtures, "posts"), publicDir: path.join(fixtures, "public") };

function quiet<T>(run: () => T): T {
  const spy = vi.spyOn(console, "warn").mockImplementation(() => {});
  try {
    return run();
  } finally {
    spy.mockRestore();
  }
}

describe("draft and publish rules", () => {
  it("lists only articles with draft: false, newest first", () => {
    const slugs = quiet(() => getPublishedPosts(options)).map((post) => post.slug);
    expect(slugs).toEqual(["fixture-published", "fixture-missing-cover", "fixture-older"]);
  });

  it("treats a missing draft field as draft", () => {
    const all = quiet(() => loadAllPosts(options));
    expect(all.find((post) => post.slug === "fixture-no-draft-field")?.draft).toBe(true);
  });

  it("returns nothing for draft, unknown or unsafe slugs", () => {
    quiet(() => {
      expect(getPublishedPost("fixture-draft", options)).toBeUndefined();
      expect(getPublishedPost("fixture-no-draft-field", options)).toBeUndefined();
      expect(getPublishedPost("does-not-exist", options)).toBeUndefined();
      expect(getPublishedPost("../../package", options)).toBeUndefined();
      expect(getPublishedPost("fixture-published", options)?.title).toContain("published");
    });
  });

  it("skips an unfinished draft with invalid metadata instead of failing", () => {
    const all = quiet(() => loadAllPosts(options));
    expect(all.some((post) => post.sourceFile === "broken-draft.md")).toBe(false);
  });

  it("keeps drafts out of the RSS feed", () => {
    const feed = buildRssFeed(quiet(() => getPublishedPosts(options)));
    expect(feed).toContain("/insights/fixture-published");
    expect(feed).not.toContain("fixture-draft");
    expect(feed).not.toContain("fixture-no-draft-field");
  });
});

describe("validation", () => {
  it("fails with the file and field when a published article is invalid", () => {
    expect(() =>
      loadAllPosts({ ...options, dir: path.join(fixtures, "invalid-published") }),
    ).toThrow(/bad\.md.*field "date"/);
  });

  it("rejects duplicate published slugs", () => {
    expect(() => loadAllPosts({ ...options, dir: path.join(fixtures, "duplicate-slugs") })).toThrow(
      /already used/,
    );
  });

  it("names the missing field", () => {
    const raw = `---\ntitle: "T"\nslug: "t"\ndate: "2026-01-01"\ncategory: "X"\ndraft: false\n---\nBody`;
    expect(() => parsePost(raw, "x.md")).toThrow(ContentError);
    expect(() => parsePost(raw, "x.md")).toThrow(/excerpt/);
  });

  it("rejects remote or unsafe cover paths", () => {
    const make = (cover: string) =>
      `---\ntitle: "T"\nslug: "t"\ndate: "2026-01-01"\nexcerpt: "E"\ncategory: "X"\ncover: "${cover}"\ndraft: false\n---\nBody`;
    expect(() => parsePost(make("https://example.org/a.png"), "x.md")).toThrow(/cover/);
    expect(() => parsePost(make("/uploads/../../etc/passwd.png"), "x.md")).toThrow(/cover/);
  });

  it("returns an empty list when the posts folder is missing or empty", () => {
    expect(getPublishedPosts({ dir: path.join(fixtures, "nope") })).toEqual([]);
    expect(getPublishedPosts({ dir: path.join(fixtures, "empty") })).toEqual([]);
  });
});

describe("normalisation", () => {
  it("normalises dates", () => {
    expect(normaliseDate("2026-12-21")).toBe("2026-12-21");
    expect(normaliseDate("2026-12-21T09:30")).toBe("2026-12-21");
    expect(normaliseDate(new Date("2026-12-21T00:00:00Z"))).toBe("2026-12-21");
    expect(normaliseDate("2026-02-31")).toBe("");
    expect(normaliseDate("21/12/2026")).toBe("");
    expect(normaliseDate(undefined)).toBe("");
  });

  it("accepts only URL-safe slugs", () => {
    expect(isSafeSlug("beyond-the-certificate")).toBe(true);
    for (const bad of ["", "Has-Caps", "a--b", "-a", "a/b", "../a", "a.html", "a b"]) {
      expect(isSafeSlug(bad)).toBe(false);
    }
  });

  it("accepts only repository image paths", () => {
    expect(isLocalImagePath("/uploads/photo-1.webp")).toBe(true);
    expect(isLocalImagePath("/images/portrait.jpg")).toBe(true);
    expect(isLocalImagePath("//evil.example/x.png")).toBe(false);
    expect(isLocalImagePath("https://evil.example/x.png")).toBe(false);
    expect(isLocalImagePath("/uploads/../x.png")).toBe(false);
    expect(isLocalImagePath("/uploads/x.svg")).toBe(false);
  });

  it("applies fallbacks and reads cover dimensions", () => {
    const post = quiet(() => getPublishedPost("fixture-published", options));
    expect(post?.seoTitle).toBe("Fixture SEO title");
    expect(post?.seoDescription).toBe("Test fixture summary for a published article.");
    expect(post?.author).toBe("Mohammed Bayero Yayandi");
    expect(post?.updated).toBe("2026-04-02");
    expect(post?.cover).toMatchObject({
      src: "/uploads/fixture-cover.png",
      width: 1600,
      height: 900,
    });
  });

  it("renders without a cover when the file is missing", () => {
    const post = quiet(() => getPublishedPost("fixture-missing-cover", options));
    expect(post).toBeDefined();
    expect(post?.cover).toBeUndefined();
    expect(post?.updated).toBeUndefined();
  });

  it("finds related articles by category and tags", () => {
    const posts = quiet(() => getPublishedPosts(options));
    const related = getRelatedPosts(posts[0]!, posts).map((post) => post.slug);
    expect(related).toEqual(["fixture-older"]);
  });
});

describe("markdown rendering", () => {
  it("produces safe HTML", async () => {
    const post = quiet(() => getPublishedPost("fixture-published", options))!;
    const spy = vi.spyOn(console, "warn").mockImplementation(() => {});
    const { html, toc } = await renderMarkdown(post.body, options.publicDir);
    spy.mockRestore();

    expect(html).not.toMatch(/<script|onclick|javascript:/i);
    expect(html).not.toContain("<h1");
    expect(html).toContain('<h2 id="a-top-level-heading-that-must-be-demoted">');
    expect(html).toContain('href="https://example.org"');
    expect(html).toMatch(/rel="noopener noreferrer"/);
    // Local image keeps its size; remote and traversal images are removed.
    expect(html).toMatch(
      /<img[^>]+src="\/uploads\/fixture-cover\.png"[^>]+width="1600"[^>]+height="900"/,
    );
    expect(html).not.toContain("remote.png");
    expect(html).not.toContain("secret.png");
    expect(html).toContain('class="table-scroll"');
    expect(html).toContain("<blockquote>");
    expect(toc.map((item) => item.text)).toEqual([
      "A top-level heading that must be demoted",
      "Second section",
    ]);
  });

  it("raises the headings of an article that starts at h3", async () => {
    const { html, toc } = await renderMarkdown("### **First**\n\n#### Detail\n\n### Second");
    expect(html).toContain('<h2 id="first">');
    expect(html).toContain('<h3 id="detail">');
    expect(toc.map(({ text, level }) => [text, level])).toEqual([
      ["First", 2],
      ["Detail", 3],
      ["Second", 2],
    ]);
  });
});
