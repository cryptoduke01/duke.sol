import {
  readFileSync,
  writeFileSync,
  mkdirSync,
  copyFileSync,
  rmSync,
  existsSync,
} from "node:fs";
import assert from "node:assert/strict";
import { parse } from "opentype.js";
import sharp from "sharp";
import {
  cv,
  ledger,
  writing,
  talks,
  projects,
  selected,
  profile,
  origin,
  published,
} from "../content/site";
import { generateImages } from "./social";

function validate() {
  assert(
    !readFileSync("content/site.ts", "utf8").includes("\u2014"),
    "Remove em dashes from content",
  );
  assert.deepEqual(
    selected.map((p) => p.selectedOrder),
    [1, 2, 3, 4, 5, 6],
  );
  for (const p of projects) {
    assert(
      p.line.length <= 90 && (p.secondLine?.length ?? 0) <= 90,
      p.name + " exceeds 90 characters",
    );
    if (p.selected) assert(p.url && p.year, "Missing date or proof: " + p.name);
  }
  for (const e of ledger)
    assert(e.text.length <= 110, "Long ledger entry: " + e.text);
  for (const r of cv.roles)
    assert(r.bullets.length <= 3, r.org + " exceeds three bullets");
  for (const item of [...ledger, ...writing, ...talks]) {
    const name = "text" in item ? item.text : item.title;
    if (item.todo) console.info("TODO:", name, item.todo);
    else assert(published([item]).length, "Missing date or proof: " + name);
  }
}
async function icons() {
  const font = readFileSync("scripts/lora-medium.ttf");
  const d = parse(Uint8Array.from(font).buffer)
    .getPath("d", 1, 26, 30)
    .toPathData(3);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
 <style>@media(prefers-color-scheme:dark){path{fill:#ededed}}</style>
 <path fill="#111" d="${d}"/>
 <circle cx="25" cy="23" r="3.5" fill="#c8ff00" stroke="#111" stroke-opacity=".25"/>
</svg>`;
  writeFileSync("public/favicon.svg", svg);
  const raster = (size: number) =>
    sharp(Buffer.from(svg), { density: 1152 })
      .resize(size)
      .flatten({ background: "#fafaf7" })
      .png();
  await raster(180).toFile("public/apple-touch-icon.png");
  await raster(512).toFile("public/icon-512.png");
  const png = await raster(32).toBuffer();
  const header = Buffer.from([
    0, 0, 1, 0, 1, 0, 32, 32, 0, 0, 1, 0, 32, 0, 0, 0, 0, 0, 22, 0, 0, 0,
  ]);
  header.writeUInt32LE(png.length, 14);
  writeFileSync("public/favicon.ico", Buffer.concat([header, png]));
  writeFileSync(
    "public/site.webmanifest",
    JSON.stringify({
      name: profile.name,
      theme_color: "#FAFAF7",
      icons: [{ src: "/icon-512.png", sizes: "512x512", type: "image/png" }],
    }),
  );
}
async function prepare() {
  validate();
  // The PDF is generated after Next exports public/. Never ship a stale preview.
  const preview = "public/preview/resume.pdf";
  if (process.argv.includes("--dev") && existsSync("out/resume.pdf")) {
    mkdirSync("public/preview", { recursive: true });
    copyFileSync("out/resume.pdf", preview);
  } else {
    rmSync(preview, { force: true });
  }
  mkdirSync("public/.well-known", { recursive: true });
  const expires = new Date(Date.now() + 360 * 86400000).toISOString();
  writeFileSync(
    "public/.well-known/security.txt",
    `Contact: mailto:${profile.email}\nExpires: ${expires}\nCanonical: ${origin}/.well-known/security.txt\n`,
  );
  await icons();
  await generateImages();
}
prepare().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
