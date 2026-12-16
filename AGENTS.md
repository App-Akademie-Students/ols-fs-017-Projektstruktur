# AGENTS.md – Course catalog with bookmarks

## Paths
- Work in the Java project root `ols-fs-017-Projektstruktur/java/course_app` (the folder with `pom.xml`).
  All paths in a task are relative to this folder.
- Keep the prompt log in `ai/prompts/` below this folder.

## Naming and structure
- Use English names for Java packages, classes and methods.
- Organise code by feature: `catalog` and `bookmarks` (below the base package `com.example.course_app`).
- Controllers handle HTTP, services hold the business rules, repositories do the database access.

## Build
- Use the Maven Wrapper in the folder containing `pom.xml` (`java/course_app`):
  Windows `.\mvnw.cmd`, macOS/Linux `./mvnw`.

## API contract
- The existing React frontend must run against the Java backend without changes.
- Controllers and DTOs follow `docs/api-contract.md`.
- The HTTP API uses `/api/courses` and `course_id`; Java code uses `Course` and `courseId`.
- HTTP integration tests follow in step 5.

## Workflow
- Work only on the development step named in the task.
- Log the original wording of each task in `ai/prompts/` (relative to the Java project root), one Markdown file per step.
  Append follow-up prompts to the same file in chronological order and note each check with its result.
