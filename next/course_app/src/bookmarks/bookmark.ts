export type Bookmark = {
  courseId: number;
};

export const BOOKMARKS_TABLE_SQL = `
CREATE TABLE IF NOT EXISTS bookmarks (
  course_id INTEGER PRIMARY KEY REFERENCES courses(id)
)`;
