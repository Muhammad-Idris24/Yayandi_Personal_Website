/**
 * Builds every icon from public/brand/logo-mark.svg (the symbol from Yayandi's logo).
 * Run from the project folder after the logo changes: node scripts/logo/build.mjs
 */
import fs from "node:fs";
import sharp from "sharp";

const source = fs.readFileSync("public/brand/logo-mark.svg", "utf8");
const [, width, height] = source.match(/viewBox="0 0 (\d+) (\d+)"/).map(Number);
const paths = source.replace(/^<svg[^>]*>|<\/svg>\s*$/g, "");

/** The symbol centred on a white square. `scale` is its share of the width. */
function tile({ scale, radius = 0 }) {
  const size = Math.round(width / scale);
  const x = (size - width) / 2;
  const y = (size - height) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}"><rect width="${size}" height="${size}" rx="${Math.round(size * radius)}" fill="#fff"/><g transform="translate(${x} ${y})">${paths}</g></svg>\n`;
}

const png = (svg, size) =>
  sharp(Buffer.from(svg), { density: 144 })
    .resize(size, size)
    .png({ compressionLevel: 9 })
    .toBuffer();

/** An .ico file holding PNG images. */
function ico(images) {
  const header = Buffer.alloc(6 + images.length * 16);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach(({ size, data }, index) => {
    const at = 6 + index * 16;
    header.writeUInt8(size, at);
    header.writeUInt8(size, at + 1);
    header.writeUInt16LE(1, at + 4);
    header.writeUInt16LE(32, at + 6);
    header.writeUInt32LE(data.length, at + 8);
    header.writeUInt32LE(offset, at + 12);
    offset += data.length;
  });
  return Buffer.concat([header, ...images.map((image) => image.data)]);
}

// Browser tabs: as large as possible, on a white tile so it reads on light and dark tabs.
const tab = tile({ scale: 0.9, radius: 0.14 });
fs.writeFileSync("app/icon.svg", tab);
const sizes = [16, 32, 48];
fs.writeFileSync(
  "app/favicon.ico",
  ico(await Promise.all(sizes.map(async (size) => ({ size, data: await png(tab, size) })))),
);

// Phones add their own rounded corners.
const app = tile({ scale: 0.74 });
fs.writeFileSync("app/apple-icon.png", await png(app, 180));
fs.writeFileSync("public/brand/icon-192.png", await png(app, 192));
fs.writeFileSync("public/brand/icon-512.png", await png(app, 512));
// Android may crop to a circle, so the symbol stays inside the central safe area.
fs.writeFileSync("public/brand/icon-maskable-512.png", await png(tile({ scale: 0.6 }), 512));
