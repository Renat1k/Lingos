# Stage 1 Architecture Audit

## Runtime shape

LingOS remains a static, no-build SPA. Classic scripts share one global lexical scope and are loaded in dependency order:

```text
config → data-default → content-schema → state → dom → helpers → sync → auth
→ ai-providers → prompts → ai-studio → ui-settings → vocab → stories
→ lessons → import → builder → app → reveal
```

There is no framework and no bundler. Adding one now would not remove a concrete bottleneck and would increase deployment cost.

## Boundaries

| Boundary | Current owner | Notes |
|---|---|---|
| Constants and translations | `js/config.js` | Keep localized strings through `t()` |
| Content snapshot | `lessons.json` + `js/data-default.js` | Relative fetch, embedded fallback |
| Catalog schema | `js/content-schema.js` | Pure normalize/validate layer |
| State and local persistence | `js/state.js` | Existing keys and formats preserved |
| Navigation | `js/app.js` | Hash routes and global event delegation |
| Learning UI | `js/lessons.js` | Lessons, quizzes, Block Reader, progress |
| Vocabulary/review | `js/vocab.js` | Intervals and word storage |
| Stories/audio | `js/stories.js` | TTS, glossary panel, word highlighting |
| Builder/import | `js/builder.js`, `js/import.js` | Advanced authoring and sanitization |
| Cloud/auth/AI | `js/sync.js`, `js/auth.js`, `js/ai-*.js` | Optional external integrations |

## Fragile points found

- Global script order is an implicit API; a missing earlier script can break later modules.
- `js/lessons.js`, `js/builder.js` and `js/ai-studio.js` are large and mix rendering, state and event handling.
- Lesson content previously had no explicit catalog contract; only `blocks` was guaranteed.
- Imported lesson shape was normalized in two places (`state.js` and `import.js`), which risked drift.
- Global event delegation is mostly safe because handlers use `closest`, but future double-binding must be avoided.
- Existing localStorage keys and review intervals are intentionally unchanged.
- External auth/cloud/AI paths require configured providers and cannot be treated as offline features.

## Stage 1 decisions

- Kept the no-build architecture.
- Added a pure lesson schema/validator and wired it into built-in and imported lesson normalization.
- Preserved all existing content, storage keys and progress semantics.
- Added static and schema tests rather than introducing a framework.
- Documented manual prerequisites for publication.

## Next-stage opportunities

1. Split rendering from state mutations in `lessons.js` and `builder.js` when the next feature requires it.
2. Add an authoring validation screen that displays `validateCatalog()` warnings.
3. Introduce a small repository layer only if storage formats need migration.
4. Add browser-level tests for progress restoration and quiz completion.
