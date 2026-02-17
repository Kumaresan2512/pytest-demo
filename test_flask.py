import pytest
from main_flask import app, users_db

@pytest.fixture
def client():
    app.config["TESTING"] = True
    with app.test_client() as client:
        yield client
    users_db.clear() # Clear the in-memory database after each test

def test_add_user(client):
    response = client.post("/add_user", json={"id": "1", "username": "TestUser"})
    assert response.status_code == 201
    assert response.json["message"] == "User added"
    assert "1" in users_db

def test_get_existing_user(client):
    users_db["1"] = {"id": "1", "username": "ExistingUser"}
    response = client.get("/users?id=1")
    assert response.status_code == 200
    assert response.json["username"] == "ExistingUser"

def test_get_non_existing_user(client):
    response = client.get("/users?id=999")
    assert response.status_code == 404
    assert response.json["error"] == "User not found"


