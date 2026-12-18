# 05 – HTTP API

## Prompt 1

Schritt 5
Lies AGENTS.md und docs/api-contract.md. Implementiere drei Route Handler
unter src/app/api/:

- courses/route.ts für GET /api/courses
- bookmarks/route.ts für GET /api/bookmarks
- bookmarks/[courseId]/route.ts für PUT /api/bookmarks/{courseId}

Übernimm JSON-Felder, Sortierung und Statuscodes aus dem gemeinsamen
API-Vertrag. Der PUT-Handler delegiert an addBookmark(courseId).

Prüfe über HTTP, dass der Katalog sortiert ist und der Merkeintrag nach
PUT im anschließenden GET erscheint. Prüfe, dass ein zweiter PUT keinen
weiteren Eintrag erzeugt, eine unbekannte ID 404 liefert und abc 422 liefert.

### Notes

- **Missing source:** `docs/api-contract.md` does not exist in the Next.js project. Used `python/course-app/docs/api-contract.md` (the Java copy has the same rules plus a test table); not copied into this project.
- Contract: snake_case JSON; `/api/bookmarks` returns `course_id` and `title` (title from the catalog), ascending by `course_id`; PUT returns 204 without body, 404 `{"detail":"Kurs nicht gefunden"}`, 422 for a non-integer id.
- New public APIs: `listCourses` in `src/catalog/index.ts`; `src/bookmarks/index.ts` (`addBookmark`, `CourseNotFoundError`, `listBookmarkedCourses`). `listBookmarkedCourses` in `service.ts` joins bookmarks with course titles via `@/catalog`.
- `cacheComponents` is enabled, so GET handlers could be prerendered at build time. They call `await connection()` to run at request time (routes show as `ƒ` Dynamic).
- `src/db/database.ts`: added `/*turbopackIgnore: true*/` to silence the build warning about whole-project file tracing for the DB path.
- `tests/bookmark-service.test.ts`: repository mock now also provides `listBookmarks`.
- The database must exist first: `npm run db:init`.

### Checks

Run against `npm run build` + `npm run start` on a fresh DB (`db:init`):

| Check | Result |
|---|---|
| `GET /api/courses` | 200, ids 1, 2, 3 ascending, fields `id`/`title`/`description` |
| `GET /api/bookmarks` initially | 200, `[]` |
| `PUT /api/bookmarks/3`, then `/2` | 204 each |
| `GET /api/bookmarks` | `[{course_id:2,…},{course_id:3,…}]` sorted ascending |
| second `PUT /api/bookmarks/2` | 204, empty body, still 2 entries |
| `PUT /api/bookmarks/99` | 404 `{"detail":"Kurs nicht gefunden"}`, nothing stored |
| `PUT /api/bookmarks/abc` | 422, nothing stored |
| `npm test` | OK, 4 passed |
| `npx tsc --noEmit`, `npm run build` | OK |
| `npm run lint` | 0 errors |
