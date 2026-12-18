import { Suspense } from "react";
import { connection } from "next/server";
import { listBookmarkedCourses } from "@/bookmarks";
import { BookmarkButton } from "@/bookmarks/bookmark-button";
import { listCourses } from "@/catalog";

export default function Home() {
  return (
    <main>
      <h1>Kurskatalog</h1>
      <Suspense fallback={<p>Lädt …</p>}>
        <CourseLists />
      </Suspense>
    </main>
  );
}

// Reads SQLite on the server at request time (never at build time).
async function CourseLists() {
  await connection();
  const courses = listCourses();
  const bookmarks = listBookmarkedCourses();
  const bookmarkedIds = new Set(bookmarks.map((b) => b.courseId));

  return (
    <>
      <section aria-labelledby="catalog-heading">
        <h2 id="catalog-heading">Kurse</h2>
        <ul>
          {courses.map((course) => (
            <li key={course.id}>
              <strong>{course.title}</strong> – {course.description}{" "}
              <BookmarkButton
                courseId={course.id}
                bookmarked={bookmarkedIds.has(course.id)}
              />
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="bookmarks-heading">
        <h2 id="bookmarks-heading">Merkliste</h2>
        {bookmarks.length === 0 ? (
          <p>Noch keine Kurse gemerkt.</p>
        ) : (
          <ul>
            {bookmarks.map((bookmark) => (
              <li key={bookmark.courseId}>{bookmark.title}</li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
