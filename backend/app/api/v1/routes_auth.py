from __future__ import annotations

from datetime import datetime, timezone
import time

from fastapi import APIRouter, Depends, HTTPException, Request, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.deps import get_db
from app.core.security import (
    create_access_token,
    create_refresh_token,
    decode_token,
    hash_token,
    verify_password,
    verify_token_hash,
)
from app.models.user import User
from app.schemas.auth import LoginRequest, RefreshRequest, TokenResponse

router = APIRouter()

MAX_LOGIN_ATTEMPTS = 5
LOGIN_WINDOW_SECONDS = 600
LOGIN_ATTEMPTS: dict[str, list[float]] = {}


def _attempt_key(request: Request, email: str) -> str:
    host = request.client.host if request.client else "unknown"
    return f"{host}:{email.lower()}"


def _prune_attempts(attempts: list[float]) -> list[float]:
    now = time.time()
    return [ts for ts in attempts if now - ts < LOGIN_WINDOW_SECONDS]


def _register_failed_attempt(key: str) -> None:
    attempts = _prune_attempts(LOGIN_ATTEMPTS.get(key, []))
    attempts.append(time.time())
    LOGIN_ATTEMPTS[key] = attempts


def _check_throttle(key: str) -> tuple[bool, int]:
    attempts = _prune_attempts(LOGIN_ATTEMPTS.get(key, []))
    if len(attempts) >= MAX_LOGIN_ATTEMPTS:
        retry_after = max(1, int(LOGIN_WINDOW_SECONDS - (time.time() - attempts[0])))
        LOGIN_ATTEMPTS[key] = attempts
        return False, retry_after
    LOGIN_ATTEMPTS[key] = attempts
    return True, 0


@router.post("/login", response_model=TokenResponse)
async def login(
    request: Request, payload: LoginRequest, db: AsyncSession = Depends(get_db)
) -> TokenResponse:
    key = _attempt_key(request, payload.email)
    allowed, retry_after = _check_throttle(key)
    if not allowed:
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Too many login attempts. Try again later.",
            headers={"Retry-After": str(retry_after)},
        )

    result = await db.execute(select(User).where(User.email == payload.email))
    user = result.scalar_one_or_none()
    if not user or not user.is_active:
        _register_failed_attempt(key)
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")

    if not verify_password(payload.password, user.hashed_password):
        _register_failed_attempt(key)
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")

    access_token = create_access_token(str(user.id), user.role)
    refresh_token, refresh_expires = create_refresh_token(str(user.id), user.role)

    user.refresh_token_hash = hash_token(refresh_token)
    user.refresh_token_expires_at = refresh_expires
    await db.commit()
    LOGIN_ATTEMPTS.pop(key, None)

    return TokenResponse(access_token=access_token, refresh_token=refresh_token)


@router.post("/refresh", response_model=TokenResponse)
async def refresh(payload: RefreshRequest, db: AsyncSession = Depends(get_db)) -> TokenResponse:
    token_payload = decode_token(payload.refresh_token)
    if token_payload.get("type") != "refresh":
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token")

    user_id = token_payload.get("sub")
    result = await db.execute(select(User).where(User.id == int(user_id)))
    user = result.scalar_one_or_none()
    if not user or not user.is_active:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token")

    if not verify_token_hash(payload.refresh_token, user.refresh_token_hash):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token")

    if user.refresh_token_expires_at and user.refresh_token_expires_at < datetime.now(timezone.utc):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Token expired")

    access_token = create_access_token(str(user.id), user.role)
    refresh_token, refresh_expires = create_refresh_token(str(user.id), user.role)

    user.refresh_token_hash = hash_token(refresh_token)
    user.refresh_token_expires_at = refresh_expires
    await db.commit()

    return TokenResponse(access_token=access_token, refresh_token=refresh_token)


@router.post("/logout")
async def logout(payload: RefreshRequest, db: AsyncSession = Depends(get_db)) -> dict[str, str]:
    token_payload = decode_token(payload.refresh_token)
    if token_payload.get("type") != "refresh":
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token")

    user_id = token_payload.get("sub")
    result = await db.execute(select(User).where(User.id == int(user_id)))
    user = result.scalar_one_or_none()
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token")

    user.refresh_token_hash = None
    user.refresh_token_expires_at = None
    await db.commit()

    return {"status": "ok"}
