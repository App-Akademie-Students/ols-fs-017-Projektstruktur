// Public API of the bookmarks feature. Other features import from "@/bookmarks".
export {
  addBookmark,
  CourseNotFoundError,
  listBookmarkedCourses,
} from "./service.ts";
export type { BookmarkedCourse } from "./service.ts";
