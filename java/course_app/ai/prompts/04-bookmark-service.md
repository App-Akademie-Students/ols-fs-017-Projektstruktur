# Step 4 – Use case "bookmark a course"

## Prompt 1

```text
Schritt 4
Arbeite im Java-Projektstamm java/course_app. Lies AGENTS.md und
implementiere den Anwendungsfall „Kurs merken“.

- catalog/CourseCatalog.java: Biete findById(courseId) als öffentlichen
  Einstiegspunkt des Katalogs an. Delegiere intern an CourseRepository.
- bookmarks/BookmarkService.java: Verwende @Service und Constructor Injection
  mit CourseCatalog und BookmarkRepository.
- addBookmark(courseId): Wirf bei unbekannter Kurs-ID eine CourseNotFoundException.
  Gib bei einem vorhandenen Merkeintrag den vorhandenen Bookmark zurück.
  Speichere andernfalls einen neuen Bookmark. Führe den Ablauf in einer
  Transaktion aus.

Schreibe Unit-Tests mit JUnit und Mockito für eine unbekannte Kurs-ID, einen
erfolgreichen Speichervorgang und wiederholtes Merken. Prüfe, dass bei unbekannter
Kurs-ID und bei vorhandenem Merkeintrag kein save() aufgerufen wird.

Führe .\mvnw.cmd test aus und berichte kurz über die Dateien und das Ergebnis.
Die HTTP-API folgt in Schritt 5.
```

### Checks
- `.\mvnw.cmd test`: 5 tests (3 new in `BookmarkServiceTest`), 0 failures, BUILD SUCCESS.
