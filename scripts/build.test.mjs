import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
const routes = [
  "",
  "about",
  "services",
  "menus",
  "packages",
  "gallery",
  "quote",
  "contact",
  "privacy",
];
const base = process.env.DEPLOY_BASE || "/";
test("all route documents have distinct titles and descriptions", () => {
  const titles = new Set();
  const descriptions = new Set();
  for (const route of routes) {
    const html = fs.readFileSync(
      `dist/${route ? route + "/" : ""}index.html`,
      "utf8",
    );
    titles.add(html.match(/<title>(.*?)<\/title>/)[1]);
    descriptions.add(html.match(/name="description" content="(.*?)"/)[1]);
    assert.match(html, /og:title/);
    assert.match(html, /og:image/);
  }
  assert.equal(titles.size, routes.length);
  assert.equal(descriptions.size, routes.length);
});
test("all emitted same-origin scripts styles and icons exist under the deployment base", () => {
  for (const route of routes) {
    const html = fs.readFileSync(
      `dist/${route ? route + "/" : ""}index.html`,
      "utf8",
    );
    for (const [, url] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
      if (!url.startsWith("/") || url.startsWith("//")) continue;
      assert.ok(url.startsWith(base), url);
      assert.ok(fs.existsSync("dist/" + url.slice(base.length)), url);
    }
  }
});
test("fallback, manifest and robots exist and sitemap contains only configured origin", () => {
  for (const path of [
    "404.html",
    "robots.txt",
    "sitemap.xml",
    "manifest.webmanifest",
  ])
    assert.ok(fs.existsSync("dist/" + path));
  const xml = fs.readFileSync("dist/sitemap.xml", "utf8");
  if (process.env.SITE_URL)
    assert.equal((xml.match(/<loc>/g) || []).length, routes.length);
  else assert.match(fs.readFileSync("dist/robots.txt", "utf8"), /Disallow: \//);
});
