from __future__ import annotations

from pathlib import Path
from typing import Any

from fastapi import APIRouter, Depends, Request, status
from fastapi.responses import HTMLResponse, RedirectResponse
from fastapi.templating import Jinja2Templates
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from starlette.datastructures import UploadFile

from app.core.deps import get_db
from app.core.security import hash_password, verify_password
from app.models.user import User
from app.schemas.content import CONTENT_SCHEMAS, validate_content
from app.services.content_service import DEFAULT_CONTENT, get_content, upsert_content
from app.services.media_service import save_upload_file

router = APIRouter(prefix="/admin", tags=["admin"])

BASE_DIR = Path(__file__).resolve().parents[2]
templates = Jinja2Templates(directory=str(BASE_DIR / "templates"))


async def get_session_user(request: Request, db: AsyncSession) -> User | None:
    user_id = request.session.get("user_id")
    if not user_id:
        return None
    result = await db.execute(select(User).where(User.id == int(user_id)))
    user = result.scalar_one_or_none()
    if not user or not user.is_active:
        return None
    return user


def lines_to_list(value: str) -> list[str]:
    return [line.strip() for line in value.splitlines() if line.strip()]


def parse_spec_lines(value: str) -> list[dict[str, str]]:
    specs = []
    for line in value.splitlines():
        if not line.strip():
            continue
        if ":" in line:
            label, spec_value = line.split(":", 1)
            specs.append({"label": label.strip(), "value": spec_value.strip()})
        else:
            specs.append({"label": line.strip(), "value": ""})
    return specs


def parse_link_lines(value: str, delimiter: str = "|") -> list[dict[str, str]]:
    links = []
    for line in value.splitlines():
        if not line.strip():
            continue
        if delimiter in line:
            label, url = line.split(delimiter, 1)
            links.append({"label": label.strip(), "url": url.strip()})
        else:
            links.append({"label": line.strip(), "url": "#"})
    return links


def extract_indices(form: dict[str, Any], prefix: str) -> list[int]:
    indices: set[int] = set()
    for key in form.keys():
        if key.startswith(prefix + "-"):
            parts = key.split("-")
            if len(parts) >= 3 and parts[1].isdigit():
                indices.add(int(parts[1]))
    return sorted(indices)


def build_list(form: dict[str, Any], prefix: str, fields: list[str]) -> list[dict[str, Any]]:
    items = []
    for idx in extract_indices(form, prefix):
        item: dict[str, Any] = {}
        for field in fields:
            value = form.get(f"{prefix}-{idx}-{field}", "")
            item[field] = str(value).strip()
        items.append(item)
    return items


def apply_list_action(
    items: list[dict[str, Any]],
    action: str | None,
    index: int | None,
    blank: dict[str, Any],
) -> list[dict[str, Any]]:
    if not action:
        return items
    if action == "add":
        items.append(blank)
    elif action == "remove" and index is not None and 0 <= index < len(items):
        items.pop(index)
    elif action == "move_up" and index is not None and 0 < index < len(items):
        items[index - 1], items[index] = items[index], items[index - 1]
    elif action == "move_down" and index is not None and 0 <= index < len(items) - 1:
        items[index + 1], items[index] = items[index], items[index + 1]
    return items


@router.get("/login", response_class=HTMLResponse)
async def login_page(request: Request) -> HTMLResponse:
    return templates.TemplateResponse("admin/login.html", {"request": request})


@router.post("/login")
async def login(request: Request, db: AsyncSession = Depends(get_db)) -> RedirectResponse:
    form = await request.form()
    email = str(form.get("email", "")).strip()
    password = str(form.get("password", ""))

    result = await db.execute(select(User).where(User.email == email))
    user = result.scalar_one_or_none()
    if not user or not verify_password(password, user.hashed_password):
        return RedirectResponse("/admin/login?error=1", status_code=status.HTTP_303_SEE_OTHER)

    request.session["user_id"] = user.id
    return RedirectResponse("/admin", status_code=status.HTTP_303_SEE_OTHER)


@router.get("/logout")
async def logout(request: Request) -> RedirectResponse:
    request.session.clear()
    return RedirectResponse("/admin/login", status_code=status.HTTP_303_SEE_OTHER)


@router.get("", response_class=HTMLResponse)
async def dashboard(request: Request, db: AsyncSession = Depends(get_db)) -> HTMLResponse:
    user = await get_session_user(request, db)
    if not user:
        return RedirectResponse("/admin/login", status_code=status.HTTP_303_SEE_OTHER)

    result = await db.execute(select(User).where(User.id == user.id))
    user = result.scalar_one()

    content_rows = []
    for key in CONTENT_SCHEMAS.keys():
        record = await get_content(db, key)
        content_rows.append({
            "key": key,
            "updated_at": record.updated_at if record else None,
        })

    return templates.TemplateResponse(
        "admin/dashboard.html",
        {
            "request": request,
            "user": user,
            "content_rows": content_rows,
        },
    )


@router.get("/content/{key}", response_class=HTMLResponse)
async def edit_content(request: Request, key: str, db: AsyncSession = Depends(get_db)) -> HTMLResponse:
    user = await get_session_user(request, db)
    if not user:
        return RedirectResponse("/admin/login", status_code=status.HTTP_303_SEE_OTHER)

    if key not in CONTENT_SCHEMAS:
        return RedirectResponse("/admin", status_code=status.HTTP_303_SEE_OTHER)

    record = await get_content(db, key)
    if record:
        data = record.data
    else:
        data = DEFAULT_CONTENT.get(key, {})

    return templates.TemplateResponse(
        "admin/content_edit.html",
        {
            "request": request,
            "user": user,
            "key": key,
            "data": data,
        },
    )


@router.post("/content/{key}", response_class=HTMLResponse)
async def save_content(request: Request, key: str, db: AsyncSession = Depends(get_db)) -> HTMLResponse:
    user = await get_session_user(request, db)
    if not user:
        return RedirectResponse("/admin/login", status_code=status.HTTP_303_SEE_OTHER)

    if key not in CONTENT_SCHEMAS:
        return RedirectResponse("/admin", status_code=status.HTTP_303_SEE_OTHER)

    form = await request.form()
    action = str(form.get("action")) if form.get("action") else None
    index = int(form.get("index")) if form.get("index") and str(form.get("index")).isdigit() else None

    data: dict[str, Any]

    if key == "hero":
        image_url = str(form.get("image_url", "")).strip() or None
        image_file = form.get("image_file")
        if isinstance(image_file, UploadFile) and image_file.filename:
            media = await save_upload_file(db, image_file)
            image_url = media.url
        data = {
            "badge_text": str(form.get("badge_text", "")).strip(),
            "headline": str(form.get("headline", "")).strip(),
            "subheadline": str(form.get("subheadline", "")).strip(),
            "primary_cta_label": str(form.get("primary_cta_label", "")).strip(),
            "primary_cta_url": str(form.get("primary_cta_url", "")).strip(),
            "secondary_cta_label": str(form.get("secondary_cta_label", "")).strip(),
            "secondary_cta_url": str(form.get("secondary_cta_url", "")).strip(),
            "image_url": image_url,
        }
    elif key == "features":
        items = build_list(form, "items", ["title", "description", "icon"])
        items = apply_list_action(items, action, index, {"title": "", "description": "", "icon": ""})
        data = {"items": items}
    elif key == "use_cases":
        items = build_list(form, "items", ["title", "description", "icon"])
        items = apply_list_action(items, action, index, {"title": "", "description": "", "icon": ""})
        data = {"items": items}
    elif key == "metrics":
        items = build_list(form, "items", ["label", "value", "note"])
        items = apply_list_action(items, action, index, {"label": "", "value": "", "note": ""})
        data = {"items": items}
    elif key == "safety":
        items = build_list(form, "items", ["title", "detail"])
        items = apply_list_action(items, action, index, {"title": "", "detail": ""})
        data = {"items": items}
    elif key == "trusted_by":
        items = build_list(form, "items", ["name", "logo_url"])
        for idx, item in enumerate(items):
            upload = form.get(f"items-{idx}-logo_file")
            if isinstance(upload, UploadFile) and upload.filename:
                media = await save_upload_file(db, upload)
                item["logo_url"] = media.url
        items = apply_list_action(items, action, index, {"name": "", "logo_url": ""})
        data = {"items": items}
    elif key == "testimonials":
        items = build_list(form, "items", ["quote", "name", "role", "company", "avatar_url"])
        for idx, item in enumerate(items):
            upload = form.get(f"items-{idx}-avatar_file")
            if isinstance(upload, UploadFile) and upload.filename:
                media = await save_upload_file(db, upload)
                item["avatar_url"] = media.url
        items = apply_list_action(
            items,
            action,
            index,
            {"quote": "", "name": "", "role": "", "company": "", "avatar_url": ""},
        )
        data = {"items": items}
    elif key == "models":
        items = build_list(form, "items", ["name", "tagline", "description", "highlights", "specs"])
        for item in items:
            item["highlights"] = lines_to_list(item.get("highlights", ""))
            item["specs"] = parse_spec_lines(item.get("specs", ""))
        items = apply_list_action(
            items,
            action,
            index,
            {"name": "", "tagline": "", "description": "", "highlights": [], "specs": []},
        )
        data = {"items": items}
    elif key == "pricing":
        items = []
        for idx in extract_indices(form, "items"):
            features = lines_to_list(str(form.get(f"items-{idx}-features", "")))
            highlighted = form.get(f"items-{idx}-highlighted") == "on"
            items.append({
                "name": str(form.get(f"items-{idx}-name", "")).strip(),
                "price": str(form.get(f"items-{idx}-price", "")).strip(),
                "cadence": str(form.get(f"items-{idx}-cadence", "")).strip(),
                "description": str(form.get(f"items-{idx}-description", "")).strip(),
                "features": features,
                "cta": str(form.get(f"items-{idx}-cta", "")).strip(),
                "highlighted": highlighted,
            })
        items = apply_list_action(
            items,
            action,
            index,
            {
                "name": "",
                "price": "",
                "cadence": "",
                "description": "",
                "features": [],
                "cta": "",
                "highlighted": False,
            },
        )
        data = {"tiers": items}
    elif key == "faq":
        items = build_list(form, "items", ["question", "answer"])
        items = apply_list_action(items, action, index, {"question": "", "answer": ""})
        data = {"items": items}
    elif key == "cta":
        data = {
            "headline": str(form.get("headline", "")).strip(),
            "subheadline": str(form.get("subheadline", "")).strip(),
            "primary_label": str(form.get("primary_label", "")).strip(),
            "primary_url": str(form.get("primary_url", "")).strip(),
            "secondary_label": str(form.get("secondary_label", "")).strip(),
            "secondary_url": str(form.get("secondary_url", "")).strip(),
        }
    elif key == "seo":
        og_image_url = str(form.get("og_image_url", "")).strip() or None
        og_image_file = form.get("og_image_file")
        if isinstance(og_image_file, UploadFile) and og_image_file.filename:
            media = await save_upload_file(db, og_image_file)
            og_image_url = media.url
        data = {
            "title": str(form.get("title", "")).strip(),
            "description": str(form.get("description", "")).strip(),
            "og_image_url": og_image_url,
        }
    elif key == "contact":
        data = {
            "email": str(form.get("email", "")).strip(),
            "phone": str(form.get("phone", "")).strip(),
            "address": str(form.get("address", "")).strip(),
            "sales_form_url": str(form.get("sales_form_url", "")).strip() or None,
        }
    elif key == "footer":
        columns = []
        for idx in extract_indices(form, "items"):
            links_text = str(form.get(f"items-{idx}-links", ""))
            columns.append({
                "title": str(form.get(f"items-{idx}-title", "")).strip(),
                "links": parse_link_lines(links_text),
            })
        columns = apply_list_action(columns, action, index, {"title": "", "links": []})
        data = {
            "tagline": str(form.get("tagline", "")).strip(),
            "columns": columns,
            "copyright": str(form.get("copyright", "")).strip(),
        }
    elif key == "social_links":
        items = build_list(form, "items", ["label", "url"])
        items = apply_list_action(items, action, index, {"label": "", "url": ""})
        data = {"items": items}
    elif key == "developer":
        cards = build_list(form, "cards", ["title", "description"])
        cards = apply_list_action(cards, action, index, {"title": "", "description": ""})
        data = {
            "headline": str(form.get("headline", "")).strip(),
            "subheadline": str(form.get("subheadline", "")).strip(),
            "code_sample": str(form.get("code_sample", "")).strip(),
            "tags": lines_to_list(str(form.get("tags", ""))),
            "cards": cards,
        }
    else:
        data = {}

    validated = validate_content(key, data)
    await upsert_content(db, key, validated.model_dump(), updated_by=user.id)

    return templates.TemplateResponse(
        "admin/content_edit.html",
        {
            "request": request,
            "user": user,
            "key": key,
            "data": validated.model_dump(),
            "saved": True,
        },
    )


@router.get("/users", response_class=HTMLResponse)
async def users_page(request: Request, db: AsyncSession = Depends(get_db)) -> HTMLResponse:
    user = await get_session_user(request, db)
    if not user or user.role != "admin":
        return RedirectResponse("/admin", status_code=status.HTTP_303_SEE_OTHER)

    result = await db.execute(select(User).order_by(User.created_at.desc()))
    users = list(result.scalars().all())

    return templates.TemplateResponse(
        "admin/users.html",
        {
            "request": request,
            "user": user,
            "users": users,
        },
    )


@router.post("/users")
async def create_user(request: Request, db: AsyncSession = Depends(get_db)) -> RedirectResponse:
    user = await get_session_user(request, db)
    if not user or user.role != "admin":
        return RedirectResponse("/admin", status_code=status.HTTP_303_SEE_OTHER)

    form = await request.form()
    email = str(form.get("email", "")).strip()
    password = str(form.get("password", "")).strip()
    role = str(form.get("role", "editor")).strip()

    existing = await db.execute(select(User).where(User.email == email))
    if existing.scalar_one_or_none():
        return RedirectResponse("/admin/users?error=exists", status_code=status.HTTP_303_SEE_OTHER)

    new_user = User(email=email, hashed_password=hash_password(password), role=role, is_active=True)
    db.add(new_user)
    await db.commit()
    return RedirectResponse("/admin/users", status_code=status.HTTP_303_SEE_OTHER)


@router.post("/users/{user_id}")
async def update_user(user_id: int, request: Request, db: AsyncSession = Depends(get_db)) -> RedirectResponse:
    user = await get_session_user(request, db)
    if not user or user.role != "admin":
        return RedirectResponse("/admin", status_code=status.HTTP_303_SEE_OTHER)

    form = await request.form()
    role = str(form.get("role", "editor"))
    is_active = form.get("is_active") == "on"

    result = await db.execute(select(User).where(User.id == user_id))
    target = result.scalar_one_or_none()
    if not target:
        return RedirectResponse("/admin/users", status_code=status.HTTP_303_SEE_OTHER)

    target.role = role
    target.is_active = is_active
    await db.commit()
    return RedirectResponse("/admin/users", status_code=status.HTTP_303_SEE_OTHER)
