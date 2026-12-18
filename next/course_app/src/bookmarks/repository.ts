// Server-side only: uses node:sqlite. Pass `db` to reuse a connection (e.g. tests).
import type { DatabaseSync } from "node:sqlite";
import { withDatabase } from "../db/database.ts";
import type { Bookmark } from "./types.ts";

export function listBookmarks(db?: DatabaseSync): Bookmark[] {
  return withDatabase(db, (d) =>
    d
      .prepare("SELECT course_id FROM bookmarks ORDER BY course_id")
      .all()
      .map((row) => ({ courseId: row.course_id as number })),
  );
}

export function isBookmarked(courseId: number, db?: DatabaseSync): boolean {
  return withDatabase(
    db,
    (d) =>
      d.prepare("SELECT 1 FROM bookmarks WHERE course_id = ?").get(courseId) !==
      undefined,
  );
}

// Idempotent. Throws a FOREIGN KEY error if the course does not exist.
export function saveBookmark(courseId: number, db?: DatabaseSync): Bookmark {
  withDatabase(db, (d) =>
    d.prepare("INSERT OR IGNORE INTO bookmarks (course_id) VALUES (?)").run(courseId),
  );
  return { courseId };
}
