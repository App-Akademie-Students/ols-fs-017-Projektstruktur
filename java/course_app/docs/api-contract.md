# API-Vertrag

Verbindlich für die Python- und die spätere Java-Implementierung. Basis-Pfad: `/api`.
Format: JSON (UTF-8), Feldnamen in `snake_case`. Keine Authentifizierung.

## GET /api/courses

Liefert alle Kurse, aufsteigend nach `id` sortiert.

**200 OK**

```json
[
  { "id": 1, "title": "Python Grundlagen", "description": "Einstieg in Python: ..." }
]
```

| Feld          | Typ     | Beschreibung   |
|---------------|---------|----------------|
| `id`          | integer | ID des Kurses  |
| `title`       | string  | Titel          |
| `description` | string  | Beschreibung   |

## GET /api/bookmarks

Liefert alle Merkeinträge, aufsteigend nach `course_id` sortiert. Ohne Einträge: leeres Array.

**200 OK**

```json
[
  { "course_id": 2, "title": "Web-APIs mit FastAPI" }
]
```

| Feld        | Typ     | Beschreibung                    |
|-------------|---------|---------------------------------|
| `course_id` | integer | ID des gemerkten Kurses         |
| `title`     | string  | Titel des Kurses (aus dem Katalog) |

## PUT /api/bookmarks/{course_id}

Merkt den Kurs vor. Kein Request-Body.

- **Idempotent:** Wiederholtes PUT für denselben Kurs ergibt weiterhin genau einen Eintrag und erneut `204`.
- **204 No Content:** Kurs ist gemerkt; **kein** Antwortkörper.
- **404 Not Found:** Kurs-ID unbekannt; es wird nichts gespeichert. Körper: `{"detail": "Kurs nicht gefunden"}`.
- **422 Unprocessable Entity:** `course_id` ist keine ganze Zahl (Validierungsfehler des Frameworks; Körper-Format ist nicht Teil des Vertrags).

## Nicht Teil des Vertrags

Löschen von Merkeinträgen, Paginierung, Authentifizierung.

## Durch Tests geprüfte Vertragsregeln (Java)

`backend/src/test/java/com/example/course_app/api/ApiContractTest.java` (HTTP, MockMvc, H2 im Arbeitsspeicher):

| Regel | Test |
|-------|------|
| `GET /api/courses`: 200, Felder `id`/`title`/`description`, aufsteigend nach `id` | `coursesAreSortedByIdWithContractFields` |
| `GET /api/bookmarks` ohne Einträge: 200 und `[]` | `bookmarksAreEmptyArrayInitially` |
| `PUT /api/bookmarks/{course_id}`: 204 ohne Körper; Kurs erscheint danach im GET | `putThenGetShowsBookmarkSortedByCourseId` |
| `GET /api/bookmarks`: Felder `course_id` (nicht `courseId`) und `title`, aufsteigend nach `course_id` | `putThenGetShowsBookmarkSortedByCourseId` |
| Wiederholtes PUT: erneut 204, weiterhin genau ein Eintrag | `secondPutCreatesNoSecondEntry` |
| Unbekannte Kurs-ID: 404, Körper `{"detail": "Kurs nicht gefunden"}`, nichts gespeichert | `unknownCourseReturns404AndStoresNothing` |
| `course_id` keine ganze Zahl (z. B. `abc`): 422 | `nonIntegerCourseIdReturns422` |
