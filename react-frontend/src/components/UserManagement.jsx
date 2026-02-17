import React, { useState, useEffect } from 'react';
import { userAPI } from '../services/api';
import './Management.css';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({ username: '', email: '', phone_number: '', password: '' });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await userAPI.getAll();
      setUsers(response.data);
      setLoading(false);
    } catch (err) {
      setError('Error fetching users');
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.username || !formData.email || !formData.phone_number || !formData.password) {
      setError('All fields are required');
      return;
    }

    try {
      setLoading(true);
      setError('');
      if (editingId) {
        await userAPI.update(editingId, formData);
        setUsers(users.map(u => u.id === editingId ? { ...formData, id: editingId } : u));
        setEditingId(null);
      } else {
        const response = await userAPI.create(formData);
        setUsers([...users, response.data]);
      }
      setFormData({ username: '', email: '', phone_number: '', password: '' });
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
        setError('Error saving user');
      }
      setLoading(false);
    }
  };

  const handleEdit = (user) => {
    setFormData({ username: user.username, email: user.email, phone_number: user.phone_number, password: '' });
    setEditingId(user.id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure?')) return;
    try {
      await userAPI.delete(id);
      setUsers(users.filter(u => u.id !== id));
    } catch (err) {
      setError('Error deleting user');
    }
  };

  return (
    <div className="management-container">
      <h2>User Management</h2>
      
      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />
        <input
          type="text"
          name="phone_number"
          placeholder="Phone Number"
          value={formData.phone_number}
          onChange={handleChange}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
        />
        <button type="submit" disabled={loading}>
          {editingId ? 'Update User' : 'Add User'}
        </button>
        {editingId && (
          <button type="button" onClick={() => { setEditingId(null); setFormData({ username: '', email: '', phone_number: '', password: '' }); }}>
            Cancel
          </button>
        )}
      </form>

      <div className="list">
        <h3>Users List</h3>
        {users.length === 0 ? (
          <p>No users added yet</p>
        ) : (
          users.map(user => (
            <div key={user.id} className="item">
              <div>
                <strong>{user.username}</strong>
                <p>Email: {user.email}</p>
                <p>Phone: {user.phone_number}</p>
              </div>
              <div className="actions">
                <button onClick={() => handleEdit(user)}>Edit</button>
                <button onClick={() => handleDelete(user.id)}>Delete</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default UserManagement;
