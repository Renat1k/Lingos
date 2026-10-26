# Lesson Catalog Schema

Current version: **1**. Existing lesson files remain valid: all new catalog fields are optional and normalized in memory.

## Catalog root

```json
{
  "meta": { "version": "1" },
  "default_language": "en",
  "languages": {
    "en": {
      "lessons": []
    }
  }
}
```

## Lesson fields

| Field | Required | Purpose |
|---|---:|---|
| `id` | yes | Positive integer, unique inside a language |
| `slug` | no | Stable URL-friendly identifier |
| `title` | yes | Human-readable lesson title |
| `subtitle` / `description` | no | Short learner-facing summary |
| `level` | yes | Existing level label; `cefr` is derived when absent |
| `cefr` | no | One of `A1`, `A2`, `B1`, `B2`, `C1`, `C2` |
| `module` | no | Curriculum section |
| `goals` | no | Array of learner outcomes |
| `prerequisites` | no | Array of required knowledge/skills |
| `completion` | no | Completion policy |
| `blocks` | yes | Ordered lesson content |
| `catalog_only` | no | `true` = the lesson is offered by the lesson catalog but is not pre-installed in the course. Adding it from the catalog creates a normal, editable lesson copy |
| `catalog_visible` | no | `false` hides the lesson from the catalog and the course (legacy option; catalog-only lessons use `catalog_only` instead) |

## Completion policy

```json
{
  "type": "all_blocks",
  "min_quiz_accuracy": 0.7,
  "require_reading": false
}
```

Allowed `type` values: `all_blocks`, `quiz`, `manual`. The field is descriptive today; existing progress storage and review intervals are unchanged.

## Blocks

Supported types: `theory`, `reading_heavy`, `dialogue`, `quiz`, `practice_write`. Each block may keep any existing presentation fields. Quiz questions use `correct` as the zero-based answer index and `explanation` for feedback.

## Validation

`js/content-schema.js` exposes `window.LinguaContent`:

- `normalizeLesson(lesson, fallbackId)`
- `validateLesson(lesson)`
- `validateCatalog(rootData)`
- `completionSummary(lesson)`

Run the schema tests:

```bash
node --test tests/content-schema.test.cjs
```

The validator checks required fields, CEFR values, block types, quiz option counts, answer indexes and duplicate IDs. It never rewrites source content; normalization adds defaults to the runtime copy only.
