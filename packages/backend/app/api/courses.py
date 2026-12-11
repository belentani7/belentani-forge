"""
Courses API endpoints.
"""

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload
from typing import Optional

from app.db.session import get_db
from app.db.models import Course, Module
from app.api.auth import get_current_active_user
from app.db.models import User
from pydantic import BaseModel
from datetime import datetime


router = APIRouter(prefix="/courses", tags=["courses"])


class CourseBase(BaseModel):
    slug: str
    title: str
    description: str
    category: str
    level: str
    duration_weeks: int = 0
    is_public: bool = True
    order: int = 0


class CourseCreate(CourseBase):
    pass


class CourseUpdate(BaseModel):
    title: str | None = None
    description: str | None = None
    category: str | None = None
    level: str | None = None
    duration_weeks: int | None = None
    is_public: bool | None = None
    order: int | None = None


class CourseResponse(CourseBase):
    id: int
    created_at: datetime
    updated_at: datetime
    modules_count: int = 0

    class Config:
        from_attributes = True


class CourseDetailResponse(CourseResponse):
    modules: list = []


@router.get("", response_model=list[CourseResponse])
async def list_courses(
    category: Optional[str] = Query(None),
    only_public: bool = Query(True),
    db: AsyncSession = Depends(get_db)
):
    query = select(Course)
    if only_public:
        query = query.where(Course.is_public == True)
    if category:
        query = query.where(Course.category == category)
    query = query.order_by(Course.category, Course.order)

    result = await db.execute(query)
    courses = result.scalars().all()

    # Add modules count
    response = []
    for course in courses:
        modules_count = await db.execute(
            select(func.count(Module.id)).where(Module.course_id == course.id)
        )
        course_data = CourseResponse.model_validate(course)
        course_data.modules_count = modules_count.scalar() or 0
        response.append(course_data)

    return response


@router.get("/{slug}", response_model=CourseDetailResponse)
async def get_course(slug: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(Course)
        .options(selectinload(Course.modules))
        .where(Course.slug == slug)
    )
    course = result.scalar_one_or_none()
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")

    modules_sorted = sorted(course.modules, key=lambda m: m.order)
    modules_count = await db.execute(
        select(func.count(Module.id)).where(Module.course_id == course.id)
    )

    course_data = CourseDetailResponse.model_validate(course)
    course_data.modules_count = modules_count.scalar() or 0
    course_data.modules = [
        {
            "id": m.id,
            "slug": m.slug,
            "title": m.title,
            "order": m.order,
            "estimated_hours": m.estimated_hours,
            "is_published": m.is_published
        }
        for m in modules_sorted
    ]

    return course_data


@router.post("", response_model=CourseResponse, status_code=201)
async def create_course(
    course_data: CourseCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    if not current_user.is_superuser:
        raise HTTPException(status_code=403, detail="Only admins can create courses")

    # Check slug unique
    result = await db.execute(select(Course).where(Course.slug == course_data.slug))
    if result.scalar_one_or_none():
        raise HTTPException(status_code=400, detail="Slug already exists")

    course = Course(**course_data.model_dump())
    db.add(course)
    await db.commit()
    await db.refresh(course)
    return course


@router.patch("/{slug}", response_model=CourseResponse)
async def update_course(
    slug: str,
    course_data: CourseUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    if not current_user.is_superuser:
        raise HTTPException(status_code=403, detail="Only admins can update courses")

    result = await db.execute(select(Course).where(Course.slug == slug))
    course = result.scalar_one_or_none()
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")

    update_data = course_data.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(course, field, value)

    await db.commit()
    await db.refresh(course)
    return course


@router.delete("/{slug}")
async def delete_course(
    slug: str,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    if not current_user.is_superuser:
        raise HTTPException(status_code=403, detail="Only admins can delete courses")

    result = await db.execute(select(Course).where(Course.slug == slug))
    course = result.scalar_one_or_none()
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")

    await db.delete(course)
    await db.commit()
    return {"message": "Course deleted"}