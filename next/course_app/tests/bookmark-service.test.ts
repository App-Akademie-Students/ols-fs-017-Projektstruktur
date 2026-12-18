import assert from "node:assert/strict";
import { beforeEach, mock, test } from "node:test";
import type { Course } from "../src/catalog/types.ts";

const COURSE: Course = { id: 1, title: "Python Grundlagen", description: "x" };

// In-memory stand-in for the bookmark repository: a primary key on course_id.
const stored = new Set<number>();
const saveBookmark = mock.fn((courseId: number) => {
  stored.add(courseId);
  return { courseId };
});
const findCourseById = mock.fn((courseId: number) =>
  courseId === COURSE.id ? COURSE : undefined,
);

mock.module("../src/bookmarks/repository.ts", {
  namedExports: { saveBookmark, listBookmarks: () => [] },
});
mock.module("../src/catalog/index.ts", {
  namedExports: { findCourseById },
});

const { addBookmark, CourseNotFoundError } = await import(
  "../src/bookmarks/service.ts"
);

beforeEach(() => {
  stored.clear();
  saveBookmark.mock.resetCalls();
  findCourseById.mock.resetCalls();
});

test("saves a bookmark for a known course", () => {
  assert.deepEqual(addBookmark(1), { courseId: 1 });
  assert.equal(findCourseById.mock.callCount(), 1);
  assert.deepEqual(saveBookmark.mock.calls.map((c) => c.arguments), [[1]]);
  assert.deepEqual([...stored], [1]);
});

test("throws CourseNotFoundError for an unknown course and does not write", () => {
  assert.throws(
    () => addBookmark(99),
    (error) => error instanceof CourseNotFoundError && error.courseId === 99,
  );
  assert.equal(saveBookmark.mock.callCount(), 0);
  assert.equal(stored.size, 0);
});

test("bookmarking the same course twice keeps exactly one bookmark", () => {
  addBookmark(1);
  addBookmark(1);
  assert.deepEqual([...stored], [1]);
});
