from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import Optional

app = FastAPI()
users_db = {}  # In-memory database for demonstration

# Pydantic model for user
class User(BaseModel):
    id: str
    username: str

class UserUpdate(BaseModel):
    id: str
    username: Optional[str] = None

@app.get("/users")
def get_user(id: str):
    """Get a specific user by ID"""
    user = users_db.get(id)
    if user:
        return user
    raise HTTPException(status_code=404, detail="User not found")

@app.get("/all_users")
def get_all_users():
    """Get all users"""
    return users_db

@app.post("/add_user", status_code=201)
def add_user(user: User):
    """Add a new user"""
    if user.id in users_db:
        raise HTTPException(status_code=400, detail="User ID already exists")
    users_db[user.id] = {"id": user.id, "username": user.username}
    return {"message": "User added", "user": users_db[user.id]}

@app.delete("/delete_user")
def delete_user(id: str):
    """Delete a user by ID"""
    if id in users_db:
        del users_db[id]
        return {"message": "User deleted"}
    raise HTTPException(status_code=404, detail="User not found")

@app.put("/update_user")
def update_user(user: UserUpdate):
    """Update a user's username"""
    if user.id not in users_db:
        raise HTTPException(status_code=404, detail="User not found")
    if user.username:
        users_db[user.id]["username"] = user.username
        return {"message": "User updated", "user": users_db[user.id]}
    raise HTTPException(status_code=400, detail="Missing new username")

@app.patch("/patch_user")
def patch_user(data: dict):
    """Partially update a user"""
    user_id = data.get("id")
    if user_id not in users_db:
        raise HTTPException(status_code=404, detail="User not found")
    for key, value in data.items():
        if key != "id":
            users_db[user_id][key] = value
    return {"message": "User patched", "user": users_db[user_id]}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)
