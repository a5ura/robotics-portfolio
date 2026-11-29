import { HtmlValidate } from "html-validate";
import { readFile, access } from "node:fs/promises";
import assert from "node:assert/strict";
import { dirname, resolve } from "node:path";
const config = JSON.parse(await readFile(".htmlvalidate.json", "utf8"));
const media = JSON.parse(await readFile("tools/demo-media.json", "utf8"));
for (const file of ["index.html", "demo/index.html"]) {
  const result = await new HtmlValidate(config).validateFile(file);
  if (!result.valid) {
    for (const r of result.results)
      for (const m of r.messages)
        console.error(`${m.line}:${m.column} ${m.ruleId}: ${m.message}`);
    process.exitCode = 1;
  } else console.log("HTML validation passed.");
  const html = await readFile(file, "utf8");
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(ids).size, ids.length, "IDs must be unique");
  for (const m of html.matchAll(/(?:src|href)="([^"#]+)"/g)) {
    if (!/^(https?:|mailto:)/.test(m[1])) {
      const target = resolve(dirname(file), m[1]);
      // The build downloads and hash-verifies this release asset into dist/.
      if (target !== resolve(media.path)) await access(target);
    }
  }
  for (const m of html.matchAll(/href="#([^"]+)"/g))
    assert.ok(ids.includes(m[1]), `Missing target ${m[1]}`);
  console.log("Local assets, unique IDs, and anchor targets passed.");
}
