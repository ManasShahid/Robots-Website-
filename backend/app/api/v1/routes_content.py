from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.deps import get_db, require_role
from app.schemas.content import CONTENT_SCHEMAS, ContentRecord, ContentUpdate
from app.services.content_service import get_all_content, get_content, upsert_content

router = APIRouter()


@router.get("/", response_model=list[ContentRecord])
async def list_content(db: AsyncSession = Depends(get_db)) -> list[ContentRecord]:
    records = await get_all_content(db)
    return [ContentRecord.model_validate(record) for record in records]


@router.get("/{key}", response_model=ContentRecord)
async def get_content_key(key: str, db: AsyncSession = Depends(get_db)) -> ContentRecord:
    record = await get_content(db, key)
    if not record:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Content not found")
    return ContentRecord.model_validate(record)


@router.put("/{key}", response_model=ContentRecord)
async def update_content_key(
    key: str,
    payload: ContentUpdate,
    db: AsyncSession = Depends(get_db),
    user=Depends(require_role(["admin", "editor"])),
) -> ContentRecord:
    if key not in CONTENT_SCHEMAS:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Unsupported content key")
    content = await upsert_content(db, key, payload.data, updated_by=user.id)
    return ContentRecord.model_validate(content)