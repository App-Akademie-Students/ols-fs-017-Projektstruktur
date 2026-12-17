-- Idempotent seed data (taken from the Python version, init_db.py):
-- a course is only inserted if its id does not exist yet.
INSERT INTO courses (id, title, description)
SELECT 1, 'Python Grundlagen', 'Einstieg in Python: Syntax, Datentypen und Funktionen.'
WHERE NOT EXISTS (SELECT 1 FROM courses WHERE id = 1);

INSERT INTO courses (id, title, description)
SELECT 2, 'Web-APIs mit FastAPI', 'REST-APIs entwerfen, validieren und testen.'
WHERE NOT EXISTS (SELECT 1 FROM courses WHERE id = 2);

INSERT INTO courses (id, title, description)
SELECT 3, 'Datenbanken mit SQLAlchemy', 'Relationale Daten mit dem ORM modellieren.'
WHERE NOT EXISTS (SELECT 1 FROM courses WHERE id = 3);
