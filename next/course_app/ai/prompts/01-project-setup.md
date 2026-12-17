# 01 – Project setup

## Prompt 1

Schritt 1
Arbeite im vorgesehenen Next.js-Projektordner und nenne seinen Pfad.
Lege das Grundgerüst mit TypeScript, App Router und src/ an. Setze eine
Startseite mit der Überschrift „Kurskatalog“ um und prüfe, ob sie läuft.

Lege im Projektordner neben package.json eine AGENTS.md mit diesen Regeln an:
- Verwende englische Bezeichner im Code und deutsche Texte in der Oberfläche.
- Gliedere den Code nach Fachfunktion in catalog und bookmarks.
- Bearbeite pro Auftrag den angegebenen Entwicklungsschritt.
- Protokolliere jeden Entwicklungsauftrag mit seinem ursprünglichen Wortlaut
  unter ai/prompts/, relativ zum Projektordner mit package.json.
- Verwende eine Markdown-Datei pro Schritt nach dem Muster
  NN-kurzer-englischer-titel.md, zum Beispiel 04-bookmark-service.md.
- Ergänze Folgeprompts in derselben Datei in zeitlicher Reihenfolge.
  Halte fest, welche Prüfungen ausgeführt wurden und mit welchem Ergebnis.

Lege daneben CLAUDE.md mit der einzigen Zeile @AGENTS.md an.
Beginne das Protokoll mit diesem Auftrag in ai/prompts/01-project-setup.md.

Zeige den Verzeichnisbaum und erkläre kurz package.json,
src/app/layout.tsx und src/app/page.tsx.

### Checks

| Check | Result |
|---|---|
| `create-next-app` (TypeScript, App Router, `src/`, ESLint, npm) | OK, Next.js 16.5.3 |
| `npm run lint` | OK, no findings |
| `npx tsc --noEmit` | OK, no errors |
| `npm run build` | OK, routes `/` and `/_not-found` prerendered |
| `next start -p 3100`, `GET /` | HTTP 200, contains `<h1>Kurskatalog</h1>` and `lang="de"` |
