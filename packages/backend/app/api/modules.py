"""
Modules API endpoints.
"""

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload
from typing import Optional

from app.db.session import get_db
from app.db.models import Module, Course, Resource
from app.api.auth import get_current_active_user
from app.db.models import User
from pydantic import BaseModel
from datetime import datetime


router = APIRouter(prefix="/modules", tags=["modules"])


class ModuleBase(BaseModel):
    slug: str
    title: str
    description: str
    content_md: str
    order: int = 0
    estimated_hours: float = 0.0
    is_published: bool = False


class ModuleCreate(ModuleBase):
    course_slug: str


class ModuleUpdate(BaseModel):
    slug: str | None = None
    title: str | None = None
    description: str | None = None
    content_md: str | None = None
    order: int | None = None
    estimated_hours: float | None = None
    is_published: bool | None = None


class ModuleResponse(ModuleBase):
    id: int
    course_id: int
    created_at: datetime
    updated_at: datetime
    resources_count: int = 0

    class Config:
        from_attributes = True


class ModuleDetailResponse(ModuleResponse):
    resources: list = []
    course: dict = {}


@router.get("", response_model=list[ModuleResponse])
async def list_modules(
    course_slug: Optional[str] = Query(None),
    db: AsyncSession = Depends(get_db)
):
    query = select(Module).join(Course)
    if course_slug:
        query = query.where(Course.slug == course_slug)
    query = query.order_by(Course.slug, Module.order)

    result = await db.execute(query)
    modules = result.scalars().all()

    response = []
    for module in modules:
        resources_count = await db.execute(
            select(func.count(Resource.id)).where(Resource.module_id == module.id)
        )
        module_data = ModuleResponse.model_validate(module)
        module_data.resources_count = resources_count.scalar() or 0
        response.append(module_data)

    return response


@router.get("/{course_slug}/{slug}", response_model=ModuleDetailResponse)
async def get_module(course_slug: str, slug: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(Module)
        .join(Course)
        .options(selectinload(Module.resources), selectinload(Module.course))
        .where(Course.slug == course_slug, Module.slug == slug)
    )
    module = result.scalar_one_or_none()
    if not module:
        raise HTTPException(status_code=404, detail="Module not found")

    resources_sorted = sorted(module.resources, key=lambda r: r.order)
    resources_count = await db.execute(
        select(func.count(Resource.id)).where(Resource.module_id == module.id)
    )

    module_data = ModuleDetailResponse.model_validate(module)
    module_data.resources_count = resources_count.scalar() or 0
    module_data.resources = [
        {
            "id": r.id,
            "title": r.title,
            "type": r.type,
            "url": r.url,
            "order": r.order,
            "is_public": r.is_public
        }
        for r in resources_sorted
    ]
    module_data.course = {
        "id": module.course.id,
        "slug": module.course.slug,
        "title": module.course.title
    }

    return module_data


@router.post("", response_model=ModuleResponse, status_code=201)
async def create_module(
    module_data: ModuleCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    if not current_user.is_superuser:
        raise HTTPException(status_code=403, detail="Only admins can create modules")

    # Get course
    result = await db.execute(select(Course).where(Course.slug == module_data.course_slug))
    course = result.scalar_one_or_none()
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")

    # Check slug unique within course
    result = await db.execute(
        select(Module).where(Module.course_id == course.id, Module.slug == module_data.slug)
    )
    if result.scalar_one_or_none():
        raise HTTPException(status_code=400, detail="Module slug already exists in this course")

    module_dict = module_data.model_dump()
    module_dict.pop("course_slug")
    module = Module(**module_dict, course_id=course.id)
    db.add(module)
    await db.commit()
    await db.refresh(module)
    return module


@router.patch("/{course_slug}/{slug}", response_model=ModuleResponse)
async def update_module(
    course_slug: str,
    slug: str,
    module_data: ModuleUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    if not current_user.is_superuser:
        raise HTTPException(status_code=403, detail="Only admins can update modules")

    result = await db.execute(
        select(Module).join(Course).where(Course.slug == course_slug, Module.slug == slug)
    )
    module = result.scalar_one_or_none()
    if not module:
        raise HTTPException(status_code=404, detail="Module not found")

    update_data = module_data.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(module, field, value)

    await db.commit()
    await db.refresh(module)
    return module


@router.delete("/{course_slug}/{slug}")
async def delete_module(
    course_slug: str,
    slug: str,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    if not current_user.is_superuser:
        raise HTTPException(status_code=403, detail="Only admins can delete modules")

    result = await db.execute(
        select(Module).join(Course).where(Course.slug == course_slug, Module.slug == slug)
    )
    module = result.scalar_one_or_none()
    if not module:
        raise HTTPException(status_code=404, detail="Module not found")

    await db.delete(module)
    await db.commit()
    return {"message": "Module deleted"}