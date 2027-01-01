/**
 * Article view counts, stored in Upstash Redis (docs/DECISIONS.md, ADR-026).
 * One number per article and nothing about the reader. Server only.
 */

/** Production, preview and local visits are counted separately, so testing never adds views. */
function viewsKey(slug: string): string {
  return `views:${process.env.VERCEL_ENV ?? "development"}:${slug}`;
}

/** Reads or adds to a count. Returns null when the database is not connected or not answering. */
export async function articleViews(command: "GET" | "INCR", slug: string): Promise<number | null> {
  // Set by the Upstash integration in Vercel.
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify([command, viewsKey(slug)]),
      cache: "no-store",
      signal: AbortSignal.timeout(3000),
    });
    if (!response.ok) throw new Error(`the database answered ${response.status}`);
    const { result } = (await response.json()) as { result: string | number | null };
    const views = Number(result ?? 0);
    if (!Number.isSafeInteger(views)) throw new Error("the stored count is not a number");
    return views;
  } catch (error) {
    console.error(`[views] ${command} ${slug} failed: ${(error as Error).message}`);
    return null;
  }
}
