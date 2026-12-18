import { connection } from "next/server";
import { listBookmarkedCourses } from "@/bookmarks";

// GET /api/bookmarks – ascending by course_id; snake_case fields per contract.
export async function GET() {
  await connection(); // read the database at request time, not at build time
  return Response.json(
    listBookmarkedCourses().map(({ courseId, title }) => ({
      course_id: courseId,
      title,
    })),
  );
}
