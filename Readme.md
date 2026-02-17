# create venv
    python3 -m venv venv

# Activate virtual environment
    source venv/bin/activate

# Install Pytest
    pip3 install pytest 
    pip3 install pytest-mock
    pip3 install pytest-cov

# Install requests
# Install Flask
   pip3 install flask
   pip3 install requests

# HTTP METHODS
    -------------
    GET => Select * from users where userid = 1; => Retrieve
    POST => Insert into users values ("kumar","bangalore") => Create
    DELETE => delete from users where userid=1 => Remove
    PUT => update users set name = 'ravi', locaion = 'chennai' where userid =1 => Update all columns
    PATCH => update users set name = "ravi" where userid =1 => Update any one or two columns

# Status codes:
    --------------
    200 => Success
    201 => Created
    400 => Bad request 
    401 => Unauthorized 
    403 => Forbidden
    500 => Internal Server Error

# FastAPI & Uvicorn
    pip3 install fastapi
    pip install uvicorn

# Docker 

# 1. Remove the old, incompatible volume
docker volume rm pgdata

# 2. Run the container with the new path mapping
docker run --name local-postgres \
  -e POSTGRES_USER=kumar \
  -e POSTGRES_PASSWORD=python \
  -e POSTGRES_DB=training \
  -p 5432:5432 \
  -v pgdata:/var/lib/postgresql \
  -d postgres

# -- 1. Products Table
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    stock_quantity INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

# -- 2. Users Table
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

# -- 3. Shopping Cart Table (Links Users to Products)
CREATE TABLE cart_items (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
    quantity INTEGER DEFAULT 1 CHECK (quantity > 0),
    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

# -- Insert Sample Products
INSERT INTO products (name, description, price, stock_quantity) VALUES
('Mechanical Keyboard', 'RGB Backlit, Brown Switches', 89.99, 50),
('Wireless Mouse', 'Ergonomic 16000 DPI', 45.50, 120),
('UltraWide Monitor', '34-inch Curved 144Hz', 399.00, 15);

# -- Insert a Sample User
INSERT INTO users (username, email, password_hash) VALUES
('johndoe', 'john@example.com', 'hashed_password_123');

# -- Add Items to John's Cart
INSERT INTO cart_items (user_id, product_id, quantity) VALUES
(1, 1, 1), -- 1 Keyboard
(1, 2, 2); -- 2 Mice

# Alter

# -- 1. Ensure email is unique and not null
ALTER TABLE users 
ALTER COLUMN email SET NOT NULL;

# -- 2. Add a constraint to ensure the email at least looks like an email
ALTER TABLE users 
ADD CONSTRAINT check_email_format 
CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$');


# -- 3. Ensure phone_number is also present for new registrations
ALTER TABLE users 
ADD COLUMN phone_number VARCHAR(20) UNIQUE;

# -- 4. Ensure phone_number is not null
ALTER TABLE users 
ALTER COLUMN phone_number SET NOT NULL;