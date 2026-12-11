"""
Credentials API endpoints — certificates, badges, diplomas.
"""

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload
from typing import List, Optional

from app.db.session import get_db
from app.db.models import Credential, Course, User
from app.api.auth import get_current_active_user
from pydantic import BaseModel
from datetime import datetime


router = APIRouter(prefix="/credentials", tags=["credentials"])


class CredentialResponse(BaseModel):
    id: int
    user_id: int
    course_id: int
    credential_type: str
    credential_id: str
    issued_at: datetime
    expires_at: Optional[datetime]
    verification_url: str
    course: dict = {}
    user: dict = {}

    class Config:
        from_attributes = True


@router.get("", response_model=List[CredentialResponse])
async def list_my_credentials(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    result = await db.execute(
        select(Credential)
        .options(selectinload(Credential.course), selectinload(Credential.user))
        .where(Credential.user_id == current_user.id)
        .order_by(Credential.issued_at.desc())
    )
    credentials = result.scalars().all()

    response = []
    for c in credentials:
        c_data = CredentialResponse.model_validate(c)
        c_data.course = {
            "id": c.course.id,
            "slug": c.course.slug,
            "title": c.course.title
        }
        c_data.user = {
            "id": c.user.id,
            "username": c.user.username,
            "email": c.user.email
        }
        response.append(c_data)

    return response


@router.get("/verify/{credential_id}", response_model=CredentialResponse)
async def verify_credential(credential_id: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(Credential)
        .options(selectinload(Credential.course), selectinload(Credential.user))
        .where(Credential.credential_id == credential_id)
    )
    credential = result.scalar_one_or_none()
    if not credential:
        raise HTTPException(status_code=404, detail="Credential not found")

    c_data = CredentialResponse.model_validate(credential)
    c_data.course = {
        "id": credential.course.id,
        "slug": credential.course.slug,
        "title": credential.course.title
    }
    c_data.user = {
        "id": credential.user.id,
        "username": credential.user.username,
        "email": credential.user.email
    }
    return c_data


@router.get("/{credential_id}", response_model=CredentialResponse)
async def get_credential(credential_id: int, db: AsyncSession = Depends(get_db), current_user: User = Depends(get_current_active_user)):
    result = await db.execute(
        select(Credential)
        .options(selectinload(Credential.course), selectinload(Credential.user))
        .where(Credential.id == credential_id)
    )
    credential = result.scalar_one_or_none()
    if not credential:
        raise HTTPException(status_code=404, detail="Credential not found")

    # Users can only see their own credentials unless admin
    if credential.user_id != current_user.id and not current_user.is_superuser:
        raise HTTPException(status_code=403, detail="Not authorized")

    c_data = CredentialResponse.model_validate(credential)
    c_data.course = {
        "id": credential.course.id,
        "slug": credential.course.slug,
        "title": credential.course.title
    }
    c_data.user = {
        "id": credential.user.id,
        "username": credential.user.username,
        "email": credential.user.email
    }
    return c_data