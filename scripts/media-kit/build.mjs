/**
 * Builds public/downloads/mohammed-bayero-yayandi-media-kit.pdf from the content in content/site/.
 * Run from the project folder, giving the path to Chrome or Edge:
 *   node scripts/media-kit/build.mjs "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import sharp from "sharp";

const read = (name) => JSON.parse(fs.readFileSync(`content/site/${name}.json`, "utf8"));
const { biographies, education, mediaKit, ...about } = read("about");
const { awards: recognition, fellowships } = about.recognition;
const experience = about.experience.items;
const roles = read("home").hero.roles;
const site = { ...read("settings"), url: "https://yayandi.com", portrait: about.portrait };

const browser = process.argv[2];
if (!browser) throw new Error("Give the path to Chrome or Edge as the first argument.");

const esc = (value) =>
  String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const photo = await sharp(path.join("public", site.portrait.src)).resize(700).jpeg().toBuffer();

const logo = fs.readFileSync("public/brand/logo-mark-reversed.svg").toString("base64");

const html = `<!doctype html><html lang="en-GB"><head><meta charset="utf-8">
<title>${esc(site.name)} — Media kit</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=Manrope:wght@600;700&display=block">
<style>
@page { size: A4; margin: 16mm; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font: 10pt/1.55 Inter, Arial, sans-serif; color: #202326; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
h1, h2, h3 { font-family: Manrope, Arial, sans-serif; line-height: 1.25; }
header { display: flex; background: #252a2d; color: #fff; }
header div { flex: 1; display: flex; flex-direction: column; justify-content: center; padding: 5mm 9mm; }
header > img { width: 50mm; height: 64mm; object-fit: cover; object-position: 50% 15%; }
header .logo { display: block; width: 21mm; height: auto; margin-bottom: 4mm; }
h1 { font-size: 21pt; }
.roles { margin-top: 2mm; color: #b99a5b; }
.lines { margin-top: 5mm; color: #c3c7c8; }
h2 { font-size: 13pt; margin-top: 8mm; padding-top: 3mm; border-top: 0.6mm solid #b99a5b; break-after: avoid; }
h3 { font-size: 10.5pt; margin-top: 4mm; }
section p { margin-top: 1.5mm; }
.item { break-inside: avoid; }
.meta { color: #5c6164; }
a { color: #2e6653; }
</style></head><body>
<header><div><img class="logo" alt="" src="data:image/svg+xml;base64,${logo}"><h1>${esc(site.name)}</h1><p class="roles">${esc(roles.join(" · "))}</p>
<p class="lines">${experience
  .filter((item) => item.current)
  .map((item) => esc(`${item.role}, ${item.organisation}`))
  .join("<br>")}</p></div>
<img alt="" src="data:image/jpeg;base64,${photo.toString("base64")}"></header>
<section><h2>Short biography</h2><p>${esc(biographies.short)}</p></section>
<section><h2>One-line biography</h2><p>${esc(biographies.oneLine)}</p></section>
<section><h2>Professional experience</h2>${experience
  .map(
    (item) =>
      `<div class="item"><h3>${esc(item.role)}</h3><p class="meta">${esc(item.organisation)}, ${esc(item.period)}</p><p>${esc(item.text)}</p></div>`,
  )
  .join("")}</section>
<section class="item"><h2>Education</h2>${education.items
  .map(
    (item) =>
      `<h3>${esc(item.title)}</h3><p class="meta">${esc(item.institution)}. ${esc(item.status)}.</p>`,
  )
  .join("")}</section>
<section class="item"><h2>Recognition and fellowships</h2>${recognition
  .map(
    (item) =>
      `<h3>${esc(item.title)}</h3><p class="meta">${esc(item.year ? `${item.by}, ${item.year}` : item.by)}</p>`,
  )
  .join("")}<h3>Fellowships</h3><p>${fellowships.map(esc).join("<br>")}</p></section>
<section class="item"><h2>Contact</h2><p>${esc(site.emails[0])}<br><a href="${site.url}">${esc(site.url.replace("https://", ""))}</a><br><a href="${site.linkedin}">LinkedIn</a></p></section>
</body></html>`;

const work = fs.mkdtempSync(path.join(os.tmpdir(), "media-kit-"));
try {
  const page = path.join(work, "media-kit.html");
  fs.writeFileSync(page, html);
  const output = path.resolve(path.join("public", mediaKit.pdf));
  fs.mkdirSync(path.dirname(output), { recursive: true });
  execFileSync(
    browser,
    [
      "--headless",
      "--disable-gpu",
      `--user-data-dir=${path.join(work, "profile")}`,
      "--no-pdf-header-footer",
      "--virtual-time-budget=10000",
      `--print-to-pdf=${output}`,
      pathToFileURL(page).href,
    ],
    { stdio: "ignore", timeout: 60_000 },
  );
  console.log(output, fs.statSync(output).size);
} finally {
  fs.rmSync(work, { recursive: true, force: true, maxRetries: 10, retryDelay: 300 });
}
