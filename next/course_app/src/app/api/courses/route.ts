import { connection } from "next/server";
import { listCourses } from "@/catalog";

// GET /api/courses – all courses, ascending by id (docs/api-contract.md).
export async function GET() {
  await connection(); // read the database at request time, not at build time
  return Response.json(listCourses());
}
