from sqlalchemy import select
from sqlalchemy.orm import Session

from course_app.catalog.models import Course


class CourseRepository:
    def __init__(self, session: Session) -> None:
        self._session = session

    def list_all(self) -> list[Course]:
        return list(self._session.scalars(select(Course).order_by(Course.id)))

    def get(self, course_id: int) -> Course | None:
        return self._session.get(Course, course_id)
