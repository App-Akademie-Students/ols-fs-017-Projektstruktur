# 06 – Frontend

## Prompt 1

Schritt 6
Lies AGENTS.md und docs/api-contract.md. Lade Kurskatalog und Merkliste
in src/app/page.tsx über die serverseitigen Funktionen. Zeige beide
Listen auf der Startseite.

Ergänze eine Client Component für den Button „Merken“. Sie sendet den
PUT-Request und aktualisiert nach Erfolg die Ansicht. Prüfe im Browser,
dass der Kurs in der Merkliste erscheint und nach dem Neuladen sichtbar
bleibt. Führe npm run build aus und ergänze die Startbefehle im README.

Erstelle ai/prompts/review-bookmark-flow.md als kurzen Analyseauftrag
zum Weg vom Klick über Route Handler, Service und Repository bis SQLite.

### Notes

- `src/app/page.tsx` (Server Component) reads `listCourses()` and `listBookmarkedCourses()` directly. With `cacheComponents` the DB read lives in an async component after `await connection()`, wrapped in `<Suspense>`, so it runs at request time (build shows `◐` Partial Prerender).
- `src/bookmarks/bookmark-button.tsx` (`"use client"`): PUT via `fetch`, then `router.refresh()` in a transition. Button shows „Gemerkt“ (disabled) for already bookmarked courses and an error text on failure. Imported by its file path, not via `@/bookmarks`, so no server code ends up in the client bundle.
- README: new section „Starten“. Analysis task written to `ai/prompts/review-bookmark-flow.md` (not executed; it was only to be created).
- Browser check: headless Chrome driven over the DevTools protocol with a small script (no Playwright installed); the script lived in the scratchpad and is not part of the project.

### Checks

| Check | Result |
|---|---|
| `npm run build` | OK; `/` is `◐` Partial Prerender, API routes `ƒ` |
| Browser, fresh DB: Merkliste initially | „Noch keine Kurse gemerkt.“ |
| Click „Merken“ on „Web-APIs mit FastAPI“ | appears in Merkliste, button becomes „Gemerkt“ (disabled) |
| Reload page | Merkliste still shows „Web-APIs mit FastAPI“ |
| `npx tsc --noEmit` | OK |
| `npm run lint` | 0 errors |
