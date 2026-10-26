const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const schema = require("../js/content-schema.js");

const catalog = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "lessons.json"), "utf8"));
const lesson = catalog.languages.en.lessons[0];

test("real catalog passes schema validation", () => {
  const report = schema.validateCatalog(catalog);
  assert.equal(report.valid, true, report.errors.join("\n"));
  assert.equal(report.count, 15);
});

test("the English catalog keeps ten CEFR course lessons plus five catalog-only lessons", () => {
  const lessons = catalog.languages.en.lessons;
  const visible = lessons.filter((item) => item.catalog_visible !== false && !item.catalog_only);
  assert.equal(visible.length, 10);
  const catalogOnly = lessons.filter((item) => item.catalog_only);
  assert.equal(catalogOnly.length, 5);
  for (const item of catalogOnly) {
    assert.equal(item.catalog_visible, true, `${item.id}: catalog-only lessons stay visible in the catalog`);
    assert.ok(Array.isArray(item.blocks) && item.blocks.length > 0, `${item.id}: blocks`);
  }
  const levels = visible.map((item) => item.cefr || item.level);
  for (const level of ["A1", "A2", "B1", "B2", "C1"]) {
    assert.equal(levels.filter((item) => item === level).length, 2, `${level} must have two visible lessons`);
  }
  assert.equal(new Set(visible.map((item) => Number(item.id))).size, 10);
  for (const item of visible) {
    assert.ok(Array.isArray(item.goals) && item.goals.length >= 3, `${item.id}: goals`);
    assert.ok(Array.isArray(item.prerequisites) && item.prerequisites.length > 0, `${item.id}: prerequisites`);
    assert.ok(item.blocks.some((block) => block.type === "reading_heavy"), `${item.id}: reading`);
    assert.ok(item.blocks.some((block) => block.type === "practice_write"), `${item.id}: writing`);
    const quiz = item.blocks.find((block) => block.type === "quiz");
    assert.ok(quiz && quiz.questions.length >= 8, `${item.id}: at least 8 exercises`);
  }
});

test("normalization supplies catalog metadata without mutating source", () => {
  const original = JSON.parse(JSON.stringify(lesson));
  const normalized = schema.normalizeLesson(lesson);
  assert.equal(normalized.id, 1);
  assert.equal(normalized.schema_version, 1);
  assert.ok(["A1", "A2", "B1", "B2", "C1", "C2"].includes(normalized.cefr));
  assert.deepEqual(normalized.goals, []);
  assert.deepEqual(normalized.prerequisites, []);
  assert.equal(normalized.completion.type, "all_blocks");
  assert.deepEqual(lesson, original);
});

test("completion defaults and quiz answer indexes are validated", () => {
  const normalized = schema.normalizeLesson(lesson);
  assert.equal(normalized.completion.min_quiz_accuracy, 0.7);
  const broken = schema.normalizeLesson({
    id: 99,
    title: "Broken",
    level: "B1",
    blocks: [{ type: "quiz", questions: [{ question: "Q", options: ["A", "B"], correct: 4 }] }]
  });
  const report = schema.validateLesson(broken);
  assert.equal(report.valid, false);
  assert.ok(report.errors.some((error) => error.includes("answer index")));
});

test("invalid and duplicate lessons are reported", () => {
  const report = schema.validateCatalog({
    default_language: "en",
    lessons: [
      { id: 1, title: "One", level: "A1", blocks: [{ type: "theory" }] },
      { id: 1, title: "Duplicate", level: "A2", blocks: [{ type: "theory" }] },
      { id: 2, title: "", level: "Z9", blocks: [] }
    ]
  });
  assert.equal(report.valid, false);
  assert.ok(report.errors.some((error) => error.includes("duplicate lesson id")));
  assert.ok(report.errors.some((error) => error.includes("title is required")));
});

test("corrupt lesson values fail soft", () => {
  assert.equal(schema.normalizeLesson(null), null);
  assert.equal(schema.normalizeLesson({ id: 1, blocks: [] }), null);
  assert.equal(schema.validateLesson(null).valid, false);
});
