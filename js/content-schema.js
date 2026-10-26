// LINGUA/OS · lesson catalog schema, normalization and validation
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.LinguaContent = api;
})(typeof window !== "undefined" ? window : null, function () {
  "use strict";

  const SCHEMA_VERSION = 1;
  const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];
  const BLOCK_TYPES = ["theory", "reading_heavy", "dialogue", "quiz", "practice_write"];
  const COMPLETION_TYPES = ["all_blocks", "quiz", "manual"];

  const DEFAULT_COMPLETION = {
    type: "all_blocks",
    min_quiz_accuracy: 0.7,
    require_reading: false
  };

  function text(value) {
    return String(value == null ? "" : value).trim();
  }

  function stringList(value) {
    if (!Array.isArray(value)) return [];
    return [...new Set(value.map(text).filter(Boolean))];
  }

  function cefrLevel(value) {
    const source = text(value).toUpperCase();
    const match = source.match(/\b(A1|A2|B1|B2|C1|C2)\b/);
    return match ? match[1] : "";
  }

  function normalizeCompletion(value) {
    const source = value && typeof value === "object" ? value : {};
    const type = COMPLETION_TYPES.includes(source.type) ? source.type : DEFAULT_COMPLETION.type;
    const accuracy = Number(source.min_quiz_accuracy);
    return {
      type,
      min_quiz_accuracy: Number.isFinite(accuracy) ? Math.max(0, Math.min(1, accuracy)) : DEFAULT_COMPLETION.min_quiz_accuracy,
      require_reading: Boolean(source.require_reading)
    };
  }

  function normalizeLesson(lesson, fallbackId) {
    if (!lesson || typeof lesson !== "object" || Array.isArray(lesson)) return null;
    const blocks = Array.isArray(lesson.blocks) ? lesson.blocks : Array.isArray(lesson.content_blocks) ? lesson.content_blocks : [];
    if (!blocks.length) return null;
    const numericId = Number(lesson.id);
    const id = Number.isFinite(numericId) && numericId > 0 ? numericId : Number(fallbackId) || 0;
    return {
      ...lesson,
      schema_version: Number.isInteger(Number(lesson.schema_version)) && Number(lesson.schema_version) > 0
        ? Number(lesson.schema_version)
        : SCHEMA_VERSION,
      id,
      slug: text(lesson.slug || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
      title: text(lesson.title || (id ? `Lesson ${id}` : "Untitled lesson")),
      cefr: cefrLevel(lesson.cefr || lesson.level) || "B1",
      goals: stringList(lesson.goals || lesson.objectives),
      prerequisites: stringList(lesson.prerequisites),
      completion: normalizeCompletion(lesson.completion),
      blocks
    };
  }

  function validateLesson(lesson) {
    const errors = [];
    const warnings = [];
    if (!lesson || typeof lesson !== "object") {
      return { valid: false, errors: ["lesson must be an object"], warnings };
    }
    const id = Number(lesson.id);
    if (!Number.isFinite(id) || id <= 0) errors.push("id must be a positive number");
    if (!text(lesson.title)) errors.push("title is required");
    if (!LEVELS.includes(cefrLevel(lesson.cefr || lesson.level))) errors.push("cefr/level must contain A1–C2");
    if (!Array.isArray(lesson.blocks) || !lesson.blocks.length) errors.push("blocks must not be empty");
    if (!Array.isArray(lesson.goals)) warnings.push("goals is not an array");
    if (!Array.isArray(lesson.prerequisites)) warnings.push("prerequisites is not an array");
    if (!lesson.completion || !COMPLETION_TYPES.includes(lesson.completion.type)) warnings.push("completion type is missing or unknown");

    (Array.isArray(lesson.blocks) ? lesson.blocks : []).forEach((block, index) => {
      if (!block || typeof block !== "object") {
        errors.push(`block ${index + 1} must be an object`);
        return;
      }
      if (!BLOCK_TYPES.includes(block.type)) errors.push(`block ${index + 1} has unknown type: ${text(block.type) || "—"}`);
      if (block.type === "quiz") {
        const questions = Array.isArray(block.questions) ? block.questions : [];
        if (!questions.length) errors.push(`quiz block ${index + 1} has no questions`);
        questions.forEach((question, qIndex) => {
          const options = Array.isArray(question?.options) ? question.options : [];
          if (options.length < 2) errors.push(`quiz block ${index + 1}, question ${qIndex + 1}: at least two options required`);
          const answer = Number(question?.correct ?? question?.answer);
          if (!Number.isInteger(answer) || answer < 0 || answer >= options.length) {
            errors.push(`quiz block ${index + 1}, question ${qIndex + 1}: answer index is invalid`);
          }
        });
      }
      if (block.type === "reading_heavy" && !text(block.text)) warnings.push(`reading block ${index + 1} is empty`);
    });

    return { valid: errors.length === 0, errors, warnings };
  }

  function validateCatalog(rootData) {
    const lessons = [];
    if (rootData?.languages && typeof rootData.languages === "object") {
      Object.entries(rootData.languages).forEach(([language, pack]) => {
        (Array.isArray(pack?.lessons) ? pack.lessons : []).forEach((lesson) => lessons.push({ language, lesson }));
      });
    } else if (Array.isArray(rootData?.lessons)) {
      rootData.lessons.forEach((lesson) => lessons.push({ language: rootData.default_language || "", lesson }));
    }
    const errors = [];
    const warnings = [];
    const seen = new Set();
    lessons.forEach(({ language, lesson }) => {
      if (!text(lesson?.title)) errors.push(`${language || "catalog"} / lesson ${text(lesson?.id) || "?"}: title is required`);
      const normalized = normalizeLesson(lesson);
      const result = normalized ? validateLesson(normalized) : { valid: false, errors: ["lesson could not be normalized"], warnings: [] };
      result.errors.forEach((error) => errors.push(`${language || "catalog"} / ${text(lesson?.title) || "lesson"}: ${error}`));
      result.warnings.forEach((warning) => warnings.push(`${language || "catalog"} / ${text(lesson?.title) || "lesson"}: ${warning}`));
      if (normalized) {
        const key = `${language}:${normalized.id}`;
        if (seen.has(key)) errors.push(`${language || "catalog"}: duplicate lesson id ${normalized.id}`);
        seen.add(key);
      }
    });
    return { valid: errors.length === 0, errors, warnings, count: lessons.length };
  }

  function completionSummary(lesson) {
    const normalized = normalizeLesson(lesson);
    if (!normalized) return null;
    return {
      type: normalized.completion.type,
      blocks: normalized.blocks.length,
      quizBlocks: normalized.blocks.filter((block) => block?.type === "quiz").length,
      minQuizAccuracy: normalized.completion.min_quiz_accuracy,
      requireReading: normalized.completion.require_reading
    };
  }

  return {
    SCHEMA_VERSION,
    LEVELS,
    BLOCK_TYPES,
    normalizeLesson,
    validateLesson,
    validateCatalog,
    completionSummary
  };
});
