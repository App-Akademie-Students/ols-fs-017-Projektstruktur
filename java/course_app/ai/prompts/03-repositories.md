# Step 3 – Repositories and repository integration test

## Prompt 1

```text
Schritt 3
Lies AGENTS.md und ergänze die Repositories in den vorhandenen Fachpaketen:

- catalog/BookRepository.java: Spring-Data-JPA-Repository für Book.
- bookmarks/BookmarkRepository.java: Spring-Data-JPA-Repository für Bookmark.

Erweitere jeweils JpaRepository mit dem ID-Typ der vorhandenen Entity.
Nutze die vorhandenen Methoden findAll, findById und save.

Schreibe einen Repository-Integrationstest mit einer separaten H2-Testdatenbank
im Arbeitsspeicher. Speichere ein Buch und seinen Merkeintrag. Leere nach
dem Flush den JPA-Persistenzkontext und lade den Merkeintrag über die Buch-ID
neu. Prüfe, dass er auf das richtige Buch verweist.

Führe .\mvnw.cmd test aus und berichte kurz über die Dateien und das Ergebnis.
```

### Notes
- `Book` no longer exists (replaced by `Course` in step 2, prompt 3), so `CourseRepository` was created instead of `BookRepository`; "Buch" = Course, ID type `Long`.

### Checks
- `.\mvnw.cmd test`: first run failed (transient `Course`: `save()` merges entities with assigned ID, so the returned instance must be used); fixed in the test.
- `.\mvnw.cmd test` after fix: 2 tests, 0 failures, BUILD SUCCESS.
