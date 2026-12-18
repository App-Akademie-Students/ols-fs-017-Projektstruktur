// Server-side only: uses node:sqlite. Pass `db` to reuse a connection (e.g. tests).
import type { DatabaseSync } from "node:sqlite";
import { withDatabase } from "../db/database.ts";
import type { Course } from "./types.ts";

export function listCourses(db?: DatabaseSync): Course[] {
  return withDatabase(db, (d) =>
    d
      .prepare("SELECT id, title, description FROM courses ORDER BY id")
      .all()
      .map((row) => ({ ...row }) as Course),
  );
}

export function findCourseById(
  courseId: number,
  db?: DatabaseSync,
): Course | undefined {
  return withDatabase(db, (d) => {
    const row = d
      .prepare("SELECT id, title, description FROM courses WHERE id = ?")
      .get(courseId);
    return row ? ({ ...row } as Course) : undefined;
  });
}
