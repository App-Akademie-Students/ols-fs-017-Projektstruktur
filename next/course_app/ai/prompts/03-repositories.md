# 03 – Repositories

## Prompt 1

Schritt 3
Lies AGENTS.md. Implementiere in src/catalog/repository.ts die Funktionen
listCourses() und findCourseById(courseId). Ergänze in
src/bookmarks/repository.ts die Funktionen zum Lesen und Speichern von
Merkeinträgen. Halte den SQLite-Zugriff serverseitig.

Prüfe mit einer separaten SQLite-Testdatenbank, dass ein gespeicherter
Merkeintrag über eine neue Verbindung wieder geladen werden kann.

### Notes

- Catalog: `listCourses()`, `findCourseById(courseId)`. Bookmarks: `listBookmarks()`, `isBookmarked(courseId)`, `saveBookmark(courseId)` (idempotent via `INSERT OR IGNORE`; unknown course -> FOREIGN KEY error).
- Every function takes an optional `db`; without it, `withDatabase()` (in `src/db/database.ts`) opens and closes a connection per call. Tests pass their own connection.
- SQLite access uses `node:sqlite`, which only runs in Node, so it stays server-side. The `server-only` package was not added: it would also break the plain-Node test and `db:init` scripts.
- `node:sqlite` rows have a null prototype; repositories copy them into plain objects.
- Added `npm test` (`node --test "tests/*.test.ts"`); test in `tests/repository.test.ts` uses a temp-dir database.

### Checks

| Check | Result |
|---|---|
| `npm test`: save bookmark, close, reopen with new connection, reload | OK (1 passed) |
| Test also covers: list/find vs. seed data, unknown id -> `undefined`, duplicate save, unknown course -> FOREIGN KEY | OK |
| `npx tsc --noEmit`, `npm run build` | OK |
| `npm run lint` | 0 errors |
