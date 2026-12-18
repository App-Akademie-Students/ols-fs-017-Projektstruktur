# Course App – Java mit Spring Boot und React/Vite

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


