# Step 1 b – Project rules

## Prompt 1

```text
Schritt 1 b)
Ergänze im Repository-Stamm eine kurze AGENTS.md für den Bücherkatalog
mit Merkliste. Halte diese Projektregeln fest:

- Verwende englische Namen für Java-Pakete, Klassen und Methoden.
- Gliedere den Code nach Fachfunktion in catalog und bookmarks.
- Controller verarbeiten HTTP, Services enthalten Fachregeln und
  Repositories übernehmen den Datenbankzugriff.
- Verwende den Maven Wrapper im Ordner mit der pom.xml: unter Windows
  .\mvnw.cmd, unter macOS und Linux ./mvnw.
- Das vorhandene React-Frontend soll mit dem Java-Backend ohne Änderungen
  laufen. Halte bei Controllern und DTOs den Vertrag in docs/api-contract.md
  ein. Die HTTP-API verwendet /api/courses und course_id. Im Java-Code
  verwenden wir Book und bookId. Die HTTP-Integrationstests folgen in Schritt 5.
- Bearbeite pro Auftrag den angegebenen Entwicklungsschritt. Protokolliere
  den ursprünglichen Wortlaut des Auftrags unter ai/prompts/ in einer
  Markdown-Datei pro Schritt. Ergänze Folgeprompts in derselben Datei
  in zeitlicher Reihenfolge und notiere die Prüfungen mit ihrem Ergebnis.

Lege im Repository-Stamm CLAUDE.md mit der einzigen Zeile @AGENTS.md an.
Prüfe, ob docs/api-contract.md vorliegt, und melde es, falls die Datei fehlt.

Beginne das Protokoll mit diesem Auftrag in ai/prompts/01b-project-rules.md.
Nenne die angelegten Dateien und warte auf Schritt 2.
```

### Checks
- `AGENTS.md` and `CLAUDE.md` (single line `@AGENTS.md`) created in the repository root: OK.
- `docs/api-contract.md` in the repository root: **missing**. A file exists at `python/course-app/docs/api-contract.md` (not copied, not changed).
