import pytest
from db import Database

@pytest.fixture
def db():
    database = Database()
    yield database
    database.users.clear() # Teardown: clear the database after each test

def test_add_user(db):
    db.add_user("Alice")
    assert "Alice" in db.users

def test_add_duplicate_user(db):
    db.add_user("Bob")
    db.add_user("Bob") # This won't raise an error in this simple mock, but in a real DB it might
    assert len(db.users) == 2 # Illustrates that a new instance is created for each test

def test_delete_user(db):
    db.add_user("Charlie")
    db.delete_user("Charlie")
    assert "Charlie" not in db.users
    with pytest.raises(ValueError, match="User not found"):
        db.delete_user("Charlie") # Deleting again should raise an error