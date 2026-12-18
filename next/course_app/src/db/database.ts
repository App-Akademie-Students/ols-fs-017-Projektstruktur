import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { DatabaseSync } from "node:sqlite";

export const DB_PATH = resolve(
  /*turbopackIgnore: true*/ process.env.COURSE_APP_DB ?? "data/course_app.db",
);

export function openDatabase(path: string = DB_PATH): DatabaseSync {
  mkdirSync(dirname(path), { recursive: true });
  const db = new DatabaseSync(path);
  db.exec("PRAGMA foreign_keys = ON");
  return db;
}

// Runs `fn` with `db`, or with a short-lived connection to the default database.
export function withDatabase<T>(
  db: DatabaseSync | undefined,
  fn: (db: DatabaseSync) => T,
): T {
  if (db) return fn(db);
  const own = openDatabase();
  try {
    return fn(own);
  } finally {
    own.close();
  }
}
