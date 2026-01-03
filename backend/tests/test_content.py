import pytest

from app.services.content_service import DEFAULT_CONTENT


@pytest.mark.asyncio
async def test_list_content(client, seeded_data):
    response = await client.get("/api/v1/content")
    assert response.status_code == 200
    keys = [item["key"] for item in response.json()]
    assert "hero" in keys


@pytest.mark.asyncio
async def test_get_content_key(client, seeded_data):
    response = await client.get("/api/v1/content/hero")
    assert response.status_code == 200
    payload = response.json()
    assert payload["key"] == "hero"
    assert "headline" in payload["data"]


@pytest.mark.asyncio
async def test_update_content_requires_auth(client, seeded_data):
    response = await client.put("/api/v1/content/hero", json={"data": DEFAULT_CONTENT["hero"]})
    assert response.status_code in (401, 403)


@pytest.mark.asyncio
async def test_update_content_with_token(client, seeded_data):
    login = await client.post(
        "/api/v1/auth/login",
        json={"email": seeded_data.email, "password": "admin123"},
    )
    token = login.json()["access_token"]

    updated = dict(DEFAULT_CONTENT["hero"])
    updated["headline"] = "Updated headline"
    response = await client.put(
        "/api/v1/content/hero",
        json={"data": updated},
        headers={"Authorization": f"Bearer {token}"},
    )
    assert response.status_code == 200
    assert response.json()["data"]["headline"] == "Updated headline"
