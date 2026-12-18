# 04 – Bookmark service

## Prompt 1

Schritt 4
Lies AGENTS.md und implementiere den Anwendungsfall „Kurs merken“.

Stelle in src/catalog/index.ts die öffentliche Funktion
findCourseById(courseId) bereit. Sie nimmt nur die Kurs-ID entgegen
und delegiert intern an das Katalog-Repository.

Implementiere addBookmark(courseId) in src/bookmarks/service.ts.
Importiere findCourseById über @/catalog. Wirf bei einer unbekannten
Kurs-ID einen CourseNotFoundError. Speichere einen gültigen Merkeintrag
über das Bookmark-Repository. Bei erneutem Merken desselben Kurses
soll weiterhin genau ein Merkeintrag existieren.

Schreibe Unit-Tests für den Erfolgsfall, eine unbekannte Kurs-ID und
wiederholtes Merken. Prüfe bei unbekannter ID ausdrücklich, dass das
Bookmark-Repository keinen Schreibauftrag erhält.

Führe die Tests aus und nenne kurz die geänderten Dateien und das
Prüfergebnis. Die HTTP-Anbindung folgt in Schritt 5.

### Notes

- New: `src/catalog/index.ts`, `src/bookmarks/service.ts` (incl. `CourseNotFoundError`), `tests/bookmark-service.test.ts`, `tests/register-alias.mjs` + `tests/alias-hooks.mjs`.
- `node:test` does not know the `@/` alias from `tsconfig.json`, so a small resolve hook (loaded via `--import`) maps `@/x` to `src/x`. `npm test` now runs with `--experimental-test-module-mocks` (for `mock.module`).
- Unit tests mock the bookmark repository (spy + in-memory primary-key set) and the catalog. Idempotency of the real SQL is covered by `tests/repository.test.ts` (`INSERT OR IGNORE`).
- HTTP layer is out of scope (Step 5).

### Checks

| Check | Result |
|---|---|
| `npm test` | OK, 4 passed (3 new service tests + step 3 test) |
| Unknown id: `saveBookmark` call count | 0 |
| `npx tsc --noEmit`, `npm run build` | OK |
| `npm run lint` | 0 errors |
