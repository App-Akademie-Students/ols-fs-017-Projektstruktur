import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { SAMPLE_COURSES } from "../src/catalog/seed.ts";
import { findCourseById, listCourses } from "../src/catalog/repository.ts";
import {
  isBookmarked,
  listBookmarks,
  saveBookmark,
} from "../src/bookmarks/repository.ts";
import { openDatabase } from "../src/db/database.ts";
import { initDatabase } from "../src/db/init.ts";

test("bookmark survives a new connection (separate test database)", () => {
  const dir = mkdtempSync(join(tmpdir(), "course_app_test-"));
  const path = join(dir, "test.db");
  const first = openDatabase(path);
  const second = { db: undefined as ReturnType<typeof openDatabase> | undefined };
  try {
    initDatabase(first);
    assert.deepEqual(listCourses(first), SAMPLE_COURSES);
    assert.deepEqual(findCourseById(2, first), SAMPLE_COURSES[1]);
    assert.equal(findCourseById(99, first), undefined);
    assert.deepEqual(listBookmarks(first), []);
    saveBookmark(2, first);
    saveBookmark(2, first); // idempotent
    assert.throws(() => saveBookmark(99, first), /FOREIGN KEY/);
    first.close();

    second.db = openDatabase(path);
    assert.deepEqual(listBookmarks(second.db), [{ courseId: 2 }]);
    assert.equal(isBookmarked(2, second.db), true);
    assert.equal(isBookmarked(1, second.db), false);
  } finally {
    if (first.isOpen) first.close();
    second.db?.close();
    rmSync(dir, { recursive: true, force: true, maxRetries: 5 });
  }
});
