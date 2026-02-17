import React, { useState } from 'react';
import './App.css';
import UserManagement from './components/UserManagement';
import ProductManagement from './components/ProductManagement';
import CartManagement from './components/CartManagement';

function App() {
  const [activeTab, setActiveTab] = useState('users');

  return (
    <div className="app">
      <header className="header">
        <h1>E-Commerce Management System</h1>
        <p>Manage Users, Products, and Shopping Cart</p>
      </header>

      <nav className="nav-tabs">
        <button
          className={`tab-button ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          Users
        </button>
        <button
          className={`tab-button ${activeTab === 'products' ? 'active' : ''}`}
          onClick={() => setActiveTab('products')}
        >
          Products
        </button>
        <button
          className={`tab-button ${activeTab === 'cart' ? 'active' : ''}`}
          onClick={() => setActiveTab('cart')}
        >
          Shopping Cart
        </button>
      </nav>

      <main className="main-content">
        {activeTab === 'users' && <UserManagement />}
        {activeTab === 'products' && <ProductManagement />}
        {activeTab === 'cart' && <CartManagement />}
      </main>
    </div>
  );
}

export default App;
