"""
User Progress API endpoints.
"""

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload
from typing import List

from app.db.session import get_db
from app.db.models import UserProgress, Module, Course, User
from app.api.auth import get_current_active_user
from pydantic import BaseModel
from datetime import datetime


router = APIRouter(prefix="/progress", tags=["progress"])


class ProgressBase(BaseModel):
    module_id: int
    completed: bool = False
    score: Optional[float] = None
    time_spent_seconds: int = 0


class ProgressCreate(ProgressBase):
    pass


class ProgressUpdate(BaseModel):
    completed: bool | None = None
    score: Optional[float] = None
    time_spent_seconds: int | None = None


class ProgressResponse(ProgressBase):
    id: int
    user_id: int
    last_accessed: datetime
    module: dict = {}
    course: dict = {}

    class Config:
        from_attributes = True


@router.get("", response_model=List[ProgressResponse])
async def get_my_progress(
    course_slug: Optional[str] = None,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    query = (
        select(UserProgress)
        .options(selectinload(UserProgress.module).selectinload(Module.course))
        .where(UserProgress.user_id == current_user.id)
    )

    if course_slug:
        query = query.join(Module).join(Course).where(Course.slug == course_slug)

    result = await db.execute(query)
    progress_list = result.scalars().all()

    response = []
    for p in progress_list:
        p_data = ProgressResponse.model_validate(p)
        p_data.module = {
            "id": p.module.id,
            "slug": p.module.slug,
            "title": p.module.title,
            "order": p.module.order
        }
        p_data.course = {
            "id": p.module.course.id,
            "slug": p.module.course.slug,
            "title": p.module.course.title
        }
        response.append(p_data)

    return response


@router.get("/{course_slug}/{module_slug}", response_model=ProgressResponse)
async def get_module_progress(
    course_slug: str,
    module_slug: str,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    result = await db.execute(
        select(UserProgress)
        .options(selectinload(UserProgress.module).selectinload(Module.course))
        .join(Module).join(Course)
        .where(
            UserProgress.user_id == current_user.id,
            Course.slug == course_slug,
            Module.slug == module_slug
        )
    )
    progress = result.scalar_one_or_none()
    if not progress:
        raise HTTPException(status_code=404, detail="Progress not found")

    p_data = ProgressResponse.model_validate(progress)
    p_data.module = {
        "id": progress.module.id,
        "slug": progress.module.slug,
        "title": progress.module.title,
        "order": progress.module.order
    }
    p_data.course = {
        "id": progress.module.course.id,
        "slug": progress.module.course.slug,
        "title": progress.module.course.title
    }
    return p_data


@router.post("", response_model=ProgressResponse, status_code=201)
async def create_or_update_progress(
    progress_data: ProgressCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    # Check module exists
    result = await db.execute(select(Module).where(Module.id == progress_data.module_id))
    module = result.scalar_one_or_none()
    if not module:
        raise HTTPException(status_code=404, detail="Module not found")

    # Check existing progress
    result = await db.execute(
        select(UserProgress).where(
            UserProgress.user_id == current_user.id,
            UserProgress.module_id == progress_data.module_id
        )
    )
    progress = result.scalar_one_or_none()

    if progress:
        # Update
        progress.completed = progress_data.completed
        progress.score = progress_data.score
        progress.time_spent_seconds = progress_data.time_spent_seconds
    else:
        # Create
        progress = UserProgress(
            user_id=current_user.id,
            module_id=progress_data.module_id,
            completed=progress_data.completed,
            score=progress_data.score,
            time_spent_seconds=progress_data.time_spent_seconds
        )
        db.add(progress)

    await db.commit()
    await db.refresh(progress)

    # Reload with relationships
    result = await db.execute(
        select(UserProgress)
        .options(selectinload(UserProgress.module).selectinload(Module.course))
        .where(UserProgress.id == progress.id)
    )
    progress = result.scalar_one()

    p_data = ProgressResponse.model_validate(progress)
    p_data.module = {
        "id": progress.module.id,
        "slug": progress.module.slug,
        "title": progress.module.title,
        "order": progress.module.order
    }
    p_data.course = {
        "id": progress.module.course.id,
        "slug": progress.module.course.slug,
        "title": progress.module.course.title
    }
    return p_data


@router.patch("/{progress_id}", response_model=ProgressResponse)
async def update_progress(
    progress_id: int,
    progress_data: ProgressUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    result = await db.execute(
        select(UserProgress)
        .options(selectinload(UserProgress.module).selectinload(Module.course))
        .where(UserProgress.id == progress_id, UserProgress.user_id == current_user.id)
    )
    progress = result.scalar_one_or_none()
    if not progress:
        raise HTTPException(status_code=404, detail="Progress not found")

    update_data = progress_data.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(progress, field, value)

    await db.commit()
    await db.refresh(progress)

    p_data = ProgressResponse.model_validate(progress)
    p_data.module = {
        "id": progress.module.id,
        "slug": progress.module.slug,
        "title": progress.module.title,
        "order": progress.module.order
    }
    p_data.course = {
        "id": progress.module.course.id,
        "slug": progress.module.course.slug,
        "title": progress.module.course.title
    }
    return p_data