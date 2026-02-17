from flask import Flask, request, jsonify

app = Flask(__name__)

# In-memory storage for the shopping cart
shopping_cart = {}

@app.route('/add', methods=['POST'])
def add_item():
    data = request.get_json()
    item_id = data['item_id']
    quantity = data['quantity']
    
    if item_id in shopping_cart:
        shopping_cart[item_id] += quantity
    else:
        shopping_cart[item_id] = quantity
    
    return jsonify({"message": "Item added to cart successfully"}), 201

@app.route('/remove', methods=['POST'])
def remove_item():
    data = request.get_json()
    item_id = data['item_id']
    quantity = data['quantity']
    
    if item_id in shopping_cart:
        if shopping_cart[item_id] > quantity:
            shopping_cart[item_id] -= quantity
        else:
            del shopping_cart[item_id]
    
    return jsonify({"message": "Item removed from cart successfully"}), 200

@app.route('/view', methods=['GET'])
def view_cart():
    return jsonify(shopping_cart), 200

if __name__ == '__main__':
    app.run(debug=True)