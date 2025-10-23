# 🛍️ E-Commerce Website - Complete Documentation


## 📋 Table of Contents
- [Project Overview](#project-overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Installation & Setup](#installation--setup)
- [Database Setup](#database-setup)
- [API Endpoints](#api-endpoints)
- [Frontend Components](#frontend-components)
- [Execution Flow](#execution-flow)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)

## 🚀 Project Overview

A full-stack e-commerce web application built with React.js frontend and Node.js backend with MySQL database. The platform provides a complete shopping experience with user authentication, product management, shopping cart, and order processing.

### 🎯 Key Objectives
- Provide seamless online shopping experience
- Secure user authentication and authorization
- Efficient product management system
- Responsive and intuitive user interface
- Robust order processing system

## ✨ Features

### 🔐 Authentication & User Management
- User registration and login
- JWT-based authentication
- Protected routes
- User profile management

### 🏪 Product Management
- Product catalog with categories
- Advanced search and filtering
- Product details and images
- Stock management
- Featured products highlighting

### 🛒 Shopping Cart
- Add/remove products from cart
- Quantity management
- Persistent cart data (localStorage)
- Real-time cart updates

### 📦 Order Management
- Order creation and processing
- Order history
- Order status tracking
- Secure checkout process

### 👨‍💼 Admin Panel
- Product CRUD operations
- Category management
- Order management
- Admin-only access control

## 🛠 Technology Stack

### Frontend
- **React.js** - UI framework
- **React Router** - Navigation
- **Axios** - HTTP client
- **Context API** - State management
- **CSS3** - Styling with modern features

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **JWT** - Authentication
- **bcrypt** - Password hashing
- **CORS** - Cross-origin resource sharing

### Database
- **MySQL** - Relational database
- **Database migrations** - Schema management

### Development Tools
- **npm** - Package management
- **Nodemon** - Development server
- **Git** - Version control

## 📁 Project Structure

```
ecommerce-app/
├── frontend/                 # React.js frontend
│   ├── public/
│   │   ├── index.html
│   │   └── manifest.json
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   │   ├── Navbar.js
│   │   │   ├── ProductCard.js
│   │   │   ├── SearchBar.js
│   │   │   ├── CategoryFilter.js
│   │   │   └── Footer.js
│   │   ├── pages/          # Page components
│   │   │   ├── Home.js
│   │   │   ├── Products.js
│   │   │   ├── ProductDetail.js
│   │   │   ├── Cart.js
│   │   │   ├── Checkout.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   └── Admin.js
│   │   ├── context/        # React Context
│   │   │   ├── AuthContext.js
│   │   │   └── CartContext.js
│   │   ├── services/       # API services
│   │   │   └── api.js
│   │   ├── styles/         # CSS files
│   │   │   ├── App.css
│   │   │   ├── Navbar.css
│   │   │   ├── Home.css
│   │   │   └── ...
│   │   └── App.js
│   ├── package.json
│   └── README.md
│
├── backend/                 # Node.js backend
│   ├── config/
│   │   └── database.js     # Database configuration
│   ├── controllers/        # Route controllers
│   │   ├── authController.js
│   │   ├── productController.js
│   │   └── orderController.js
│   ├── middleware/         # Custom middleware
│   │   ├── auth.js
│   │   └── validation.js
│   ├── models/            # Database models
│   │   ├── User.js
│   │   ├── Product.js
│   │   └── Order.js
│   ├── routes/            # API routes
│   │   ├── auth.js
│   │   ├── products.js
│   │   └── orders.js
│   ├── app.js             # Express app configuration
│   ├── server.js          # Server entry point
│   └── package.json
│
└── database/              # Database scripts
    ├── schema.sql         # Database schema
    └── seeds.sql          # Sample data
```

## ⚡ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)
- MySQL (v8.0 or higher)

### Step 1: Clone the Repository
```bash
git clone <repository-url>
cd ecommerce-app
```

### Step 2: Backend Setup
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create environment configuration
# Create a .env file in backend directory with:
# DB_HOST=localhost
# DB_USER=your_mysql_username
# DB_PASSWORD=your_mysql_password
# DB_NAME=ecommerce_db
# JWT_SECRET=your_jwt_secret_key
# PORT=5000

# Start the backend server
npm run dev
```
The backend server will run on `http://localhost:5000`

### Step 3: Frontend Setup
```bash
# Open a new terminal and navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the frontend development server
npm start
```
The frontend application will run on `http://localhost:3000`

## 🗃 Database Setup

### Step 1: Create Database
```sql
CREATE DATABASE IF NOT EXISTS ecommerce_db;
USE ecommerce_db;
```

### Step 2: Execute Schema
Run the provided SQL schema to create all tables:

```sql
-- Users table
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Categories table
CREATE TABLE categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  image_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Products table
CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  category_id INT,
  image_url VARCHAR(500),
  stock_quantity INT DEFAULT 0,
  featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
);

-- Orders table
CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  total_amount DECIMAL(10,2) NOT NULL,
  status ENUM('pending', 'confirmed', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending',
  shipping_address TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Order items table
CREATE TABLE order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT,
  product_id INT,
  quantity INT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Create indexes for better performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_products_price ON products(price);
CREATE INDEX idx_products_featured ON products(featured);
CREATE INDEX idx_orders_user ON orders(user_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_order_items_order ON order_items(order_id);
CREATE INDEX idx_order_items_product ON order_items(product_id);
```

### Step 3: Insert Sample Data
```sql
-- Insert sample categories
INSERT INTO categories (name, description) VALUES
('Electronics', 'Latest electronic devices and gadgets'),
('Clothing', 'Fashionable clothing for all seasons'),
('Books', 'Educational and entertaining books'),
('Home & Garden', 'Everything for your home and garden'),
('Sports', 'Sports equipment and accessories'),
('Beauty', 'Beauty and personal care products');

-- Insert sample products
INSERT INTO products (name, description, price, category_id, stock_quantity, featured) VALUES
('Smartphone X', 'Latest smartphone with advanced camera and processor', 799.99, 1, 50, TRUE),
('Gaming Laptop', 'High-performance laptop for gaming and work', 1299.99, 1, 25, TRUE),
('Wireless Headphones', 'Noise-cancelling wireless headphones', 199.99, 1, 100, FALSE),
('Cotton T-Shirt', 'Comfortable 100% cotton t-shirt', 24.99, 2, 200, FALSE),
('Designer Jeans', 'Premium quality denim jeans', 89.99, 2, 75, TRUE),
('Winter Jacket', 'Warm and stylish winter jacket', 149.99, 2, 40, FALSE),
('Bestseller Novel', 'Award-winning fiction novel', 14.99, 3, 150, TRUE),
('Cookbook', 'Collection of delicious recipes', 29.99, 3, 80, FALSE),
('Garden Tool Set', 'Complete gardening tool kit', 49.99, 4, 60, FALSE),
('Indoor Plant', 'Beautiful indoor decorative plant', 34.99, 4, 30, TRUE),
('Basketball', 'Professional quality basketball', 39.99, 5, 90, FALSE),
('Yoga Mat', 'Non-slip premium yoga mat', 29.99, 5, 120, FALSE),
('Skincare Set', 'Complete daily skincare routine', 79.99, 6, 70, TRUE),
('Perfume', 'Luxury fragrance for everyday wear', 59.99, 6, 45, FALSE);
```

## 🌐 API Endpoints

### Authentication Routes
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | User registration | No |
| POST | `/api/auth/login` | User login | No |

### Product Routes
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/products` | Get all products | No |
| GET | `/api/products/:id` | Get single product | No |
| POST | `/api/products` | Create new product | Yes (Admin) |
| PUT | `/api/products/:id` | Update product | Yes (Admin) |
| DELETE | `/api/products/:id` | Delete product | Yes (Admin) |

### Order Routes
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/orders` | Create new order | Yes |
| GET | `/api/orders` | Get user orders | Yes |
| GET | `/api/orders/:id` | Get order details | Yes |

## 🎨 Frontend Components

### Core Components
- **Navbar**: Navigation with user authentication state
- **ProductCard**: Product display component
- **SearchBar**: Product search functionality
- **CategoryFilter**: Category-based filtering
- **Footer**: Site footer with links

### Page Components
- **Home**: Landing page with featured products
- **Products**: Product listing with filters
- **ProductDetail**: Individual product details
- **Cart**: Shopping cart management
- **Checkout**: Order processing
- **Login/Register**: Authentication forms
- **Admin**: Admin dashboard for product management

### Context Providers
- **AuthContext**: Manages user authentication state
- **CartContext**: Manages shopping cart state

## 🔄 Execution Flow

### User Registration Flow
1. User navigates to registration page
2. Fills registration form (name, email, password)
3. Backend validates and creates user account
4. JWT token generated and stored
5. User redirected to home page

### Product Browsing Flow
1. User views products on home page or products page
2. Applies filters (category, search)
3. Clicks on product for details
4. Adds product to cart
5. Cart updates in real-time

### Checkout Flow
1. User reviews cart items
2. Proceeds to checkout (requires login)
3. Enters shipping information
4. Places order
5. Order confirmation displayed

### Admin Flow
1. Admin logs in with privileged account
2. Accesses admin panel
3. Manages products (add, edit, delete)
4. Views orders and updates status

## 🚀 Deployment

### Backend Deployment
1. Set up production environment variables
2. Build the application
3. Deploy to cloud platform (Heroku, AWS, etc.)
4. Configure production database

### Frontend Deployment
1. Build the React application
2. Deploy to static hosting (Netlify, Vercel, etc.)
3. Update API endpoints for production

### Database Deployment
1. Set up production MySQL database
2. Run migration scripts
3. Configure secure connections

## 🛠 Troubleshooting

### Common Issues

#### Backend Connection Issues
```bash
# Check if backend is running
curl http://localhost:5000/api/products

# Verify database connection
mysql -u username -p ecommerce_db
```

#### Frontend Build Issues
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

#### Database Connection Issues
- Verify MySQL service is running
- Check database credentials in .env file
- Ensure database exists and tables are created

### Development Tips
- Use browser developer tools for debugging
- Check network tab for API requests
- Verify CORS configuration for frontend-backend communication
- Monitor console for error messages

## 📞 Support

For issues and questions:
1. Check the troubleshooting section
2. Verify all prerequisites are installed
3. Ensure database is properly configured
4. Check server logs for error messages

## 📄 License

This project is licensed under the MIT License.

