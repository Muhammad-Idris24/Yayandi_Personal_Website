import { isPublishedSlug } from "@/lib/content/published";
import { articleViews } from "@/lib/views";

type Context = { params: Promise<{ slug: string }> };

const BOTS = /bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit/i;

async function respond(command: "GET" | "INCR", { params }: Context) {
  const { slug } = await params;
  // Only real articles get a counter, so nobody can fill the database with made-up names.
  if (!isPublishedSlug(slug)) return Response.json({ views: null }, { status: 404 });
  const views = await articleViews(command, slug);
  return Response.json(
    { views },
    { status: views === null ? 503 : 200, headers: { "Cache-Control": "no-store" } },
  );
}

/** The current count, for a browser that has already been counted. */
export function GET(_request: Request, context: Context) {
  return respond("GET", context);
}

/** Counts one view. Search engines, link previews and other websites only read the count. */
export function POST(request: Request, context: Context) {
  const site = request.headers.get("sec-fetch-site");
  const counts =
    (site === null || site === "same-origin") &&
    !BOTS.test(request.headers.get("user-agent") ?? "bot");
  return respond(counts ? "INCR" : "GET", context);
}
