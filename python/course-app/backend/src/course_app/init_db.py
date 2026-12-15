from course_app.bookmarks.models import Bookmark  # noqa: F401  (registriert die Tabelle)
from course_app.catalog.models import Course
from course_app.database import Base, SessionLocal, engine

SAMPLE_COURSES = [
    (1, "Python Grundlagen", "Einstieg in Python: Syntax, Datentypen und Funktionen."),
    (2, "Web-APIs mit FastAPI", "REST-APIs entwerfen, validieren und testen."),
    (3, "Datenbanken mit SQLAlchemy", "Relationale Daten mit dem ORM modellieren."),
]


def init_db() -> None:
    Base.metadata.create_all(engine)
    with SessionLocal() as session:
        for course_id, title, description in SAMPLE_COURSES:
            if session.get(Course, course_id) is None:
                session.add(Course(id=course_id, title=title, description=description))
        session.commit()


if __name__ == "__main__":
    init_db()
    print("Datenbank initialisiert.")
