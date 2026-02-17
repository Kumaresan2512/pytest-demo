from main import get_weather

weather_details = get_weather("Chennai")
print(f"Temperature: {weather_details['temperature']}°C")
print(f"Condition: {weather_details['condition']}")

if weather_details['condition'] == "Sunny":
    print("It's a sunny day in Chennai! Don't forget your sunglasses.")
elif weather_details['condition'] == "Rainy":
    print("It's raining in Chennai. Take an umbrella with you!")
else:
    print(f"The weather in Chennai is currently {weather_details['condition']}.")