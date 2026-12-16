from pydantic import BaseModel


class BookmarkOut(BaseModel):
    course_id: int
    title: str
