# NEOFORM Backend

FastAPI + PostgreSQL backend with a minimal admin UI for editing homepage content.

## Features
- JWT auth with access and refresh tokens.
- Role-based access control (admin, editor).
- Public content API for the Next.js frontend.
- Server-rendered admin panel (Jinja2 + HTMX + Tailwind).
- File uploads stored in `/media`.
- Alembic migrations and seed script.

## Requirements
- Python 3.11+
- PostgreSQL 14+

## Local setup
1. Create a virtualenv and install deps:
   ```bash
   python -m venv .venv
   . .venv/bin/activate
   pip install -r requirements.txt
   pip install -r requirements-dev.txt
   ```
2. Copy environment file:
   ```bash
   cp .env.example .env
   ```
3. Update `DATABASE_URL` in `.env` if needed.
4. Run migrations:
   ```bash
   alembic upgrade head
   ```
5. Seed default content and admin user:
   ```bash
   python -m app.db.seed
   ```
6. Run the server:
   ```bash
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```

Admin UI: `http://localhost:8000/admin/login`

Default admin credentials come from `.env` (`ADMIN_EMAIL`/`ADMIN_PASSWORD`).

## Optional SQLAdmin
If you want a database-driven admin UI, you can plug in SQLAdmin:
1. Install `sqladmin`.
2. Create a `SqlAdmin` instance in `app/main.py`.
3. Register `User`, `SiteContent`, and `Media` models.

## Docker compose
```bash
docker-compose up --build
docker-compose exec backend alembic upgrade head
docker-compose exec backend python -m app.db.seed
```

## Tests and linting
```bash
pytest
ruff check .
ruff format .
```

## Content API
- `GET /api/v1/content` list all content.
- `GET /api/v1/content/{key}` fetch a specific section.
- `PUT /api/v1/content/{key}` update (admin/editor only).

## Next.js fetch example
```ts
const res = await fetch("http://localhost:8000/api/v1/content", {
  next: { revalidate: 60 },
});
const content = await res.json();
```

## Media uploads
Uploads are stored in `app/media` and served from `/media/*`.
