import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { parse } from "yaml";
import { getPublishedPosts, loadAllPosts } from "@/lib/content/posts";
import type { Reader } from "@/lib/content/schema";
import { allInitiatives, navigation, schemas } from "@/lib/content/site";
import { categories, site } from "@/lib/site";

const root = path.join(__dirname, "..");

type Field = {
  name: string;
  type: string;
  required?: boolean;
  default?: unknown;
  hidden?: boolean;
  component?: string;
  list?: boolean | { min?: number };
  fields?: Field[];
  options?: { values?: string[]; media?: string };
};

describe(".pages.yml", () => {
  const config = parse(fs.readFileSync(path.join(root, ".pages.yml"), "utf8"));
  const posts = config.content[0];
  const field = (name: string): Field => posts.fields.find((f: Field) => f.name === name);

  it("exposes the articles, one form per page and the site settings", () => {
    expect(posts).toMatchObject({
      name: "posts",
      label: "Blog Posts",
      type: "collection",
      path: "content/posts",
    });
    const pages = config.content.slice(1);
    expect(pages.map((page: Field) => page.name).sort()).toEqual(Object.keys(schemas).sort());
    for (const page of pages) {
      expect(page).toMatchObject({ type: "file", path: `content/site/${page.name}.json` });
      expect(page.operations).toMatchObject({ create: false, delete: false });
    }
  });

  it("keeps article uploads as the default media folder", () => {
    expect(config.media[0]).toMatchObject({ input: "public/uploads", output: "/uploads" });
    for (const folder of config.media) {
      expect(fs.existsSync(path.join(root, folder.input)), folder.input).toBe(true);
      expect(folder.input).toBe(`public${folder.output}`);
    }
  });

  // A save writes only the fields listed in .pages.yml, so a missing one would delete content.
  function compare(fields: Field[], reader: Reader<unknown>, at: string) {
    const readers = (reader.item ?? reader).fields ?? {};
    expect(fields.map((f) => f.name).sort(), at).toEqual(Object.keys(readers).sort());
    for (const entry of fields) {
      const here = `${at} → ${entry.name}`;
      const expected = readers[entry.name]!;
      const resolved: Field = entry.component
        ? { ...config.components[entry.component], ...entry }
        : entry;
      expect(resolved.type, here).toBeDefined();
      expect(Boolean(resolved.list), `${here}: list`).toBe(Boolean(expected.item));
      expect(Boolean(resolved.required), `${here}: required`).toBe(expected.required);
      if (resolved.options?.media) {
        const names = config.media.map((folder: Field) => folder.name);
        expect(names, here).toContain(resolved.options.media);
      }
      const nested = (expected.item ?? expected).fields;
      expect(Boolean(resolved.fields), `${here}: fields`).toBe(Boolean(nested));
      if (resolved.fields) compare(resolved.fields, expected, here);
    }
  }

  it.each(Object.keys(schemas) as (keyof typeof schemas)[])(
    "has a form that matches what the website reads: %s",
    (name) => {
      const page = config.content.find((entry: Field) => entry.name === name);
      compare(page.fields, schemas[name] as Reader<unknown>, name);
    },
  );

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
    expect(navigation.map((item) => item.href)).toEqual([
      "/",
      "/about",
      "/work",
      "/speaking",
      "/insights",
      "/contact",
    ]);
  });

  it("gives every work entry a unique id", () => {
    expect(new Set(allInitiatives.map((item) => item.id)).size).toBe(allInitiatives.length);
  });

  it("uses the canonical domain", () => {
    expect(site.url).toBe("https://yayandi.com");
  });
});
