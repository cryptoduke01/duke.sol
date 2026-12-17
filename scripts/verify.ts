import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync, mkdirSync } from "node:fs";
import { loadEnvConfig } from "@next/env";
import { chromium } from "playwright";
import { PDFDocument } from "pdf-lib";
import {
  ledger,
  published,
  profile,
  pages,
  writing,
  talks,
} from "../content/site";
import { redirects } from "../vercel.json";
import { serve } from "./server";

async function verify() {
  loadEnvConfig(process.cwd());
  const { server, base } = await serve();
  try {
    const browser = await chromium
      .launch()
      .catch(() => chromium.launch({ channel: "chrome" }));
    try {
      const page = await browser.newPage();
      const failedAssets: string[] = [];
      page.on("response", (res) => {
        if (res.url().includes("/marks/") && !res.ok())
          failedAssets.push(res.url());
      });
      await page.goto(base);
      await page.evaluate(() => document.fonts.ready);
      const bytes = await page.evaluate(() =>
        [
          ...performance.getEntriesByType("navigation"),
          ...performance.getEntriesByType("resource"),
        ].reduce(
          (n, r) => n + (r as PerformanceResourceTiming).transferSize,
          0,
        ),
      );
      assert(bytes > 0 && bytes < 200000, "Home transfer: " + bytes);
      console.log("Home transfer (bytes):", bytes);
      const preloads = await page
        .locator('link[rel="preload"][as="font"]')
        .evaluateAll((links) =>
          links.map((link) => link.getAttribute("href")).sort(),
        );
      assert.deepEqual(preloads, ["/fonts/lora.woff2"]);
      const fonts = await page.evaluate(() =>
        performance
          .getEntriesByType("resource")
          .filter((r) => r.name.endsWith(".woff2"))
          .map((r) => ({
            path: new URL(r.name).pathname,
            bytes: (r as PerformanceResourceTiming).encodedBodySize,
          })),
      );
      assert.deepEqual(
        fonts.map((f) => f.path),
        preloads,
      );
      const fontBytes = fonts.reduce((total, f) => total + f.bytes, 0);
      assert(fontBytes > 0 && fontBytes < 120000, "Font bytes: " + fontBytes);
      console.log("Web fonts (bytes):", fontBytes);
      const phone = process.env.CV_PHONE;
      const normalize = (s: string) =>
        s.normalize("NFKC").replace(/[\s•]/g, "");
      for (const rule of redirects) {
        const response = await fetch(base + rule.source, {
          redirect: "manual",
        });
        assert.equal(response.status, 301);
        assert.equal(response.headers.get("location"), rule.destination);
      }
      for (const path of Object.keys(pages)) {
        const res = await page.goto(
          base + (path === "/404" ? "/absent" : path),
        );
        assert.equal(res?.status(), path === "/404" ? 404 : 200);
        const html = await page.content();
        if (phone) assert(!html.includes(phone));
        assert(
          !/\u2014|\[month\]|\[link\]|\[Program name\]|fundrais|pre-seed/i.test(
            html,
          ),
        );
        assert.equal(await page.locator("h1").count(), 1);
        await page.evaluate(() => document.fonts.ready);
        for (const width of [320, 360, 600, 768, 1280, 1920]) {
          await page.setViewportSize({ width, height: 800 });
          assert(
            await page.evaluate(
              () => document.documentElement.scrollWidth <= innerWidth,
            ),
            path + " overflows at " + width,
          );
        }
        const focusable = page.locator("a:visible,button:visible,summary");
        for (let i = 0; i < (await focusable.count()); i++) {
          await page.keyboard.press("Tab");
          assert(
            await focusable
              .nth(i)
              .evaluate(
                (el) =>
                  el === document.activeElement &&
                  getComputedStyle(el).outlineWidth === "2px",
              ),
            path + " focus order or outline at " + i,
          );
        }
        console.log(path, await focusable.count(), "keyboard targets");
        if (path === "/cv") {
          const pdf = await PDFDocument.load(readFileSync("out/resume.pdf"));
          assert.equal(pdf.getPageCount(), 1);
          assert.equal(pdf.getTitle(), pages["/cv"].title);
          const { width, height } = pdf.getPage(0).getSize();
          assert(Math.abs(width - 595) < 1 && Math.abs(height - 842) < 1);
          await page.emulateMedia({ media: "print" });
          await page.evaluate(() => document.fonts.ready);
          const printed = await page.pdf({ preferCSSPageSize: true });
          assert.equal((await PDFDocument.load(printed)).getPageCount(), 1);
          await page.emulateMedia({ media: "screen" });
          const content = await page.locator("main").innerText();
          const extracted = execFileSync(
            "pdftotext",
            ["-layout", "out/resume.pdf", "-"],
            { encoding: "utf8" },
          );
          if (phone) assert(normalize(extracted).includes(normalize(phone)));
          assert(
            normalize(content) ===
              normalize(extracted).replace(
                phone ? "·" + normalize(phone) : "",
                "",
              ),
            "PDF text does not match /cv",
          );
        }
      }
      await page.goto(base);
      await page.evaluate(() => document.fonts.ready);
      assert.equal(
        await page.locator("ol li time").count(),
        published(ledger).length,
      );
      await page
        .context()
        .grantPermissions(["clipboard-read", "clipboard-write"]);
      await page.getByRole("button", { name: "Copy" }).click();
      assert.equal(
        await page.evaluate(() => navigator.clipboard.readText()),
        profile.email,
      );
      await page.getByText("Email copied").waitFor({ state: "attached" });
      await page.getByRole("button", { name: "Copy", exact: true }).waitFor();
      mkdirSync("build", { recursive: true });
      for (const [width, colorScheme] of [
        [1280, "light"],
        [360, "dark"],
      ] as const) {
        await page.mouse.move(0, 0);
        await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
        await page.setViewportSize({ width, height: 800 });
        await page.setViewportSize({
          width,
          height: await page.evaluate(() => document.body.scrollHeight),
        });
        await page.screenshot({ path: `build/home-${width}.png` });
      }
      // A previously saved theme that no longer exists follows the system.
      await page.evaluate(() => localStorage.setItem("duke-theme", "brown"));
      await page.emulateMedia({ colorScheme: "light" });
      await page.reload();
      assert.equal(await page.locator("[data-palette]").count(), 2);
      assert.equal(
        await page.locator("html").getAttribute("data-theme"),
        "white",
      );
      // A deliberate choice overrides the system and survives a new document.
      for (const mode of ["white", "black"]) {
        const choice = page.locator(`[data-palette="${mode}"]`);
        await choice.press("Enter");
        assert.equal(
          await page.locator("html").getAttribute("data-theme"),
          mode,
        );
        assert.equal(await choice.getAttribute("aria-pressed"), "true");
        assert.equal(
          await page.locator('[data-palette][aria-pressed="true"]').count(),
          1,
        );
      }
      await page.goto(base + "/archive");
      assert.equal(
        await page.locator("html").getAttribute("data-theme"),
        "black",
      );
      await page.goto(base + "/cv");
      assert.equal(
        await page.locator("html").getAttribute("data-theme"),
        "black",
      );
      await page.emulateMedia({ media: "print" });
      assert.equal(await page.locator("[data-palette]:visible").count(), 0);
      assert.equal(
        await page.evaluate(
          () => getComputedStyle(document.body).backgroundColor,
        ),
        "rgb(255, 255, 255)",
      );
      const noJs = await browser.newPage({ javaScriptEnabled: false });
      await noJs.goto(base);
      assert.equal(await noJs.locator("button:visible").count(), 0);
      assert(await noJs.locator("footer a").first().isVisible());
      const entries = published(ledger);
      const rows = noJs.locator("ol li a:visible");
      assert.equal(await rows.count(), Math.min(12, entries.length));
      if (entries.length > 12) {
        const summary = noJs.locator("summary");
        assert(
          (await summary.innerText()).includes(
            `Show all entries (${entries.length})`,
          ),
        );
        await summary.press("Enter");
        assert.equal(await summary.innerText(), "Show fewer");
      }
      assert.deepEqual(
        await rows.evaluateAll((links) =>
          links.map((a) => a.getAttribute("href")),
        ),
        entries.map((item) => item.url),
      );
      assert.deepEqual(
        await noJs
          .locator("ol time")
          .evaluateAll((times) => times.map((t) => t.getAttribute("datetime"))),
        entries.map((item) => item.date),
      );
      if (entries.length > 12) {
        await noJs.locator("summary").press("Enter");
        assert.equal(await rows.count(), 12);
      }
      await noJs.goto(base + "/writing");
      assert.deepEqual(
        await noJs
          .locator("main section a")
          .evaluateAll((links) => links.map((a) => a.getAttribute("href"))),
        [...published(writing), ...published(talks)].map((item) => item.url),
      );
      assert.deepEqual(failedAssets, []);
      console.log("Static site checks passed");
    } finally {
      await browser.close();
    }
  } finally {
    server.close();
  }
}
verify().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
