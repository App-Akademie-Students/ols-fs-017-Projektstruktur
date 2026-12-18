# Step 6 – Project structure: backend/ and frontend/

## Prompt 1

```text
Arbeite im Projektordner ols-fs-017-Projektstruktur/java/course_app.
Lies AGENTS.md und docs/api-contract.md. Prüfe zuerst die vorhandene
Java-Struktur und finde das React-/Vite-Frontend der Python-Variante.

1. Verschiebe das Spring-Boot-Projekt nach backend/. Verschiebe pom.xml,
   mvnw, mvnw.cmd, .mvn/ und src/ gemeinsam. Prüfe dabei relative Pfade,
   insbesondere den Pfad zur lokalen H2-Datenbank. Erhalte vorhandene Daten.

2. Kopiere das React-/Vite-Frontend der Python-Variante nach frontend/.
   Übernimm Quellcode, Projektkonfiguration und package-lock.json.
   Installiere die Abhängigkeiten über npm ci. Das Python-Frontend
   dient als Kopiervorlage.

3. Konfiguriere den Vite-Proxy für /api. Als Standardziel verwende den
   lokalen Spring-Boot-Port, normalerweise http://127.0.0.1:8080.
   Das Ziel soll sich über API_PROXY_TARGET überschreiben lassen.
   Verwende in src/api.ts weiterhin die relativen /api-URLs und
   die JSON-Felder aus dem bestehenden API-Vertrag.

4. Aktualisiere README.md, AGENTS.md und bei Bedarf .gitignore.
   Dokumentiere die Startbefehle für Windows und macOS/Linux.
   AGENTS.md, CLAUDE.md, docs/ und ai/prompts/ liegen im Stamm
   von java/course_app. Maven läuft in backend/, npm in frontend/.

5. Führe die Maven-Tests per Wrapper und npm run build aus. Prüfe im Browser,
   dass der Kurskatalog lädt, sich ein Kurs merken lässt und der Eintrag
   nach dem Neuladen sichtbar bleibt.

Protokolliere den Auftrag und die Prüfergebnisse nach den Regeln in
AGENTS.md. Zeige zum Abschluss den Verzeichnisbaum und nenne die
ausgeführten Prüfungen mit ihrem Ergebnis.
```

### Notes
- `AGENTS.md`, `CLAUDE.md` and `README.md` live in the repository root (`ols-fs-017-Projektstruktur`), not in `java/course_app`; updated there.
- Step 1 done: `pom.xml`, `mvnw`, `mvnw.cmd`, `.mvn/`, `src/` moved with `git mv`; `data/` (git-ignored H2 files) and `target/` moved by hand to `backend/`. `jdbc:h2:file:./data/course_catalog` is relative to the working directory, so it stays unchanged if the backend starts from `backend/`.
- `.gitignore`: `/data/` -> `/backend/data/`, added `node_modules/`, `frontend/dist/`. `.vscode/launch.json`: `cwd` -> `${workspaceFolder}/backend`. `docs/api-contract.md`: test path -> `backend/src/test/...`.
- Step 2: first attempt blocked (template files were 0 bytes). Prompt for step 2 repeated, then "Versuche jetzt Schritt 2 nochmal"; template was filled by then. Copied `package.json`, `package-lock.json`, `vite.config.ts`, `tsconfig.json`, `index.html`, `src/` to `frontend/`.
- Step 3: `vite.config.ts` proxy `/api` -> `process.env.API_PROXY_TARGET ?? "http://127.0.0.1:8080"`. `src/api.ts` unchanged (relative `/api` URLs, `course_id`).
- No browser tool available in this session; the UI itself was not opened.

### Checks
- Data preserved: `backend/data/` holds `course_app.mv.db`, `course_app.trace.db`, `course_catalog.mv.db`.
- `.\mvnw.cmd test` in `backend/`: 11 tests, 0 failures, BUILD SUCCESS.
- `npm ci` in `frontend/`: 27 packages, 0 vulnerabilities.
- `npm run build` (tsc + vite build): success.
- Via Vite dev proxy (`127.0.0.1:5173/api`, backend started from `backend/`): GET courses -> catalog; PUT bookmarks/1 -> 204; GET bookmarks -> `[{"course_id":1,...}]`; still present after backend restart.
- Browser check (UI click, reload): not run, see note.

## Prompt 2

```text
Versuche jetzt Schritt 2 nochmal.
```

### Checks
- Template files now filled; copied to `frontend/` (see Notes above).

## Prompt 3

```text
prüfe, ob diese punkte erfüllt sind: (Schritte 3, 4, 5 des Auftrags aus Prompt 1)
```

### Checks
- Step 3 fulfilled. Step 4 partly: `AGENTS.md`, `CLAUDE.md`, `README.md` were in the repository root, not in `java/course_app`. Step 5 partly: no browser tool, so the UI check is missing. Log lacked follow-up prompts.

## Prompt 4

```text
ja
```

(Answer to: move `AGENTS.md`, `CLAUDE.md`, `README.md` to `java/course_app`, add follow-up prompts, rerun Maven tests.)

### Notes
- `AGENTS.md` and `CLAUDE.md` moved with `git mv` to `java/course_app`. The Java README text moved to `java/course_app/README.md`; the root `README.md` keeps the overview of all three variants and links to it (Python and Next.js sections stay there).
