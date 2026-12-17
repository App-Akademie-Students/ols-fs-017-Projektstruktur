# 02 – Database schema

## Prompt 1

Schritt 2
Lies AGENTS.md. Definiere zuerst den Typ Course mit id, title und
description sowie die SQLite-Tabelle courses. Übernimm die drei
Beispielkurse aus der Python-Variante. Melde fehlende Quelldaten.

Ergänze danach den Typ Bookmark und die Tabelle bookmarks. Deren
course_id ist Primärschlüssel und Fremdschlüssel auf courses.id.

Ergänze einen Initialisierungsbefehl für Schema und Seed-Daten.
Führe ihn zweimal aus und prüfe, dass keine Duplikate entstehen.
Dokumentiere den Befehl im README und trage die lokale SQLite-Datei
in .gitignore ein.

### Notes

- Source data: `python/course-app/backend/src/course_app/init_db.py` (`SAMPLE_COURSES`). All three courses with id, title and description were present; no source data missing.
- Driver: built-in `node:sqlite` (Node 24), so no native dependency. `@types/node` raised to `^24` for its typings; `"type": "module"` added so `node src/db/init.ts` runs without warnings; `allowImportingTsExtensions` enabled in `tsconfig.json`.

### Checks

| Check | Result |
|---|---|
| `npm run db:init` on a fresh DB | OK, 3 courses |
| `npm run db:init` a second time | OK, still 3 courses (`INSERT OR IGNORE`, `CREATE TABLE IF NOT EXISTS`) |
| Insert bookmark with unknown `course_id` 99 | rejected: `FOREIGN KEY constraint failed` |
| Insert bookmark `course_id` 1 twice | second rejected: `UNIQUE constraint failed: bookmarks.course_id` |
| `npx tsc --noEmit`, `npm run lint`, `npm run build` | OK |
| `git check-ignore data/course_app.db` | ignored via `/data/` |
