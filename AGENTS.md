# AGENTS.md – Course catalog with bookmarks

## Paths
- Work in the Java project root `ols-fs-017-Projektstruktur/java/course_app`.
  All paths in a task are relative to this folder.
- Layout: `backend/` (Spring Boot: `pom.xml`, `mvnw`, `mvnw.cmd`, `.mvn/`, `src/`, `data/`),
  `frontend/` (React/Vite, npm), `docs/` and `ai/prompts/` in the project root.
- Keep the prompt log in `ai/prompts/` in the project root (not in `backend/`).

## Naming and structure
- Use English names for Java packages, classes and methods.
- Organise code by feature: `catalog` and `bookmarks` (below the base package `com.example.course_app`).
- Controllers handle HTTP, services hold the business rules, repositories do the database access.

## Build
- Maven runs in `backend/` (the folder with `pom.xml`) via the wrapper:
  Windows `.\mvnw.cmd`, macOS/Linux `./mvnw`.
- npm runs in `frontend/`: `npm ci`, `npm run dev`, `npm run build`.
- The H2 file `jdbc:h2:file:./data/course_catalog` is relative to the working directory:
  start the backend from `backend/` so the data stays in `backend/data/` (git-ignored).
- Dev setup: Spring Boot on port 8080, Vite dev server proxies `/api` to it
  (override with `API_PROXY_TARGET`). The frontend keeps relative `/api` URLs.

## API contract
- The existing React frontend must run against the Java backend without changes.
- Controllers and DTOs follow `docs/api-contract.md`.
- The HTTP API uses `/api/courses` and `course_id`; Java code uses `Course` and `courseId`.
- HTTP integration tests follow in step 5.

## Workflow
- Work only on the development step named in the task.
- Log the original wording of each task in `ai/prompts/` (relative to the Java project root), one Markdown file per step.
  Append follow-up prompts to the same file in chronological order and note each check with its result.
