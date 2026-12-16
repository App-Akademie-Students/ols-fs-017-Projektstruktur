import pytest

from course_app.bookmarks.models import Bookmark
from course_app.bookmarks.service import BookmarkService, CourseNotFoundError
from course_app.catalog.models import Course


class FakeCourseRepository:
    def __init__(self, known_ids: set[int]) -> None:
        self._known_ids = known_ids

    def get(self, course_id: int) -> Course | None:
        if course_id in self._known_ids:
            return Course(id=course_id, title="T", description="d")
        return None


class SpyBookmarkRepository:
    def __init__(self) -> None:
        self.saved: list[int] = []

    def save(self, course_id: int) -> Bookmark:
        self.saved.append(course_id)
        return Bookmark(course_id=course_id)

    def list_all(self) -> list[Bookmark]:
        return [Bookmark(course_id=i) for i in self.saved]


def make_service(known_ids: set[int]):
    bookmarks = SpyBookmarkRepository()
    service = BookmarkService(FakeCourseRepository(known_ids), bookmarks)
    return service, bookmarks


def test_unknown_course_raises_and_does_not_write():
    service, bookmarks = make_service(known_ids={1})

    with pytest.raises(CourseNotFoundError) as exc:
        service.add_bookmark(99)

    assert exc.value.course_id == 99
    assert bookmarks.saved == []


def test_known_course_is_saved():
    service, bookmarks = make_service(known_ids={1})

    result = service.add_bookmark(1)

    assert result.course_id == 1
    assert bookmarks.saved == [1]
