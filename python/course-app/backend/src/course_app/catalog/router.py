from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from course_app.catalog.repository import CourseRepository
from course_app.catalog.schemas import CourseOut
from course_app.database import get_session

router = APIRouter(prefix="/api/courses", tags=["courses"])


@router.get("", response_model=list[CourseOut])
def list_courses(session: Session = Depends(get_session)):
    return CourseRepository(session).list_all()
