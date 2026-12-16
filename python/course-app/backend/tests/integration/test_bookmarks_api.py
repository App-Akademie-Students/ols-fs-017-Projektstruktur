import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine, event
from sqlalchemy.orm import sessionmaker

import course_app.bookmarks.models  # noqa: F401
from course_app.catalog.models import Course
from course_app.database import Base, get_session
from course_app.main import create_app


@pytest.fixture
def client(tmp_path):
    engine = create_engine(
        f"sqlite:///{(tmp_path / 'api.db').as_posix()}",
        connect_args={"check_same_thread": False},
    )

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

    def override():
        with factory() as session:
            yield session

    app = create_app(run_init_db=False)
    app.dependency_overrides[get_session] = override
    yield TestClient(app)
    engine.dispose()


def test_lists_courses(client):
    response = client.get("/api/courses")
    assert response.status_code == 200
    assert response.json() == [
        {"id": 1, "title": "A", "description": "a"},
        {"id": 2, "title": "B", "description": "b"},
    ]


def test_put_is_visible_in_following_get(client):
    assert client.get("/api/bookmarks").json() == []

    response = client.put("/api/bookmarks/2")
    assert response.status_code == 204
    assert response.content == b""

    assert client.get("/api/bookmarks").json() == [{"course_id": 2, "title": "B"}]


def test_put_is_idempotent(client):
    assert client.put("/api/bookmarks/1").status_code == 204
    assert client.put("/api/bookmarks/1").status_code == 204
    assert len(client.get("/api/bookmarks").json()) == 1


def test_put_unknown_course_returns_404(client):
    assert client.put("/api/bookmarks/99").status_code == 404
    assert client.get("/api/bookmarks").json() == []
