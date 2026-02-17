import React, { useState, useEffect } from 'react';
import { productAPI } from '../services/api';
import './Management.css';

const ProductManagement = () => {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({ name: '', description: '', price: '', stock_quantity: '' });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await productAPI.getAll();
      setProducts(response.data);
      setLoading(false);
    } catch (err) {
      setError('Error fetching products');
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price || formData.stock_quantity === '') {
      setError('Name, price, and stock quantity are required');
      return;
    }

    try {
      setLoading(true);
      setError('');
      const data = {
        name: formData.name,
        description: formData.description,
        price: parseFloat(formData.price),
        stock_quantity: parseInt(formData.stock_quantity),
      };

      if (editingId) {
        await productAPI.update(editingId, data);
        setProducts(products.map(p => p.id === editingId ? { ...data, id: editingId } : p));
        setEditingId(null);
      } else {
        const response = await productAPI.create(data);
        setProducts([...products, response.data]);
      }
      setFormData({ name: '', description: '', price: '', stock_quantity: '' });
      setLoading(false);
    } catch (err) {
      // Handle validation errors from FastAPI
      if (err.response?.data?.detail) {
        if (Array.isArray(err.response.data.detail)) {
          // Multiple validation errors
          const errorMsg = err.response.data.detail.map(e => `${e.loc?.join('.')}: ${e.msg}`).join(', ');
          setError(errorMsg);
        } else {
          setError(err.response.data.detail);
        }
      } else {
        setError('Error saving product');
      }
      setLoading(false);
    }
  };

  const handleEdit = (product) => {
    setFormData({
      name: product.name,
      description: product.description || '',
      price: product.price,
      stock_quantity: product.stock_quantity,
    });
    setEditingId(product.id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure?')) return;
    try {
      await productAPI.delete(id);
      setProducts(products.filter(p => p.id !== id));
    } catch (err) {
      setError('Error deleting product');
    }
  };

  return (
    <div className="management-container">
      <h2>Product Management</h2>
      
      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          name="name"
          placeholder="Product Name"
          value={formData.name}
          onChange={handleChange}
        />
        <input
          type="text"
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          step="0.01"
          value={formData.price}
          onChange={handleChange}
        />
        <input
          type="number"
          name="stock_quantity"
          placeholder="Stock Quantity"
          value={formData.stock_quantity}
          onChange={handleChange}
        />
        <button type="submit" disabled={loading}>
          {editingId ? 'Update Product' : 'Add Product'}
        </button>
        {editingId && (
          <button type="button" onClick={() => { setEditingId(null); setFormData({ name: '', description: '', price: '', stock_quantity: '' }); }}>
            Cancel
          </button>
        )}
      </form>

      <div className="list">
        <h3>Products List</h3>
        {products.length === 0 ? (
          <p>No products added yet</p>
        ) : (
          products.map(product => (
            <div key={product.id} className="item">
              <div>
                <strong>{product.name}</strong>
                <p>Description: {product.description || 'N/A'}</p>
                <p>Price: ${product.price}</p>
                <p>Stock: {product.stock_quantity}</p>
              </div>
              <div className="actions">
                <button onClick={() => handleEdit(product)}>Edit</button>
                <button onClick={() => handleDelete(product.id)}>Delete</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ProductManagement;
