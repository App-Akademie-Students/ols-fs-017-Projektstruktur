import pytest
from sqlalchemy import create_engine, event
from sqlalchemy.orm import sessionmaker

from course_app.bookmarks.repository import BookmarkRepository
from course_app.catalog.models import Course
from course_app.catalog.repository import CourseRepository
from course_app.database import Base
import course_app.bookmarks.models  # noqa: F401


@pytest.fixture
def session_factory(tmp_path):
    engine = create_engine(f"sqlite:///{(tmp_path / 'test.db').as_posix()}")

    @event.listens_for(engine, "connect")
    def _fk(dbapi_connection, _):
        dbapi_connection.execute("PRAGMA foreign_keys=ON")

    Base.metadata.create_all(engine)
    factory = sessionmaker(bind=engine, expire_on_commit=False)
    with factory() as session:
        session.add_all(
            [Course(id=1, title="A", description="a"), Course(id=2, title="B", description="b")]
        )
        session.commit()
    yield factory
    engine.dispose()


def test_course_repository_lists_and_gets(session_factory):
    with session_factory() as session:
        repo = CourseRepository(session)
        assert [c.id for c in repo.list_all()] == [1, 2]
        assert repo.get(2).title == "B"
        assert repo.get(99) is None


def test_saved_bookmark_is_readable_in_new_session(session_factory):
    with session_factory() as session:
        BookmarkRepository(session).save(1)

    with session_factory() as new_session:
        repo = BookmarkRepository(new_session)
        assert repo.get(1) is not None
        assert [b.course_id for b in repo.list_all()] == [1]


def test_saving_same_course_twice_yields_one_entry(session_factory):
    with session_factory() as session:
        repo = BookmarkRepository(session)
        repo.save(1)
        repo.save(1)

    with session_factory() as new_session:
        assert len(BookmarkRepository(new_session).list_all()) == 1
