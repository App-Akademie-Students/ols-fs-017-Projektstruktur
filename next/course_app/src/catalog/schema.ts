export const COURSES_TABLE_SQL = `
CREATE TABLE IF NOT EXISTS courses (
  id          INTEGER PRIMARY KEY,
  title       TEXT NOT NULL,
  description TEXT NOT NULL
)`;
