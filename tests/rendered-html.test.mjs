import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const projectRoot = new URL("../", import.meta.url);

test("exports a complete GitHub Pages site", async () => {
  const html = await readFile(new URL("../out/index.html", import.meta.url), "utf8");

  assert.match(html, /<html lang="ko">/i);
  assert.match(html, /DESTINY II/);
  assert.match(html, /빛과 어둠의 연대기/);
  assert.match(html, /수호자/);
  assert.match(html, /og:image/i);
  await access(new URL("../out/og.png", import.meta.url));
  await access(new URL("../out/.nojekyll", import.meta.url));
  await access(new URL("../.github/workflows/deploy-pages.yml", import.meta.url));
  await access(new URL("public/og.png", projectRoot));
});
