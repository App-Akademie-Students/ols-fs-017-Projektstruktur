# Analyseauftrag: Weg von „Merken“ bis SQLite

Lies AGENTS.md und verfolge den Weg eines Klicks auf „Merken“ durch den Code.
Ändere keine Dateien. Beginne bei `src/bookmarks/bookmark-button.tsx` und gehe
der Reihe nach durch:

1. Client Component: Wann wird der PUT gesendet, was passiert bei Erfolg und bei Fehlern?
2. Route Handler `src/app/api/bookmarks/[courseId]/route.ts`: Validierung der ID, Zuordnung der Fehler zu 204, 404 und 422.
3. Service `src/bookmarks/service.ts`: Prüfung über `@/catalog`, `CourseNotFoundError`, Aufruf des Repositories.
4. Repository `src/bookmarks/repository.ts` und `src/db/database.ts`: SQL, Fremdschlüssel, Idempotenz, Verbindungsverwaltung.
5. Rückweg: `router.refresh()` und `src/app/page.tsx` lesen die Merkliste neu. Warum ist sie danach aktuell?

Beantworte kurz (maximal eine Seite):

- Wo wird welche Eingabe geprüft, und gibt es doppelte oder fehlende Prüfungen?
- Gibt es Race Conditions, etwa bei zwei gleichzeitigen PUTs oder einem Kurs, der zwischen Prüfung und Speichern verschwindet?
- Wie werden unerwartete Fehler (z. B. SQLite gesperrt) an den Client gemeldet?
- Welche Risiken oder Verbesserungen siehst du? Nenne jeweils Datei und Zeile.
