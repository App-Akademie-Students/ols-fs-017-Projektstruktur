// Public API of the catalog feature. Other features import from "@/catalog".
import {
  findCourseById as findCourseByIdInRepository,
  listCourses as listCoursesInRepository,
} from "./repository.ts";

export type { Course } from "./types.ts";

export function listCourses() {
  return listCoursesInRepository();
}

export function findCourseById(courseId: number) {
  return findCourseByIdInRepository(courseId);
}
