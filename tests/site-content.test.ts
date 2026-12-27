import fs from "node:fs";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { InlineText } from "@/components/ui/InlineText";
import { groupByYear } from "@/lib/content/engagements";
import { href, withIds } from "@/lib/content/schema";
import { schemas } from "@/lib/content/site";

// Loosely typed on purpose: these tests break the content in the ways a CMS save could.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function load(name: keyof typeof schemas): any {
  const file = path.join(__dirname, "..", "content", "site", `${name}.json`);
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

describe("page content", () => {
  it.each(Object.keys(schemas) as (keyof typeof schemas)[])("is valid: %s", (name) => {
    expect(() => schemas[name].read(load(name), name)).not.toThrow();
  });

  it("names the page and field when something required is empty", () => {
    const home = load("home");
    home.hero.intro = " ";
    expect(() => schemas.home.read(home, "Home")).toThrow(/Home → hero → intro.*required/);
  });

  it.each(["", null, undefined])("treats %j as an empty optional field", (empty) => {
    const speaking = load("speaking");
    Object.assign(speaking.engagements.items[0], {
      host: empty,
      link: { label: empty, href: empty },
    });
    speaking.engagements.items[0].photo.position = empty;
    const [first] = schemas.speaking.read(speaking, "Speaking").engagements.items;
    expect(first?.host).toBeUndefined();
    expect(first?.link).toBeUndefined();
    expect(first?.photo?.position).toBeUndefined();
  });

  it("allows an engagement without a photo", () => {
    const speaking = load("speaking");
    speaking.engagements.items[0].photo = { src: "", alt: "" };
    const [first] = schemas.speaking.read(speaking, "Speaking").engagements.items;
    expect(first?.photo).toBeUndefined();
  });

  it("groups engagements by the last year in their date, newest first", () => {
    const dates = ["2024", "30 December 2025 – 2 January 2026", "May 2024", "To be confirmed"];
    const groups = groupByYear(dates.map((date) => ({ date })));
    expect(groups.map(({ year, items }) => [year, items.length])).toEqual([
      ["2026", 1],
      ["2024", 2],
      ["", 1],
    ]);
  });

  it("uses each photo on one page only", () => {
    const photos = Object.keys(schemas).flatMap((name) => [
      ...new Set(JSON.stringify(load(name as keyof typeof schemas)).match(/\/images\/[\w.-]+/g)),
    ]);
    expect(new Set(photos).size).toBe(photos.length);
  });

  it("ignores blank list entries but keeps required lists filled", () => {
    const about = load("about");
    about.recognition.fellowships = ["", "RiseUp Fellow", null];
    expect(schemas.about.read(about, "About").recognition.fellowships).toEqual(["RiseUp Fellow"]);
    about.recognition.fellowships = [""];
    expect(() => schemas.about.read(about, "About")).toThrow(/fellowships.*at least one/);
  });

  it("allows every case study to be removed", () => {
    const work = load("work");
    work.caseStudies = null;
    expect(schemas.work.read(work, "Work").caseStudies).toEqual([]);
  });

  it("reads photo sizes from the file and rejects a missing photo", () => {
    const contact = load("contact");
    expect(schemas.contact.read(contact, "Contact").photo).toMatchObject({ width: 2000 });
    contact.photo.src = "/images/not-there.jpg";
    expect(() => schemas.contact.read(contact, "Contact")).toThrow(/photo → src.*not found/);
  });

  it("accepts only site pages and https addresses as links", () => {
    for (const good of ["/work", "/contact?enquiry=speaking#enquiry", "https://yandytech.org/"]) {
      expect(href.read(good, "link")).toBe(good);
    }
    for (const bad of ["javascript:alert(1)", "//evil.example", "http://x.org", "work"]) {
      expect(() => href.read(bad, "link"), bad).toThrow();
    }
  });

  it("creates ids for new entries and keeps them unique", () => {
    const items = [
      { id: "", name: "Civic Lab" },
      { id: "civic-lab", name: "Other" },
    ];
    expect(withIds(items, (item) => item.name).map((item) => item.id)).toEqual([
      "civic-lab",
      "civic-lab-2",
    ]);
  });
});

describe("InlineText", () => {
  const render = (text: string) => renderToStaticMarkup(createElement(InlineText, { text }));

  it("turns [text](address) into a link and leaves the rest alone", () => {
    expect(render("See [my work](/work) now.")).toMatch(
      /^See <a [^>]*href="\/work"[^>]*>my work<\/a> now\.$/,
    );
  });

  it("does not link unsafe addresses or run HTML", () => {
    expect(render("[x](javascript:alert) <b>")).toBe("[x](javascript:alert) &lt;b&gt;");
  });
});
