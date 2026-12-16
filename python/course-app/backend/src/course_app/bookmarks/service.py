from course_app.bookmarks.models import Bookmark
from course_app.bookmarks.repository import BookmarkRepository
from course_app.catalog.repository import CourseRepository


class CourseNotFoundError(Exception):
    def __init__(self, course_id: int) -> None:
        super().__init__(f"Kurs {course_id} existiert nicht")
        self.course_id = course_id


class BookmarkService:
    def __init__(
        self, courses: CourseRepository, bookmarks: BookmarkRepository
    ) -> None:
        self._courses = courses
        self._bookmarks = bookmarks

    def add_bookmark(self, course_id: int) -> Bookmark:
        """Merkt einen Kurs vor; wirft CourseNotFoundError bei unbekannter ID."""
        if self._courses.get(course_id) is None:
            raise CourseNotFoundError(course_id)
        return self._bookmarks.save(course_id)

    def list_bookmarks(self) -> list[Bookmark]:
        return self._bookmarks.list_all()
