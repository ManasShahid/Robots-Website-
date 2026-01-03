from __future__ import annotations

from pathlib import Path
from uuid import uuid4

from fastapi import UploadFile
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import settings
from app.models.media import Media


async def save_upload_file(db: AsyncSession, upload: UploadFile) -> Media:
    if not upload.filename:
        raise ValueError("Missing filename")

    ext = Path(upload.filename).suffix
    filename = f"{uuid4().hex}{ext}"
    media_root = Path(settings.MEDIA_ROOT)
    media_root.mkdir(parents=True, exist_ok=True)
    destination = media_root / filename

    content = await upload.read()
    destination.write_bytes(content)

    url = f"{settings.MEDIA_URL}/{filename}"
    media = Media(
        filename=filename,
        url=url,
        mime=upload.content_type or "application/octet-stream",
        size=len(content),
    )
    db.add(media)
    await db.commit()
    await db.refresh(media)
    return media