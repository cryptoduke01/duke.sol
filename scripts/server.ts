import { createServer } from "node:http";
import { once } from "node:events";
import { extname, resolve, sep } from "node:path";
import { readFileSync, existsSync, statSync } from "node:fs";
import { redirects } from "../vercel.json";

const types: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".woff2": "font/woff2",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".svg": "image/svg+xml",
  ".pdf": "application/pdf",
  ".xml": "application/xml",
  ".txt": "text/plain",
  ".webmanifest": "application/manifest+json",
};

export async function serve(port = 0) {
  const root = resolve("out");
  const server = createServer((req, res) => {
    const url = new URL(req.url ?? "/", "http://localhost");
    const path = url.pathname.replace(/\/$/, "") || "/";
    const redirect = redirects.find((r) => r.source === path);
    if (redirect) {
      res
        .writeHead(redirect.statusCode, {
          Location: redirect.destination + url.search,
        })
        .end();
      return;
    }
    const name =
      path === "/" ? "/index.html" : extname(path) ? path : path + ".html";
    let file = resolve(root, "." + name);
    if (
      !file.startsWith(root + sep) ||
      !existsSync(file) ||
      !statSync(file).isFile()
    ) {
      file = resolve(root, "404.html");
      res.statusCode = 404;
    }
    res.setHeader(
      "Content-Type",
      types[extname(file)] ?? "application/octet-stream",
    );
    res.end(readFileSync(file));
  });
  server.listen(port, "127.0.0.1");
  await once(server, "listening");
  const addr = server.address();
  if (!addr || typeof addr === "string")
    throw new Error("Failed to bind local server");
  return { server, base: "http://127.0.0.1:" + addr.port };
}
