from sqlalchemy import ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship

from course_app.catalog.models import Course
from course_app.database import Base


class Bookmark(Base):
    __tablename__ = "bookmarks"

    course_id: Mapped[int] = mapped_column(
        ForeignKey("courses.id"), primary_key=True, autoincrement=False
    )
    course: Mapped[Course] = relationship(lazy="joined")
