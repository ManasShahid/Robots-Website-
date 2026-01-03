from __future__ import annotations

import asyncio

from sqlalchemy import select

from app.core.config import settings
from app.core.security import hash_password
from app.db.session import get_session
from app.models.user import User, UserRole
from app.services.content_service import seed_defaults


async def seed() -> None:
    async with get_session() as db:
        result = await db.execute(select(User).where(User.email == settings.ADMIN_EMAIL))
        user = result.scalar_one_or_none()
        if not user:
            user = User(
                email=settings.ADMIN_EMAIL,
                hashed_password=hash_password(settings.ADMIN_PASSWORD),
                role=UserRole.admin.value,
                is_active=True,
            )
            db.add(user)
            await db.commit()
            await db.refresh(user)

        await seed_defaults(db, updated_by=user.id)


if __name__ == "__main__":
    asyncio.run(seed())