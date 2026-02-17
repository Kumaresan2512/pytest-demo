import pytest
from main import add, divide, UserManager, is_prime, get_weather

def test_add():
    assert add(2, 5) == 7
    assert add(-1, 1) == 0
    assert add(0, 0) == 0

def test_divide():
    with pytest.raises(ValueError, match="Cannot divide by zero"):
        divide(1, 0)
    assert divide(10, 2) == 5
    assert divide(9, 3) == 3

@pytest.mark.parametrize("num, expected", [
    (2, True),
    (3, True),
    (4, False),
    (17, True),
    (1, False)
])
def test_is_prime(num, expected):
    assert is_prime(num) == expected

@pytest.fixture
def user_manager():
    return UserManager()

def test_add_user(user_manager):
    user_manager.add_user("John Doe")
    assert "John Doe" in user_manager.users

def test_add_duplicate_user(user_manager):
    user_manager.add_user("John Doe")
    with pytest.raises(ValueError, match="Duplicate user"):
        user_manager.add_user("John Doe")

def test_get_weather(mocker):
    mock_get = mocker.patch("main.requests.get")
    mock_get.return_value.status_code = 200
    mock_get.return_value.json.return_value = {
    "current": {"temp_c": 25, "condition": {"text": "Sunny"}}
    }

    result = get_weather("London")

    assert result == {"temperature": 25, "condition": "Sunny"}
    mock_get.assert_called_once_with("https://api.weatherapi.com/v1/current.json?key=YOUR_API_KEY&q=London")