import requests

def add(a, b):
    return a + b

def divide(a, b):
    if b == 0:
        raise ValueError("Cannot divide by zero")
    return a / b

def is_prime(num):
    if num < 2:
        return False
    for i in range(2, int(num**0.5) + 1):
        if num % i == 0:
            return False
    return True

def get_weather(city):
    url = f"https://api.weatherapi.com/v1/current.json?key=fcf0b85a960649e9a9673500260702&q={city}"
    response = requests.get(url)
    if response.status_code == 200:
        data = response.json()
        return {"temperature": data["current"]["temp_c"], "condition": data["current"]["condition"]["text"]}
    else:
        raise Exception(f"API Error: {response.status_code}")

class UserManager:
    def __init__(self):
        self.users = []

    def add_user(self, user):
        if user in self.users:
            raise ValueError("Duplicate user")
        self.users.append(user)