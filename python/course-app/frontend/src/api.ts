export interface Course {
  id: number;
  title: string;
  description: string;
}

export interface Bookmark {
  course_id: number;
  title: string;
}

async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`GET ${url} fehlgeschlagen (${res.status})`);
  return res.json() as Promise<T>;
}

export const fetchCourses = () => getJson<Course[]>("/api/courses");

export const fetchBookmarks = () => getJson<Bookmark[]>("/api/bookmarks");

export async function addBookmark(courseId: number): Promise<void> {
  const res = await fetch(`/api/bookmarks/${courseId}`, { method: "PUT" });
  if (!res.ok) throw new Error(`Merken fehlgeschlagen (${res.status})`);
}
