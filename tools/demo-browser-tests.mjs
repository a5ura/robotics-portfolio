import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";

const origin = new URL(process.env.TEST_URL || "http://127.0.0.1:4173/");
const watchdog = setTimeout(() => {
  console.error("Demonstration browser checks exceeded the two-minute limit.");
  process.exit(1);
}, 120000);
watchdog.unref();
const url = new URL("demo/", origin).href;
const media = JSON.parse(
  await readFile(new URL("demo-media.json", import.meta.url), "utf8"),
);
const browser = await chromium.launch({
  ...(process.env.BROWSER_CHANNEL
    ? { channel: process.env.BROWSER_CHANNEL }
    : {}),
  args: ["--mute-audio"],
});
const results = [];
const errors = [];
await mkdir("test-results", { recursive: true });
async function check(name, fn) {
  try {
    await fn();
    results.push({ name, status: "passed" });
    console.log(`PASS ${name}`);
  } catch (error) {
    results.push({ name, status: "failed", error: error.message });
    console.error(`FAIL ${name}: ${error.message}`);
  }
}
try {
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
  });
  const page = await context.newPage();
  page.on("pageerror", (e) => errors.push(e.message));
  await check("Demo and exact final video are publicly served", async () => {
    const response = await page.goto(url);
    assert.equal(response.status(), 200);
    const asset = await page.request.get(new URL(media.path, origin).href);
    assert.equal(asset.status(), 200);
    assert.match(asset.headers()["content-type"], /video\/mp4/);
    const data = await asset.body();
    assert.equal(data.length, media.bytes);
    assert.equal(createHash("sha256").update(data).digest("hex"), media.sha256);
  });
  const video = page.locator("video");
  await check(
    "Native controls, correct dimensions/duration, and no autoplay",
    async () => {
      await page.waitForFunction(
        () => document.querySelector("video").readyState >= 1,
      );
      assert.deepEqual(
        await video.evaluate((v) => ({
          controls: v.controls,
          paused: v.paused,
          autoplay: v.autoplay,
          inline: v.playsInline,
          width: v.videoWidth,
          height: v.videoHeight,
          duration: v.duration,
        })),
        {
          controls: true,
          paused: true,
          autoplay: false,
          inline: true,
          width: 1920,
          height: 1080,
          duration: 176,
        },
      );
    },
  );
  await check(
    "English captions load without duplicating embedded subtitles by default",
    async () => {
      const response = await page.request.get(
        new URL("demo/subtitles.vtt", origin).href,
      );
      assert.equal(response.status(), 200);
      assert.match(response.headers()["content-type"], /text\/vtt/);
      assert.equal(((await response.text()).match(/-->/g) || []).length, 53);
      await video.evaluate((v) => {
        v.textTracks[0].mode = "hidden";
      });
      await page.waitForFunction(
        () => document.querySelector("video").textTracks[0].cues?.length === 53,
      );
      await video.evaluate((v) => {
        v.textTracks[0].mode = "disabled";
      });
      assert.equal(await page.locator("track").getAttribute("srclang"), "en");
      assert.equal(await page.locator("track").getAttribute("default"), null);
    },
  );
  for (const [layout, viewport] of [
    ["desktop", { width: 1920, height: 1080 }],
    ["mobile", { width: 390, height: 844 }],
  ]) {
    await page.setViewportSize(viewport);
    await check(`${layout}: play, pause, resume and volume`, async () => {
      await video.evaluate((v) => {
        v.currentTime = 0;
        v.volume = 0.4;
        return v.play();
      });
      await page.waitForFunction(
        () => document.querySelector("video").currentTime > 0.5,
      );
      await video.evaluate((v) => v.pause());
      const time = await video.evaluate((v) => v.currentTime);
      await page.waitForTimeout(350);
      assert.equal(await video.evaluate((v) => v.currentTime), time);
      assert.equal(await video.evaluate((v) => v.volume), 0.4);
      await video.evaluate((v) => v.play());
      await page.waitForFunction(
        (t) => document.querySelector("video").currentTime > t + 0.3,
        time,
      );
      await video.evaluate((v) => v.pause());
    });
    await check(`${layout}: fullscreen enters and exits`, async () => {
      await video.evaluate((v) => v.requestFullscreen());
      await page.waitForFunction(
        () => document.fullscreenElement === document.querySelector("video"),
      );
      await page.evaluate(() => document.exitFullscreen());
      await page.waitForFunction(() => document.fullscreenElement === null);
    });
    await check(`${layout}: responsive layout and accessibility`, async () => {
      assert.equal(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        true,
      );
      const box = await video.boundingBox();
      assert.ok(box.x >= 0 && box.x + box.width <= viewport.width);
      assert.equal(
        (await new AxeBuilder({ page }).analyze()).violations.length,
        0,
      );
      await page.screenshot({
        path: `test-results/demo-${layout}.png`,
        fullPage: true,
      });
    });
  }
  await check(
    "Seeking and decoding across all ten scenes and successful ending",
    async () => {
      for (const time of [1, 15, 30, 43, 58, 70, 100, 120, 138, 160]) {
        await video.evaluate((v, t) => {
          v.currentTime = t;
        }, time);
        await page.waitForFunction((t) => {
          const v = document.querySelector("video");
          return (
            !v.seeking && v.readyState >= 2 && Math.abs(v.currentTime - t) < 0.1
          );
        }, time);
        assert.equal(await video.evaluate((v) => v.error), null);
      }
      await video.evaluate((v) => {
        v.currentTime = 174.5;
        return v.play();
      });
      await page.waitForFunction(() => document.querySelector("video").ended);
    },
  );
  await check(
    "Project links are present, portfolio resolves, and no runtime errors",
    async () => {
      const links = await page
        .locator("main a")
        .evaluateAll((links) => [...new Set(links.map((a) => a.href))]);
      assert.ok(
        links.includes(
          "https://raw.githubusercontent.com/a5ura/robotics-portfolio/main/docs/CMPS510_Portfolio_Final_Report_Updated.pdf",
        ),
      );
      assert.ok(
        links.includes(
          "https://raw.githubusercontent.com/a5ura/robotics-portfolio/main/docs/CMPS510_Course_Concepts_Reflection_Final.pdf",
        ),
      );
      assert.ok(links.includes("https://github.com/a5ura/robotics-portfolio"));
      assert.ok(links.includes(media.url));
      assert.ok(links.includes(origin.href));
      const response = await page.request.get(origin.href);
      assert.equal(response.ok(), true);
      assert.deepEqual(errors, []);
    },
  );
} finally {
  await writeFile(
    "test-results/demo-summary.json",
    JSON.stringify(
      {
        url,
        results,
        passed: results.filter((r) => r.status === "passed").length,
        failed: results.filter((r) => r.status === "failed").length,
      },
      null,
      2,
    ),
  );
  await browser.close();
}
if (results.some((r) => r.status === "failed")) process.exitCode = 1;
