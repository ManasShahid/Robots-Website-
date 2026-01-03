import pytest


@pytest.mark.asyncio
async def test_login_success(client, seeded_data):
    response = await client.post(
        "/api/v1/auth/login",
        json={"email": seeded_data.email, "password": "admin123"},
    )
    assert response.status_code == 200
    payload = response.json()
    assert payload["access_token"]
    assert payload["refresh_token"]


@pytest.mark.asyncio
async def test_login_invalid_password(client, seeded_data):
    response = await client.post(
        "/api/v1/auth/login",
        json={"email": seeded_data.email, "password": "wrong-password"},
    )
    assert response.status_code == 401


@pytest.mark.asyncio
async def test_refresh_token(client, seeded_data):
    login = await client.post(
        "/api/v1/auth/login",
        json={"email": seeded_data.email, "password": "admin123"},
    )
    refresh_token = login.json()["refresh_token"]

    response = await client.post("/api/v1/auth/refresh", json={"refresh_token": refresh_token})
    assert response.status_code == 200
    payload = response.json()
    assert payload["access_token"]
    assert payload["refresh_token"]
