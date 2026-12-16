from fastapi import APIRouter, Depends, HTTPException, Response, status
from sqlalchemy.orm import Session

from course_app.bookmarks.repository import BookmarkRepository
from course_app.bookmarks.schemas import BookmarkOut
from course_app.bookmarks.service import BookmarkService, CourseNotFoundError
from course_app.catalog.repository import CourseRepository
from course_app.database import get_session

router = APIRouter(prefix="/api/bookmarks", tags=["bookmarks"])


def get_service(session: Session = Depends(get_session)) -> BookmarkService:
    return BookmarkService(CourseRepository(session), BookmarkRepository(session))


@router.get("", response_model=list[BookmarkOut])
def list_bookmarks(service: BookmarkService = Depends(get_service)):
    return [
        BookmarkOut(course_id=b.course_id, title=b.course.title)
        for b in service.list_bookmarks()
    ]


@router.put("/{course_id}", status_code=status.HTTP_204_NO_CONTENT)
def add_bookmark(course_id: int, service: BookmarkService = Depends(get_service)):
    try:
        service.add_bookmark(course_id)
    except CourseNotFoundError:
        raise HTTPException(status_code=404, detail="Kurs nicht gefunden")
    return Response(status_code=status.HTTP_204_NO_CONTENT)
