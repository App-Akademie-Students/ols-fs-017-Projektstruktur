import { findCourseById } from "@/catalog";
import { listBookmarks, saveBookmark } from "./repository.ts";
import type { Bookmark } from "./types.ts";

export class CourseNotFoundError extends Error {
  readonly courseId: number;

  constructor(courseId: number) {
    super(`Course ${courseId} not found`);
    this.name = "CourseNotFoundError";
    this.courseId = courseId;
  }
}

// Use case "Kurs merken". Saving is idempotent: bookmarking the same course
// again leaves exactly one bookmark.
export function addBookmark(courseId: number): Bookmark {
  if (!findCourseById(courseId)) {
    throw new CourseNotFoundError(courseId);
  }
  return saveBookmark(courseId);
}

export type BookmarkedCourse = { courseId: number; title: string };

// Bookmarks with the course title from the catalog, ascending by course id.
export function listBookmarkedCourses(): BookmarkedCourse[] {
  return listBookmarks().flatMap(({ courseId }) => {
    const course = findCourseById(courseId);
    return course ? [{ courseId, title: course.title }] : [];
  });
}
