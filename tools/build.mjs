import { mkdir, cp } from "node:fs/promises";
import { readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { createHash } from "node:crypto";
await mkdir("dist", { recursive: true });
for (const path of [
  "index.html",
  "styles.css",
  "script.js",
  "utils.js",
  "assets",
  "demo",
])
  await cp(path, `dist/${path}`, { recursive: true });
const media = JSON.parse(await readFile("tools/demo-media.json", "utf8"));
const response = await fetch(media.url, {
  signal: AbortSignal.timeout(120000),
});
if (!response.ok)
  throw new Error(`Demo video download failed: HTTP ${response.status}`);
const video = Buffer.from(await response.arrayBuffer());
if (
  video.length !== media.bytes ||
  createHash("sha256").update(video).digest("hex") !== media.sha256
)
  throw new Error("Demo video does not match the verified final submission.");
await mkdir(dirname(`dist/${media.path}`), { recursive: true });
await writeFile(`dist/${media.path}`, video);
console.log(
  "Static site copied to dist/. No application runtime dependencies.",
);
