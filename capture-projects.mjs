
import { chromium } from "playwright";
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const projects = [
  {
    name: "APX Shoes",
    url: "https://shoes.apxtechnologies.dev",
    file: "apx-shoes.webp",
  },
  {
    name: "APX Clothing",
    url: "https://clothing.apxtechnologies.dev",
    file: "apx-clothing.webp",
  },
  {
    name: "APX Parfume",
    url: "https://parfume.apxtechnologies.dev",
    file: "apx-parfume.webp",
  },
  {
    name: "APX Mobile",
    url: "https://mobile.apxtechnologies.dev",
    file: "apx-mobile.webp",
  },
];

const output = path.resolve("portfolio-previews");

await fs.mkdir(output, { recursive: true });

const browser = await chromium.launch({
  channel: "msedge",
  headless: true,
});

try {
  for (const project of projects) {
    console.log(`Capturing: ${project.name}`);

    const page = await browser.newPage({
      viewport: {
        width: 1920,
        height: 1080,
      },
      deviceScaleFactor: 1,
      locale: "bg-BG",
      reducedMotion: "reduce",
    });

    try {
      const response = await page.goto(project.url, {
        waitUntil: "load",
        timeout: 60000,
      });

      if (!response || !response.ok()) {
        throw new Error(
          `HTTP ${response?.status() ?? "unknown"}`
        );
      }

      await page.evaluate(async () => {
        await document.fonts.ready;

        await Promise.all(
          Array.from(document.images)
            .filter(img => img.loading !== "lazy")
            .map(img => img.decode().catch(() => {}))
        );
      });

      await page.waitForTimeout(1800);

      await page.evaluate(() => {
        window.scrollTo(0, 0);
      });

      const screenshot = await page.screenshot({
        type: "png",
        fullPage: false,
        animations: "disabled",
      });

      await sharp(screenshot)
        .resize(1920, 1080)
        .webp({
          quality: 92,
          effort: 6,
        })
        .toFile(path.join(output, project.file));

      console.log(`SUCCESS: ${project.file}`);
    } catch (error) {
      console.error(`FAILED: ${project.name}`);
      console.error(error.message);
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
}

console.log("Capture process finished.");
