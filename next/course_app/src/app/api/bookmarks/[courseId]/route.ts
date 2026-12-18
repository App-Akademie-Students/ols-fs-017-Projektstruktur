import { addBookmark, CourseNotFoundError } from "@/bookmarks";

// PUT /api/bookmarks/{courseId} – 204 / 404 / 422 per docs/api-contract.md.
export async function PUT(
  _request: Request,
  ctx: RouteContext<"/api/bookmarks/[courseId]">,
) {
  const { courseId: raw } = await ctx.params;
  if (!/^-?\d+$/.test(raw) || !Number.isSafeInteger(Number(raw))) {
    return Response.json(
      { detail: "course_id muss eine ganze Zahl sein" },
      { status: 422 },
    );
  }
  try {
    addBookmark(Number(raw));
  } catch (error) {
    if (error instanceof CourseNotFoundError) {
      return Response.json({ detail: "Kurs nicht gefunden" }, { status: 404 });
    }
    throw error;
  }
  return new Response(null, { status: 204 });
}
