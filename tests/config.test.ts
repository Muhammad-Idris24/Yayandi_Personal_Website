import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { parse } from "yaml";
import { getPublishedPosts, loadAllPosts } from "@/lib/content/posts";
import { categories, initiatives, navigation, site } from "@/lib/site";

const root = path.join(__dirname, "..");

type Field = {
  name: string;
  type: string;
  required?: boolean;
  default?: unknown;
  options?: { values?: string[] };
};

describe(".pages.yml", () => {
  const config = parse(fs.readFileSync(path.join(root, ".pages.yml"), "utf8"));
  const posts = config.content[0];
  const field = (name: string): Field => posts.fields.find((f: Field) => f.name === name);

  it("exposes only the Blog Posts collection and the uploads folder", () => {
    expect(config.content).toHaveLength(1);
    expect(posts).toMatchObject({
      name: "posts",
      label: "Blog Posts",
      type: "collection",
      path: "content/posts",
    });
    expect(config.media).toMatchObject({ input: "public/uploads", output: "/uploads" });
  });

  it("matches the fields the website reads", () => {
    for (const name of ["title", "slug", "date", "excerpt", "category", "body"]) {
      expect(field(name)?.required, name).toBe(true);
    }
    for (const name of [
      "updated",
      "cover",
      "cover_alt",
      "tags",
      "seo_title",
      "seo_description",
      "author",
    ]) {
      expect(field(name), name).toBeDefined();
    }
    expect(field("draft")).toMatchObject({ type: "boolean", default: true });
    expect(field("body").type).toBe("rich-text");
  });

  it("keeps categories in sync with lib/site.ts", () => {
    expect(field("category").options?.values).toEqual([...categories]);
  });

  it("switches off delete and rename", () => {
    expect(posts.operations).toMatchObject({ delete: false, rename: false });
  });
});

describe("repository content", () => {
  it("parses every article in content/posts", () => {
    expect(() => loadAllPosts()).not.toThrow();
  });

  it("names each article file after its slug", () => {
    for (const post of loadAllPosts()) {
      expect(post.sourceFile).toBe(`${post.slug}.md`);
    }
  });

  it("only publishes articles in an approved category", () => {
    for (const post of getPublishedPosts()) {
      expect(categories as readonly string[]).toContain(post.category);
    }
  });
});

describe("site data", () => {
  it("has exactly the six agreed navigation items", () => {
    expect(navigation.map((item) => item.label)).toEqual([
      "Home",
      "About",
      "My Work",
      "Speaking & Engagements",
      "Insights",
      "Contact",
    ]);
  });

  it("lists the ten selected initiatives with valid https links and unique ids", () => {
    expect(initiatives).toHaveLength(10);
    expect(new Set(initiatives.map((item) => item.id)).size).toBe(10);
    for (const item of initiatives) expect(item.url).toMatch(/^https:\/\//);
  });

  it("uses the canonical domain", () => {
    expect(site.url).toBe("https://yayandi.com");
  });
});
