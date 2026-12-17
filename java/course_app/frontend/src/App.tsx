import { useCallback, useEffect, useState } from "react";
import { addBookmark, fetchBookmarks, fetchCourses } from "./api";
import type { Bookmark, Course } from "./api";

export default function App() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const [c, b] = await Promise.all([fetchCourses(), fetchBookmarks()]);
      setCourses(c);
      setBookmarks(b);
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function remember(courseId: number) {
    try {
      await addBookmark(courseId);
      setBookmarks(await fetchBookmarks());
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    }
  }

  const bookmarked = new Set(bookmarks.map((b) => b.course_id));

  return (
    <main>
      <h1>Course App</h1>
      {error && <p role="alert" className="error">{error}</p>}
      <div className="columns">
        <section aria-labelledby="catalog-h">
          <h2 id="catalog-h">Kurskatalog</h2>
          <ul>
            {courses.map((c) => (
              <li key={c.id}>
                <div>
                  <strong>{c.title}</strong>
                  <p>{c.description}</p>
                </div>
                <button onClick={() => remember(c.id)} disabled={bookmarked.has(c.id)}>
                  {bookmarked.has(c.id) ? "Gemerkt" : "Merken"}
                </button>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="bookmarks-h">
          <h2 id="bookmarks-h">Merkliste</h2>
          {bookmarks.length === 0 ? (
            <p>Noch keine Kurse gemerkt.</p>
          ) : (
            <ul>
              {bookmarks.map((b) => (
                <li key={b.course_id}>{b.title}</li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}
