import fs from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";

/** Checks and measures images stored in this repository. Server only (uses the file system). */

export const PUBLIC_DIR = path.join(process.cwd(), "public");

/** Images must live in the repository: public/uploads (articles) or public/images (site photos). */
const LOCAL_IMAGE_PATTERN =
  /^\/(?:uploads|images)\/[A-Za-z0-9][A-Za-z0-9._\-/ %()]*\.(?:jpe?g|png|webp|avif|gif)$/i;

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
