import type { DatabaseSync } from "node:sqlite";
import { BOOKMARKS_TABLE_SQL } from "../bookmarks/schema.ts";
import { COURSES_TABLE_SQL } from "../catalog/schema.ts";
import { SAMPLE_COURSES } from "../catalog/seed.ts";
import { DB_PATH, openDatabase } from "./database.ts";

export function initDatabase(db: DatabaseSync): void {
  db.exec(COURSES_TABLE_SQL);
  db.exec(BOOKMARKS_TABLE_SQL);
  const insert = db.prepare(
    "INSERT OR IGNORE INTO courses (id, title, description) VALUES (?, ?, ?)",
  );
  for (const course of SAMPLE_COURSES) {
    insert.run(course.id, course.title, course.description);
  }
}

if (process.argv[1] === import.meta.filename) {
  const db = openDatabase();
  initDatabase(db);
  const { count } = db.prepare("SELECT COUNT(*) AS count FROM courses").get() as {
    count: number;
  };
  db.close();
  console.log(`Datenbank initialisiert: ${DB_PATH} (${count} Kurse)`);
}
