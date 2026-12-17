# Step 5 – HTTP API

## Prompt 1

```text
- Ergänze CourseController in catalog und BookmarkController in bookmarks.
- Implementiere GET /api/courses, GET /api/bookmarks und
  PUT /api/bookmarks/{course_id} gemäß API-Vertrag. Übernimm JSON-Felder,
  Sortierung und Statuscodes, damit das React-Frontend kompatibel bleibt.
- Verwende DTOs für die JSON-Antworten. Die Java-Bezeichnung courseId
  wird im JSON als course_id ausgegeben, wo es der Vertrag vorsieht.
- Der BookmarkController delegiert an BookmarkService und übersetzt
  CourseNotFoundException in HTTP 404.
- Prüfe den Vertrag mit HTTP-Integrationstests. Nach PUT erscheint der Kurs
  beim folgenden GET. Ein zweiter PUT erzeugt keinen weiteren Eintrag.
  Eine unbekannte Kurs-ID liefert 404, eine ungültige ID wie abc liefert 422.

Führe .\mvnw.cmd test aus und berichte kurz über das Ergebnis. Halte in
docs/api-contract.md fest, welche Vertragsregeln durch Tests geprüft wurden.
Die Anbindung des React-Frontends folgt in Schritt 6.
```

### Notes
- `docs/api-contract.md` did not exist in `java/course_app`; copied from `python/course-app/docs/api-contract.md` and extended with the tested rules.

### Checks
- `.\mvnw.cmd test`: 11 tests (6 new in `ApiContractTest`), 0 failures, BUILD SUCCESS.
