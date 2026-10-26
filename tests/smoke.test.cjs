const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");

test("critical page targets exist", () => {
  for (const id of ["app", "syncStatus", "settingsModal", "glossPopover", "translationPanel", "reviewModal", "lessonCreateModal"]) {
    assert.match(html, new RegExp(`id=["']${id}["']`), `missing #${id}`);
  }
});

test("page ids are unique", () => {
  const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map((m) => m[1]);
  const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
  assert.deepEqual([...new Set(duplicates)], [], `duplicate ids: ${duplicates.join(", ")}`);
});

test("local assets exist and share one version", () => {
  const versions = [...html.matchAll(/\?v=([0-9.]+)/g)].map((m) => m[1]);
  assert.ok(versions.length > 0, "no versioned assets");
  assert.equal(new Set(versions).size, 1, `mixed asset versions: ${[...new Set(versions)].join(", ")}`);
  const assetPaths = [...html.matchAll(/(?:src|href)=["']((?:js|css)\/[^"?]+)/g)].map((m) => m[1]);
  for (const asset of new Set(assetPaths)) {
    assert.ok(fs.existsSync(path.join(root, asset)), `missing ${asset}`);
  }
  assert.ok(fs.existsSync(path.join(root, "favicon.svg")));
  assert.ok(fs.existsSync(path.join(root, "404.html")));
});

test("favicon is subpath-safe", () => {
  assert.match(html, /href=["']favicon\.svg["']/);
  assert.doesNotMatch(html, /href=["']\/favicon\.svg["']/);
});

test("portfolio screenshots are present", () => {
  const dir = path.join(root, "screenshots");
  const images = fs.readdirSync(dir).filter((name) => name.endsWith(".png")).sort();
  assert.deepEqual(images, [
    "portfolio-catalog-mobile.png",
    "portfolio-catalog.png",
    "portfolio-home-mobile.png",
    "portfolio-home.png",
    "portfolio-lesson.png",
    "portfolio-result.png"
  ]);
  for (const image of images) {
    assert.ok(fs.statSync(path.join(dir, image)).size > 50_000, `${image} looks empty`);
  }
});

test("core learning surfaces remain present", () => {
  const lessons = fs.readFileSync(path.join(root, "js/lessons.js"), "utf8");
  const stories = fs.readFileSync(path.join(root, "js/stories.js"), "utf8");
  assert.ok(html.includes('data-app-section="home"'), "missing home navigation");
  assert.ok(lessons.includes("lesson-reader-bar"), "missing block reader");
  assert.ok(stories.includes("audio-toolbar"), "missing audio player");
  assert.ok(html.includes("glossPopover"), "missing glossary popover");
  assert.ok(html.includes("reviewModal"), "missing flashcard modal");
});
