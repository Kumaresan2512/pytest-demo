import axios from 'axios';

const API_BASE_URL = 'http://127.0.0.1:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// User APIs
export const userAPI = {
  create: (userData) => api.post('/users/', userData),
  getAll: () => api.get('/users'),
  getById: (id) => api.get(`/users/${id}`),
  update: (id, userData) => api.put(`/users/${id}`, userData),
  delete: (id) => api.delete(`/users/${id}`),
};

// Product APIs
export const productAPI = {
  create: (productData) => api.post('/products/', productData),
  getAll: () => api.get('/products/'),
  getById: (id) => api.get(`/products/${id}`),
  update: (id, productData) => api.put(`/products/${id}`, productData),
  delete: (id) => api.delete(`/products/${id}`),
};

// Cart APIs
export const cartAPI = {
  addItem: (userId, cartData) => api.post(`/cart/${userId}`, cartData),
  getCart: (userId) => api.get(`/cart/${userId}`),
  removeItem: (userId, itemId) => api.delete(`/cart/${userId}/${itemId}`),
};

export default api;
