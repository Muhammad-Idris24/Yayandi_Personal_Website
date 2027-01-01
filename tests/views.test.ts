import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GET, POST } from "@/app/api/views/[slug]/route";
import { getPublishedPosts } from "@/lib/content/posts";
import { isPublishedSlug } from "@/lib/content/published";

const slug = getPublishedPosts()[0]!.slug;
const context = (name: string) => ({ params: Promise.resolve({ slug: name }) });
const request = (headers: Record<string, string> = {}) =>
  new Request("https://yayandi.com/api/views/x", {
    method: "POST",
    headers: { "user-agent": "Mozilla/5.0 Safari", "sec-fetch-site": "same-origin", ...headers },
  });

const database = vi.fn<typeof fetch>();
const sent = () => JSON.parse(database.mock.calls[0]![1]!.body as string) as string[];

beforeEach(() => {
  vi.stubEnv("KV_REST_API_URL", "https://database.test");
  vi.stubEnv("KV_REST_API_TOKEN", "test");
  vi.stubEnv("VERCEL_ENV", "production");
  vi.stubGlobal("fetch", database);
  database.mockReset().mockImplementation(async () => Response.json({ result: 12 }));
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("article views", () => {
  it("adds one view for a reader", async () => {
    const response = await POST(request(), context(slug));
    expect(await response.json()).toEqual({ views: 12 });
    expect(sent()).toEqual(["INCR", `views:production:${slug}`]);
  });

  it("reads without counting for GET, bots and other websites", async () => {
    for (const call of [
      () => GET(request(), context(slug)),
      () => POST(request({ "user-agent": "Googlebot/2.1" }), context(slug)),
      () => POST(request({ "sec-fetch-site": "cross-site" }), context(slug)),
    ]) {
      database.mockClear();
      await call();
      expect(sent()[0]).toBe("GET");
    }
  });

  it("refuses names that are not published articles", async () => {
    for (const name of ["made-up", "beyond-the-certificate/..", ""]) {
      expect((await POST(request(), context(name))).status).toBe(404);
    }
    expect(database).not.toHaveBeenCalled();
  });

  it("answers 503 when the database is missing or failing", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    database.mockRejectedValueOnce(new Error("offline"));
    expect((await POST(request(), context(slug))).status).toBe(503);
    vi.stubEnv("KV_REST_API_URL", "");
    expect((await POST(request(), context(slug))).status).toBe(503);
    log.mockRestore();
  });

  it("agrees with the published list on what is public", () => {
    const posts = path.join(__dirname, "fixtures", "posts");
    expect(isPublishedSlug("fixture-published", posts)).toBe(true);
    expect(isPublishedSlug("fixture-no-draft-field", posts)).toBe(false);
    for (const post of getPublishedPosts()) expect(isPublishedSlug(post.slug)).toBe(true);
  });
});
