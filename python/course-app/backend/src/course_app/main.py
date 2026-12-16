from contextlib import asynccontextmanager

from fastapi import FastAPI

from course_app.bookmarks.router import router as bookmarks_router
from course_app.catalog.router import router as catalog_router
from course_app.init_db import init_db


@asynccontextmanager
async def lifespan(_: FastAPI):
    init_db()
    yield


def create_app(run_init_db: bool = True) -> FastAPI:
    app = FastAPI(title="Course App", lifespan=lifespan if run_init_db else None)
    app.include_router(catalog_router)
    app.include_router(bookmarks_router)
    return app


app = create_app()
