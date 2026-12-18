# 02 – Database schema

## Prompt 1

Lies AGENTS.md.

Definiere die fachlichen Datenmodelle Course und Bookmark
als TypeScript-Typen.

Course enthält id, title und description.
Bookmark enthält courseId.

Trenne innerhalb der Fachmodule folgende Verantwortlichkeiten:

- types.ts: fachliche Datenmodelle
- schema.ts: SQL-Definitionen der SQLite-Tabellen
- seed.ts: Beispieldaten, sofern erforderlich

Definiere die SQLite-Tabellen courses und bookmarks.
In bookmarks ist course_id Primärschlüssel und
Fremdschlüssel auf courses.id.

Übernimm die drei Beispielkurse aus der Python-Variante.
Melde fehlende Quelldaten.

Ergänze unter src/db einen zentralen Initialisierungsbefehl
für Schema und Seed-Daten.

Führe ihn zweimal aus und prüfe, dass keine Duplikate entstehen.

Dokumentiere den Befehl im README und trage die lokale
SQLite-Datei in .gitignore ein.

### Notes

- Source data: `python/course-app/backend/src/course_app/init_db.py` (`SAMPLE_COURSES`). All three courses with id, title and description were present; no source data missing.
- Files: `src/catalog/{types,schema,seed}.ts`, `src/bookmarks/{types,schema}.ts` (no seed data needed for bookmarks), `src/db/database.ts` (connection), `src/db/init.ts` (central init).
- Driver: built-in `node:sqlite` (Node 24). Command: `npm run db:init`.

### Checks

| Check | Result |
|---|---|
| `npm run db:init` on a fresh DB | OK, 3 courses |
| `npm run db:init` a second time | OK, still 3 courses, 3 distinct ids |
| Insert bookmark with unknown `course_id` 99 | rejected: `FOREIGN KEY constraint failed` |
| Insert bookmark `course_id` 1 twice | second rejected: `UNIQUE constraint failed: bookmarks.course_id` |
| `npx tsc --noEmit`, `npm run build` | OK |
| `npm run lint` | 0 errors |
| `git check-ignore data/course_app.db` | ignored via `/data/` |

## Prompt 2

Identical wording to Prompt 1 (re-sent unchanged). No further code change was needed.

### Notes

- State from Prompt 1 re-verified as already complete: `types.ts`/`schema.ts`/`seed.ts` per feature module, `src/db/init.ts`, README section, `.gitignore` entry.

### Checks

| Check | Result |
|---|---|
| `npm run db:init` twice on a fresh DB | OK, 3 courses both times |
| `npx tsc --noEmit` | OK |
