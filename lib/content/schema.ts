import fs from "node:fs";
import path from "node:path";
import { PUBLIC_DIR, readLocalImageSize } from "./images";

/**
 * Small validators for the page content in content/site/*.json, which is edited in Pages CMS.
 *
 * Each reader checks one value and returns it cleaned. An empty value may arrive as "", null or a
 * missing key, so all three are treated the same. A problem stops the build with a message naming
 * the page and field, which leaves the previous version of the website online.
 *
 * tests/config.test.ts compares these readers with .pages.yml, so the forms cannot drift from them.
 */
export type Reader<T> = {
  read: (value: unknown, at: string) => T;
  required: boolean;
  /** Set for objects: the readers of each field. */
  fields?: Record<string, Reader<unknown>>;
  /** Set for lists: the reader of each item. */
  item?: Reader<unknown>;
};

export type Infer<R> = R extends Reader<infer T> ? T : never;

export class SiteContentError extends Error {
  constructor(at: string, message: string) {
    super(`Invalid page content — ${at}: ${message}`);
    this.name = "SiteContentError";
  }
}

const fail = (at: string, message: string): never => {
  throw new SiteContentError(at, message);
};

function isBlank(value: unknown): boolean {
  if (value === undefined || value === null) return true;
  if (typeof value === "string") return value.trim() === "";
  if (Array.isArray(value)) return value.every(isBlank);
  if (typeof value === "object") return Object.values(value).every(isBlank);
  return false;
}

function requiredText(value: unknown, at: string): string {
  if (isBlank(value)) return fail(at, "this field is required");
  if (typeof value === "string") return value.trim();
  // A year or figure may be saved as a number.
  if (typeof value === "number") return String(value);
  return fail(at, "must be text");
}

/** Text that must match `test`. */
function checked(test: (value: string) => boolean, message: string): Reader<string> {
  return {
    required: true,
    read: (value, at) => {
      const clean = requiredText(value, at);
      return test(clean) ? clean : fail(at, `"${clean}" ${message}`);
    },
  };
}

export const text: Reader<string> = { required: true, read: requiredText };

export const flag: Reader<boolean> = {
  required: false,
  read: (value, at) => {
    if (isBlank(value)) return false;
    return typeof value === "boolean" ? value : fail(at, "must be on or off");
  },
};

/** An internal identifier. Hidden in the CMS; filled from the title by withIds() when empty. */
export const id: Reader<string> = {
  required: false,
  read: (value) => (typeof value === "string" ? slugify(value) : ""),
};

export const email = checked(
  (value) => /^[^\s@<>"?&]+@[^\s@<>"?&]+\.[^\s@<>"?&]+$/.test(value),
  "must be an email address",
);

function isWebUrl(value: string): boolean {
  return value.startsWith("https://") && URL.canParse(value);
}

export const webUrl = checked(isWebUrl, "must be a full web address starting with https://");

/** A page on this site ("/about") or a full https address. */
export const href = checked(
  (value) => /^\/(?!\/)\S*$/.test(value) || isWebUrl(value),
  "must start with / for a page on this site, or with https:// for another website",
);

export const imagePath = checked(
  (value) => readLocalImageSize(value) !== null,
  "was not found; choose or upload an image in the CMS",
);

export const pdfPath = checked(
  (value) =>
    /^\/downloads\/[A-Za-z0-9][A-Za-z0-9._-]*\.pdf$/i.test(value) &&
    fs.existsSync(path.join(/* turbopackIgnore: true */ PUBLIC_DIR, value)),
  "was not found; choose or upload a PDF in the CMS",
);

const focus = checked(
  (value) => /^\d{1,3}% \d{1,3}%$/.test(value),
  'must be two percentages, for example "50% 30%"',
);

export function optional<T>(reader: Reader<T>): Reader<T | undefined> {
  return {
    ...reader,
    required: false,
    read: (value, at) => (isBlank(value) ? undefined : reader.read(value, at)),
  };
}

export function object<F extends Record<string, Reader<unknown>>>(
  fields: F,
): Reader<{ [K in keyof F]: Infer<F[K]> }> {
  return {
    required: true,
    fields,
    read: (value, at) => {
      if (typeof value !== "object" || value === null || Array.isArray(value)) {
        return fail(at, "this section is missing");
      }
      const source = value as Record<string, unknown>;
      return Object.fromEntries(
        Object.entries(fields).map(([key, reader]) => [
          key,
          reader.read(source[key], `${at} → ${key}`),
        ]),
      ) as { [K in keyof F]: Infer<F[K]> };
    },
  };
}

/** A list. Completely empty entries are ignored. `min: 0` allows an empty list. */
export function list<T>(item: Reader<T>, { min = 1 }: { min?: number } = {}): Reader<T[]> {
  return {
    required: min > 0,
    item,
    read: (value, at) => {
      if (!isBlank(value) && !Array.isArray(value)) return fail(at, "must be a list");
      const items = ((value as unknown[] | null | undefined) || [])
        .map((entry, index) => ({ entry, at: `${at} → item ${index + 1}` }))
        .filter(({ entry }) => !isBlank(entry))
        .map(({ entry, at: itemAt }) => item.read(entry, itemAt));
      return items.length >= min ? items : fail(at, "add at least one entry");
    },
  };
}

const photoFields = object({
  src: imagePath,
  alt: text,
  caption: optional(text),
  position: optional(focus),
});

export type SitePhoto = Infer<typeof photoFields> & { width: number; height: number };

/** A photograph. Its size is read from the file, so an editor never has to enter it. */
export const photo: Reader<SitePhoto> = {
  ...photoFields,
  read: (value, at) => {
    const fields = photoFields.read(value, at);
    return { ...fields, ...readLocalImageSize(fields.src)! };
  },
};

export function slugify(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Gives entries added in the CMS an id from their title, and keeps every id in `used` unique. */
export function withIds<T extends { id: string }>(
  items: T[],
  titleOf: (item: T) => string,
  used: Set<string> = new Set(),
): T[] {
  return items.map((item) => {
    const base = item.id || slugify(titleOf(item)) || "entry";
    let unique = base;
    for (let count = 2; used.has(unique); count += 1) unique = `${base}-${count}`;
    used.add(unique);
    return { ...item, id: unique };
  });
}
