from sqlalchemy import select
from sqlalchemy.orm import Session

from course_app.bookmarks.models import Bookmark


class BookmarkRepository:
    def __init__(self, session: Session) -> None:
        self._session = session

    def get(self, course_id: int) -> Bookmark | None:
        return self._session.get(Bookmark, course_id)

    def list_all(self) -> list[Bookmark]:
        return list(self._session.scalars(select(Bookmark).order_by(Bookmark.course_id)))

    def save(self, course_id: int) -> Bookmark:
        """Speichert einen Merkeintrag; wiederholtes Speichern ist idempotent."""
        bookmark = self.get(course_id)
        if bookmark is None:
            bookmark = Bookmark(course_id=course_id)
            self._session.add(bookmark)
            self._session.commit()
        return bookmark
