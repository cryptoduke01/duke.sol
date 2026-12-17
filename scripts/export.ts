import { readFileSync, writeFileSync, readdirSync, rmSync } from "node:fs";
import { load } from "cheerio";
import { pages } from "../content/site";
import { redirects } from "../vercel.json";

// All routes use ordinary anchors. Keep the SSR document and the standalone
// theme and copy controls, without sending React hydration or router preloads.
for (const file of readdirSync("out").filter((file) =>
  file.endsWith(".html"),
)) {
  const path = "out/" + file;
  const $ = load(readFileSync(path, "utf8"));
  $(
    'script:not([type="application/ld+json"],[data-copy-script],[data-theme-script]),link[as=script],link[rel=modulepreload]',
  ).remove();
  // React can emit both a hoisted preload and the original link.
  const fonts = new Set<string>();
  $("link[as=font]").each((_, link) => {
    const href = $(link).attr("href")!;
    if (fonts.has(href)) $(link).remove();
    fonts.add(href);
  });
  if (!$("main#content").length || $("h1").length !== 1)
    throw new Error("Incomplete static page: " + file);
  writeFileSync(path, $.html());
}
// Drop unused router payloads so clean URLs resolve to HTML on static hosts.
for (const name of [
  ...Object.keys(pages)
    .filter((path) => path !== "/404")
    .map((path) => path.slice(1) || "index"),
  "_not-found",
]) {
  rmSync("out/" + name + ".txt", { force: true });
  if (name !== "index") rmSync("out/" + name, { force: true, recursive: true });
}
for (const file of readdirSync("out")) {
  if (
    (file.startsWith("__next.") && file.endsWith(".txt")) ||
    file === "_not-found.html"
  )
    rmSync("out/" + file);
}
writeFileSync(
  "out/_redirects",
  redirects
    .map((r) => [r.source, r.destination, r.statusCode].join(" "))
    .join("\n") + "\n",
);
