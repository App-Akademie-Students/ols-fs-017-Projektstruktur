# Step 2 – Data model and database initialisation

## Prompt 1

```text
Schritt 2
Lies AGENTS.md und setze für Schritt 2 das Datenmodell und die
Datenbankinitialisierung um.

- catalog/Book.java: JPA-Entity für books mit id, title und description.
- bookmarks/Bookmark.java: JPA-Entity für bookmarks. book_id ist
  Primärschlüssel und Fremdschlüssel auf books.id. Bilde die optionale
  One-to-One-Beziehung mit @OneToOne und @MapsId ab.
- application.properties: Konfiguriere eine dateibasierte H2-Datenbank.
- data.sql: Füge drei Beispielbücher ein. Bei erneutem Start sollen
  vorhandene Daten erhalten bleiben und keine Duplikate entstehen.
- .gitignore: Schließe die lokal erzeugten H2-Dateien aus.

Starte die Anwendung zweimal und prüfe Tabellen, Schlüssel und Beispieldaten.
Nenne kurz die geänderten Dateien und das Prüfergebnis. Repositories,
Services und Controller folgen in späteren Schritten. Warte auf Schritt 3.
```

### Checks
- `.\mvnw.cmd spring-boot:run` twice: both starts succeeded (port 8080), processes stopped afterwards.
- H2 shell on `./data/course_app`: tables `BOOKS` (ID, TITLE, DESCRIPTION) and `BOOKMARKS` (BOOK_ID); PK on both; FK `BOOKMARKS.BOOK_ID` -> `BOOKS.ID`.
- `books` holds exactly 3 rows after the second start (no duplicates).
- `data/` is ignored by git (`git check-ignore`).

## Prompt 2 (path rule and move)

```text
Arbeite im Java-Projektstamm ols-fs-017-Projektstruktur/java/course_app.
Das ist der Ordner mit der pom.xml. Alle Pfade in diesem Auftrag sind
relativ zu diesem Ordner. Lege das Prompt-Protokoll unter ai/prompts/ an
und halte diese Pfadregel auch in AGENTS.md fest.

Verschiebe die Prompt-Dateien der Java-Variante aus dem ai/-Ordner im
Stamm von ols-fs-017-Projektstruktur nach java/course_app/ai/prompts/.
Falls dort bereits eine gleichnamige Datei liegt, führe die Einträge
zusammen. Prüfe anschließend, dass die Java-Promptdateien unter
java/course_app/ai/prompts/ liegen.
```

### Checks
- Moved `01b-project-rules.md` and `02-data-model.md` to `java/course_app/ai/prompts/`; no name clashes, so no merge needed. Old root `ai/` removed.
- Path rule added to `AGENTS.md`.

## Prompt 3 (switch to Course, Python data model)

```text
Lies AGENTS.md und passe den bisherigen Entwurf in Schritt 2 an das
Datenmodell der Python-Version an.

- catalog/Course.java: Ersetze Book durch die JPA-Entity Course.
  Die Tabelle courses enthält id, title und description.
- bookmarks/Bookmark.java: Verwende course_id als Primärschlüssel
  und Fremdschlüssel auf courses.id. Jeder Bookmark gehört mit
  @OneToOne und @MapsId zu genau einem Course.
- application.properties: Verwende eine dateibasierte H2-Datenbank.
  Falls bereits eine Datenbankdatei für den Buchentwurf existiert,
  verwende für den Kurskatalog eine neue Datei.
- data.sql: Übernimm nach Möglichkeit die drei Beispielkurse samt IDs,
  Titeln und Beschreibungen aus der Python-Version. Melde fehlende
  Quelldaten. Bei erneutem Start entstehen keine Duplikate.
- .gitignore: Schließe die lokal erzeugten H2-Dateien aus.
- AGENTS.md: Verwende in den Projektregeln Course und courseId.

Starte die Anwendung zweimal und prüfe Tabellen, Schlüssel und
Beispieldaten. Nenne die geänderten Dateien und das Prüfergebnis.
Warte auf Schritt 3.
```

### Checks
- Source data found in `python/course-app/backend/src/course_app/init_db.py` (ids 1-3); matches the Python `course_app.db`.
- Two runs of `.\mvnw.cmd spring-boot:run` on new file `./data/course_catalog`: both started, processes stopped.
- H2 shell: `COURSES(ID, TITLE, DESCRIPTION)`, `BOOKMARKS(COURSE_ID)`; PKs on both; FK `BOOKMARKS.COURSE_ID` -> `COURSES.ID`; exactly 3 courses after the second start.
- Old book draft files (`data/course_app.*`) left untouched; ignored by git.
