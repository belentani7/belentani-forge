"""
Resources API endpoints.
"""

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload
from typing import Optional, List

from app.db.session import get_db
from app.db.models import Resource, Module, Course
from app.api.auth import get_current_active_user
from app.db.models import User
from pydantic import BaseModel
from datetime import datetime


router = APIRouter(prefix="/resources", tags=["resources"])


class ResourceBase(BaseModel):
    title: str
    type: str  # article, video, lab, quiz, tool
    url: Optional[str] = None
    content_md: Optional[str] = None
    order: int = 0
    is_public: bool = True


class ResourceCreate(ResourceBase):
    module_slug: str
    course_slug: str


class ResourceUpdate(BaseModel):
    title: str | None = None
    type: str | None = None
    url: Optional[str] = None
    content_md: Optional[str] = None
    order: int | None = None
    is_public: bool | None = None


class ResourceResponse(ResourceBase):
    id: int
    module_id: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


@router.get("", response_model=List[ResourceResponse])
async def list_resources(
    module_slug: Optional[str] = Query(None),
    course_slug: Optional[str] = Query(None),
    type: Optional[str] = Query(None),
    only_public: bool = Query(True),
    db: AsyncSession = Depends(get_db)
):
    query = select(Resource).join(Module).join(Course)
    if only_public:
        query = query.where(Resource.is_public == True)
    if module_slug:
        query = query.where(Module.slug == module_slug)
    if course_slug:
        query = query.where(Course.slug == course_slug)
    if type:
        query = query.where(Resource.type == type)
    query = query.order_by(Course.slug, Module.order, Resource.order)

    result = await db.execute(query)
    return result.scalars().all()


@router.get("/{course_slug}/{module_slug}/{resource_id}", response_model=ResourceResponse)
async def get_resource(course_slug: str, module_slug: str, resource_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(Resource)
        .join(Module).join(Course)
        .where(Course.slug == course_slug, Module.slug == module_slug, Resource.id == resource_id)
    )
    resource = result.scalar_one_or_none()
    if not resource:
        raise HTTPException(status_code=404, detail="Resource not found")
    return resource


@router.post("", response_model=ResourceResponse, status_code=201)
async def create_resource(
    resource_data: ResourceCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    if not current_user.is_superuser:
        raise HTTPException(status_code=403, detail="Only admins can create resources")

    # Get module
    result = await db.execute(
        select(Module).join(Course).where(Course.slug == resource_data.course_slug, Module.slug == resource_data.module_slug)
    )
    module = result.scalar_one_or_none()
    if not module:
        raise HTTPException(status_code=404, detail="Module not found")

    resource_dict = resource_data.model_dump()
    resource_dict.pop("course_slug")
    resource_dict.pop("module_slug")
    resource = Resource(**resource_dict, module_id=module.id)
    db.add(resource)
    await db.commit()
    await db.refresh(resource)
    return resource


@router.patch("/{course_slug}/{module_slug}/{resource_id}", response_model=ResourceResponse)
async def update_resource(
    course_slug: str,
    module_slug: str,
    resource_id: int,
    resource_data: ResourceUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    if not current_user.is_superuser:
        raise HTTPException(status_code=403, detail="Only admins can update resources")

    result = await db.execute(
        select(Resource)
        .join(Module).join(Course)
        .where(Course.slug == course_slug, Module.slug == module_slug, Resource.id == resource_id)
    )
    resource = result.scalar_one_or_none()
    if not resource:
        raise HTTPException(status_code=404, detail="Resource not found")

    update_data = resource_data.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(resource, field, value)

    await db.commit()
    await db.refresh(resource)
    return resource


@router.delete("/{course_slug}/{module_slug}/{resource_id}")
async def delete_resource(
    course_slug: str,
    module_slug: str,
    resource_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    if not current_user.is_superuser:
        raise HTTPException(status_code=403, detail="Only admins can delete resources")

    result = await db.execute(
        select(Resource)
        .join(Module).join(Course)
        .where(Course.slug == course_slug, Module.slug == module_slug, Resource.id == resource_id)
    )
    resource = result.scalar_one_or_none()
    if not resource:
        raise HTTPException(status_code=404, detail="Resource not found")

    await db.delete(resource)
    await db.commit()
    return {"message": "Resource deleted"}