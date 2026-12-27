
import { chromium } from "playwright";
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const output = path.resolve("public/projects/apx-detailing.webp");

const browser = await chromium.launch({
  channel: "msedge",
  headless: true,
});

try {
  const page = await browser.newPage({
    viewport: {
      width: 1920,
      height: 1080,
    },
    deviceScaleFactor: 1,
    locale: "bg-BG",
    reducedMotion: "no-preference",
  });

  const response = await page.goto(
    "https://detailing.apxtechnologies.dev",
    {
      waitUntil: "load",
      timeout: 60000,
    }
  );

  if (!response || !response.ok()) {
    throw new Error("Website unavailable");
  }

  await page.evaluate(async () => {
    await document.fonts.ready;

    await Promise.all(
      Array.from(document.images)
        .filter(img => img.loading !== "lazy")
        .map(img => img.decode().catch(() => {}))
    );
  });

  await page.waitForTimeout(5000);

  await page.evaluate(() => {
    window.scrollTo(0, 0);
    document.querySelectorAll("video").forEach(video => {
      video.pause();
    });
  });

  const screenshot = await page.screenshot({
    type: "png",
    fullPage: false,
    animations: "disabled",
  });

  await fs.copyFile(output, output + ".bak");

  await sharp(screenshot)
    .resize(1920, 1080)
    .webp({
      quality: 94,
      effort: 6,
    })
    .toFile(output);

  console.log("====================================");
  console.log(" APX DETAILING - CAPTURE SUCCESS");
  console.log(" Resolution: 1920 x 1080");
  console.log(" Format: WebP");
  console.log(" Portfolio image updated.");
  console.log("====================================");

} finally {
  await browser.close();
}
