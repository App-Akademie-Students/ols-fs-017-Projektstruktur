# Open Lab Fullstack – Kurskatalog mit Merkliste

In diesem Open Lab setzen wir dieselbe Mini-App in drei Varianten um – mit Python und FastAPI, Java und Spring Boot sowie TypeScript und Next.js. Nutzer können Kurse im Katalog ansehen und in einer persönlichen Merkliste speichern.

Im Mittelpunkt steht die **Projektstruktur**. Anhand von Katalog und Merkliste vergleichen wir, wie sich Code nach technischen Rollen oder nach fachlichen Funktionen gliedern lässt. Wir schauen, wo Fachlogik und Datenzugriff liegen, wie die Bereiche zusammenarbeiten und welche Konventionen der jeweilige Technologiestack mitbringt.

## Installation und lokaler Start

Klone das Repository, öffne es in VS Code und führe die Befehle in den angegebenen Ordnern aus. Python und Java haben ein getrenntes Backend und Frontend (zwei Terminals). Next.js ist eine einzelne Anwendung.

| Variante | Backend | Frontend | Voraussetzung |
| --- | --- | --- | --- |
| Python mit FastAPI | `python/course-app/backend`, Port 8000 | `python/course-app/frontend`, Port 5173 | Python (siehe `requires-python`), Node.js und npm |
| Java mit Spring Boot | `java/course_app/backend`, Port 8080 | `java/course_app/frontend`, Port 5173 | JDK passend zur `pom.xml`, Node.js und npm |
| Next.js mit TypeScript | in der App enthalten | `next/course_app`, Port 3000 | Node.js 24 oder neuer, npm |

Das Vite-Frontend von Python und Java leitet `/api` an das Backend weiter (Python `http://localhost:8000`, Java `http://127.0.0.1:8080`). Ein anderes Ziel setzt du mit `API_PROXY_TARGET`.

- Windows (PowerShell): `$env:API_PROXY_TARGET="http://127.0.0.1:9090"; npm run dev`
- macOS und Linux: `API_PROXY_TARGET=http://127.0.0.1:9090 npm run dev`

Starte immer zuerst das Backend, dann das Frontend. Öffne danach [http://localhost:5173](http://localhost:5173).

### Python mit FastAPI

**Backend** (Terminal 1, Ordner `python/course-app/backend`, einmalig Umgebung anlegen)

Windows (PowerShell):

```powershell
cd python\course-app\backend
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -e .
.\.venv\Scripts\python.exe -m uvicorn course_app.main:app --port 8000
```

macOS und Linux:

```bash
cd python/course-app/backend
python3 -m venv .venv
.venv/bin/python -m pip install -e .
.venv/bin/python -m uvicorn course_app.main:app --port 8000
```

Mit `--reload` startet der Server bei Codeänderungen neu. Die API-Dokumentation findest du unter [http://localhost:8000/docs](http://localhost:8000/docs).

**Frontend** (Terminal 2, Ordner `python/course-app/frontend`, gleiche Befehle auf allen Systemen)

```bash
cd python/course-app/frontend
npm ci
npm run dev
```

`npm run build` prüft die Typen und erstellt den Produktions-Build.

### Java mit Spring Boot

**Backend** (Terminal 1, Ordner `java/course_app/backend`). Der Maven Wrapper lädt Maven und die Abhängigkeiten bei Bedarf herunter. Starte das Backend immer aus `backend/`, denn die H2-Datenbank liegt relativ zum Arbeitsverzeichnis in `backend/data/`.

Windows (PowerShell):

```powershell
cd java\course_app\backend
.\mvnw.cmd spring-boot:run
```

macOS und Linux:

```bash
cd java/course_app/backend
./mvnw spring-boot:run
```

Tests: `.\mvnw.cmd test` (Windows) bzw. `./mvnw test` (macOS und Linux). In VS Code startest du die Anwendung auch über das **Spring Boot Dashboard** mit dem **Extension Pack for Java** und dem **Spring Boot Extension Pack**.

**Frontend** (Terminal 2, Ordner `java/course_app/frontend`, gleiche Befehle auf allen Systemen)

```bash
cd java/course_app/frontend
npm ci
npm run dev
```

Weitere Details stehen in [java/course_app/README.md](java/course_app/README.md).

### Next.js mit TypeScript

Backend und Frontend sind hier eine Anwendung (Ordner `next/course_app`). Die Befehle gelten für Windows, macOS und Linux.

```bash
cd next/course_app
npm ci
npm run db:init
npm run dev
```

`npm run db:init` legt die SQLite-Datei `data/course_app.db` mit den Beispielkursen an und kann beliebig oft laufen. Falls noch keine `package-lock.json` vorliegt, verwende beim ersten Mal `npm install`. Öffne die App unter [http://localhost:3000](http://localhost:3000).
