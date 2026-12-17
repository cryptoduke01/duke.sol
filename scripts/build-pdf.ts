import { loadEnvConfig } from "@next/env";
import { chromium } from "playwright";
import { PDFDocument } from "pdf-lib";
import { writeFileSync } from "node:fs";
import { serve } from "./server";

async function buildPdf() {
  loadEnvConfig(process.cwd());
  const { base, server } = await serve();
  try {
    const browser = await chromium
      .launch()
      .catch(() => chromium.launch({ channel: "chrome" }));
    try {
      const page = await browser.newPage();
      await page.emulateMedia({ media: "print" });
      await page.goto(base + "/cv", { waitUntil: "networkidle" });
      await page.locator("[data-contact-line]").evaluate((line, phone) => {
        if (phone) {
          const number = document.createElement("span");
          number.textContent = phone;
          line.append(" · ", number);
        }
      }, process.env.CV_PHONE ?? "");
      await page.evaluate(() => document.fonts.ready);
      const pdf = await page.pdf({
        format: "A4",
        tagged: true,
        printBackground: true,
        preferCSSPageSize: true,
      });
      const documentPdf = await PDFDocument.load(pdf);
      if (documentPdf.getPageCount() !== 1)
        throw new Error("CV exceeds one A4 page");
      writeFileSync("out/resume.pdf", pdf);
      console.log(
        "Created out/resume.pdf (1 A4 page" +
          (process.env.CV_PHONE ? ", with phone" : ", CV_PHONE unset") +
          ")",
      );
    } finally {
      await browser.close();
    }
  } finally {
    server.close();
  }
}
buildPdf().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
