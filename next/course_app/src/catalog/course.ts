export type Course = {
  id: number;
  title: string;
  description: string;
};

export const COURSES_TABLE_SQL = `
CREATE TABLE IF NOT EXISTS courses (
  id          INTEGER PRIMARY KEY,
  title       TEXT NOT NULL,
  description TEXT NOT NULL
)`;

// Seed data taken from the Python version (backend/src/course_app/init_db.py).
export const SAMPLE_COURSES: readonly Course[] = [
  {
    id: 1,
    title: "Python Grundlagen",
    description: "Einstieg in Python: Syntax, Datentypen und Funktionen.",
  },
  {
    id: 2,
    title: "Web-APIs mit FastAPI",
    description: "REST-APIs entwerfen, validieren und testen.",
  },
  {
    id: 3,
    title: "Datenbanken mit SQLAlchemy",
    description: "Relationale Daten mit dem ORM modellieren.",
  },
];
