# Open Lab Fullstack – Bücherkatalog mit Merkliste

In diesem Open Lab setzen wir dieselbe Mini-App in drei Varianten um – mit Python und FastAPI, Java und Spring Boot sowie TypeScript und Next.js. Nutzer können Bücher im Katalog ansehen und in einer persönlichen Merkliste speichern.

Im Mittelpunkt steht die **Projektstruktur**. Anhand von Katalog und Merkliste vergleichen wir, wie sich Code nach technischen Rollen oder nach fachlichen Funktionen gliedern lässt. Wir schauen, wo Fachlogik und Datenzugriff liegen, wie die Bereiche zusammenarbeiten und welche Konventionen der jeweilige Technologiestack mitbringt.

## Installation und lokaler Start

Klone das Repository der gewünschten Variante und öffne es in VS Code. Führe die Befehle im Verzeichnis mit der jeweiligen Projektdatei aus.

| Variante | Voraussetzung | Projektdatei |
| --- | --- | --- |
| Python mit FastAPI | Python in der unter `requires-python` angegebenen Version | `pyproject.toml` |
| Java mit Spring Boot | JDK passend zur Java-Version in der `pom.xml` | `pom.xml` |
| Next.js mit TypeScript | Node.js und npm, passend zur eingesetzten Next.js-Version | `package.json` |

### Python mit FastAPI

Lege eine virtuelle Umgebung an und installiere das Projekt samt Abhängigkeiten mit `pip install -e .`. Das Beispiel verwendet `course_app.main:app` als Einstiegspunkt. Falls das FastAPI-Objekt an anderer Stelle definiert ist, passe den Modulpfad und den Objektnamen im Startbefehl an.

**Windows (PowerShell)**

```powershell
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -e .
.\.venv\Scripts\python.exe -m uvicorn course_app.main:app --reload
```

**macOS und Linux**

```bash
python3 -m venv .venv
.venv/bin/python -m pip install -e .
.venv/bin/python -m uvicorn course_app.main:app --reload
```

Die interaktive API-Dokumentation findest du unter [http://localhost:8000/docs](http://localhost:8000/docs).

### Java mit Spring Boot

Die Java-Variante liegt in `java/course_app` und besteht aus `backend/` (Spring Boot, Maven) und `frontend/` (React mit Vite, npm). `docs/`, `ai/prompts/` und `AGENTS.md` liegen im Projektstamm. Starte das Backend mit dem mitgelieferten Maven Wrapper im Ordner `backend/`. Er lädt bei Bedarf die konfigurierte Maven-Version und die Projektabhängigkeiten herunter. Starte das Backend immer aus `backend/`: Die H2-Datei `./data/course_catalog` liegt relativ zum Arbeitsverzeichnis in `backend/data/`.

**Windows (PowerShell)** – Backend in Terminal 1, Frontend in Terminal 2

```powershell
cd java\course_app\backend
.\mvnw.cmd spring-boot:run

cd java\course_app\frontend
npm ci
npm run dev
```

**macOS und Linux**

```bash
cd java/course_app/backend
./mvnw spring-boot:run

cd java/course_app/frontend
npm ci
npm run dev
```

Tests und Build: `.\mvnw.cmd test` bzw. `./mvnw test` in `backend/`, `npm run build` in `frontend/`.

Das Backend läuft unter [http://localhost:8080](http://localhost:8080). Der Vite-Entwicklungsserver leitet `/api` an `http://127.0.0.1:8080` weiter. Ein anderes Ziel setzt du mit `API_PROXY_TARGET` (PowerShell: `$env:API_PROXY_TARGET="http://127.0.0.1:9090"`, bash: `API_PROXY_TARGET=http://127.0.0.1:9090 npm run dev`). In VS Code kannst du die Anwendung auch über das **Spring Boot Dashboard** starten, wenn das **Extension Pack for Java** und das **Spring Boot Extension Pack** installiert sind.

### Next.js mit TypeScript

Installiere die Abhängigkeiten aus der eingecheckten `package-lock.json` und starte den Entwicklungsserver. Falls noch keine `package-lock.json` vorliegt, verwende beim ersten Mal `npm install`. Die Befehle gelten für Windows, macOS und Linux.

```bash
npm ci
npm run dev
```

Öffne den Bücherkatalog unter [http://localhost:3000](http://localhost:3000).
