from flask import Flask, request, jsonify

app = Flask(__name__)
users_db = {} # In-memory database for demonstration

@app.route("/users", methods=["GET"])
def get_user():
    user_id = request.args.get("id")
    user = users_db.get(user_id)
    if user:
        return jsonify(user), 200
    return jsonify({"error": "User not found"}), 404

@app.route("/all_users", methods=["GET"])
def get_all_users():
    return jsonify(users_db), 200

@app.route("/add_user", methods=["POST"])
def add_user():
    data = request.json
    print(f"Received data: {data}")  # Debugging statement
    user_id = data.get("id")
    username = data.get("username")
    email = data.get("email")
    if user_id in users_db:
        return jsonify({"error": "User ID already exists"}), 400
    if user_id and username:
        users_db[user_id] = {"id": user_id, "username": username, "email": email}
        return jsonify({"message": "User added", "user": users_db[user_id]}), 201
    return jsonify({"error": "Missing user ID or username"}), 400

@app.route("/delete_user", methods=["DELETE"])
def delete_user():
    user_id = request.args.get("id")
    print(f"Attempting to delete user with ID: {user_id}")  # Debugging statement
    if user_id in users_db:
        del users_db[user_id]
        return jsonify({"message": "User deleted"}), 200
    return jsonify({"error": "User not found"}), 404

@app.route("/update_user", methods=["PUT"])
def update_user():
    data = request.json
    user_id = data.get("id")
    new_username = data.get("username")
    new_email = data.get("email")
    if user_id in users_db:
        if new_username:
            users_db[user_id]["username"] = new_username
        if new_email:
            users_db[user_id]["email"] = new_email
        return jsonify({"message": "User updated", "user": users_db[user_id]}), 200
    return jsonify({"error": "User not found"}), 404    

@app.route("/patch_user", methods=["PATCH"])
def patch_user():
    data = request.json
    user_id = data.get("id")
    if user_id in users_db:
        for key, value in data.items():
            if key != "id":
                users_db[user_id][key] = value
        return jsonify({"message": "User patched", "user": users_db[user_id]}), 200
    return jsonify({"error": "User not found"}), 404

if __name__ == "__main__":
    app.run(debug=True)