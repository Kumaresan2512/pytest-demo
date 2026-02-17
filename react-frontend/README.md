# E-Commerce Management System - React Frontend

A simple React frontend application for managing users, products, and shopping carts, built with Vite and Axios.

## Features

- **User Management**: Create, read, update, and delete users
- **Product Management**: Manage product inventory with name, description, price, and stock quantity
- **Shopping Cart**: Add items to cart, view cart contents, and remove items
- **Real-time API Integration**: Connects to FastAPI backend running on `http://127.0.0.1:8000`

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- FastAPI backend running on `http://127.0.0.1:8000`

## Installation

1. Install dependencies:
```bash
npm install
```

2. Make sure your FastAPI backend is running on `http://127.0.0.1:8000`

## Development

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173/`

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

## Project Structure

```
src/
├── components/
│   ├── UserManagement.jsx      # User CRUD operations
│   ├── ProductManagement.jsx   # Product CRUD operations
│   ├── CartManagement.jsx      # Shopping cart management
│   └── Management.css          # Component styles
├── services/
│   └── api.js                  # Axios API client
├── App.jsx                     # Main app component
├── App.css                     # App styles
└── main.jsx                    # Entry point
```

## API Endpoints Used

### Users
- `POST /users/` - Create user
- `GET /users/{user_id}` - Get user
- `PUT /users/{user_id}` - Update user
- `DELETE /users/{user_id}` - Delete user

### Products
- `POST /products/` - Create product
- `GET /products/` - Get all products
- `GET /products/{product_id}` - Get product
- `PUT /products/{product_id}` - Update product
- `DELETE /products/{product_id}` - Delete product

### Cart
- `POST /cart/{user_id}` - Add item to cart
- `GET /cart/{user_id}` - Get cart items
- `DELETE /cart/{user_id}/{cart_item_id}` - Remove item from cart

## Configuration

The API base URL is set to `http://127.0.0.1:8000` in `src/services/api.js`. 
To change it, modify the `API_BASE_URL` constant.

## Technologies Used

- React 18
- Vite
- Axios
- CSS3

## Notes

- The app requires the FastAPI backend to be running for full functionality
- CORS should be enabled on the backend to allow requests from the frontend
- Products are fetched on load and displayed in real-time

## License

MIT
