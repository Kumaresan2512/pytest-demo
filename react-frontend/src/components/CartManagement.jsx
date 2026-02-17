import React, { useState } from 'react';
import { cartAPI, productAPI } from '../services/api';
import './Management.css';

const CartManagement = () => {
  const [userId, setUserId] = useState('');
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([]);
  const [cartForm, setCartForm] = useState({ product_id: '', quantity: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFetchCart = async () => {
    if (!userId) {
      setError('Please enter a User ID');
      return;
    }
    try {
      setLoading(true);
      setError('');
      const response = await cartAPI.getCart(userId);
      setCart(response.data);
      
      // Fetch all products to show their details
      const productsResponse = await productAPI.getAll();
      setProducts(productsResponse.data);
      setLoading(false);
    } catch (err) {
      setError(err.response?.data?.detail || 'Error fetching cart');
      setLoading(false);
    }
  };

  const handleAddItem = async (e) => {
    e.preventDefault();
    if (!userId) {
      setError('Please enter a User ID');
      return;
    }
    if (!cartForm.product_id || !cartForm.quantity) {
      setError('Product ID and Quantity are required');
      return;
    }

    try {
      setLoading(true);
      setError('');
      const data = {
        product_id: parseInt(cartForm.product_id),
        quantity: parseInt(cartForm.quantity),
      };
      await cartAPI.addItem(userId, data);
      setCartForm({ product_id: '', quantity: '' });
      // Refresh cart
      const response = await cartAPI.getCart(userId);
      setCart(response.data);
      setLoading(false);
    } catch (err) {
      setError(err.response?.data?.detail || 'Error adding item to cart');
      setLoading(false);
    }
  };

  const handleRemoveItem = async (itemId) => {
    if (!window.confirm('Remove this item from cart?')) return;
    try {
      await cartAPI.removeItem(userId, itemId);
      setCart(cart.filter(item => item.id !== itemId));
    } catch (err) {
      setError('Error removing item from cart');
    }
  };

  const getProductName = (productId) => {
    const product = products.find(p => p.id === productId);
    return product ? product.name : `Product ${productId}`;
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => {
      const product = products.find(p => p.id === item.product_id);
      return total + (product ? product.price * item.quantity : 0);
    }, 0).toFixed(2);
  };

  return (
    <div className="management-container">
      <h2>Shopping Cart Management</h2>
      
      {error && <div className="error-message">{error}</div>}

      <div className="cart-section">
        <div className="user-section">
          <label>
            User ID:
            <input
              type="number"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              placeholder="Enter user ID"
            />
          </label>
          <button onClick={handleFetchCart} disabled={loading}>
            Load Cart
          </button>
        </div>

        <form onSubmit={handleAddItem} className="form">
          <h3>Add Item to Cart</h3>
          <input
            type="number"
            name="product_id"
            placeholder="Product ID"
            value={cartForm.product_id}
            onChange={(e) => setCartForm({ ...cartForm, product_id: e.target.value })}
          />
          <input
            type="number"
            name="quantity"
            placeholder="Quantity"
            value={cartForm.quantity}
            onChange={(e) => setCartForm({ ...cartForm, quantity: e.target.value })}
          />
          <button type="submit" disabled={loading}>
            Add to Cart
          </button>
        </form>
      </div>

      <div className="list">
        <h3>Cart Items</h3>
        {cart.length === 0 ? (
          <p>Cart is empty</p>
        ) : (
          <>
            {cart.map(item => (
              <div key={item.id} className="item">
                <div>
                  <strong>{getProductName(item.product_id)}</strong>
                  <p>Product ID: {item.product_id}</p>
                  <p>Quantity: {item.quantity}</p>
                </div>
                <div className="actions">
                  <button onClick={() => handleRemoveItem(item.id)}>Remove</button>
                </div>
              </div>
            ))}
            <div className="cart-total">
              <strong>Total Price: ${getTotalPrice()}</strong>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CartManagement;
