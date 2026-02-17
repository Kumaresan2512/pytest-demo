import sqlalchemy
from database import engine

try:
    with engine.connect() as connection:
        print("✅ Success! Your M4 Mac is talking to the Docker Postgres DB.")
except Exception as e:
    print(f"❌ Connection failed: {e}")