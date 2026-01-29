# E-Commerce API Documentation

API CRUD E-Commerce dengan Node.js dan MySQL menggunakan Sequelize ORM.

## Fitur Utama

✅ **Authentication & Authorization**
- Login dan Register dengan JWT
- Auto-create store saat user register
- Admin management untuk kategori
- Role-based access control (User vs Admin)

✅ **Store Management**
- Setiap user memiliki satu toko
- CRUD operations untuk toko
- Toko otomatis dibuat saat register

✅ **Product Management**
- CRUD products dengan file upload
- Filtering dan search
- Pagination seperti EchoAPI
- Stock management
- Hanya owner toko bisa manage produk mereka

✅ **Category Management**
- Hanya admin yang bisa CRUD kategori
- Unique category names
- Filtering dan pagination

✅ **Review & Rating**
- User bisa review produk
- Rating 1-5 stars
- Description wajib diisi
- Satu review per user per produk

✅ **Order & Transaction**
- Create order dengan multiple items
- Product logging saat transaksi
- Status tracking (pending, processing, shipped, delivered, cancelled)
- Automatic stock reduction

✅ **Data Privacy**
- User hanya bisa lihat data mereka sendiri
- Email dan phone no duplikat
- Password di-hash dengan bcrypt

## Setup & Installation

### Prerequisites
- Node.js v14+
- MySQL v5.7+
- npm atau yarn

### Install Dependencies
```bash
npm install
```

### Environment Setup
Buat file `.env` di root directory:
```
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_NAME=toko_online
DB_USER=root
DB_PASS=
JWT_SECRET=your-secret-key-here
```

### Database Setup
Pastikan MySQL sudah running dan buat database:
```sql
CREATE DATABASE toko_online;
```

### Run Server
Development:
```bash
npm run dev
```

Production:
```bash
npm start
```

Server akan berjalan di `http://localhost:3000`

## API Endpoints

### Authentication
```
POST   /api/auth/login       - Login user
POST   /api/auth/register    - Register user (auto-create store)
```

### User Profile
```
GET    /api/users/profile/me           - Get current user profile
PUT    /api/users/profile/me           - Update current user profile
DELETE /api/users/profile/me           - Delete current user account
GET    /api/users/:id                  - Get public user info
GET    /api/users                      - List all users (admin only)
```

### Store Management
```
GET    /api/stores/my-store            - Get current user's store
PUT    /api/stores/my-store            - Update current user's store
GET    /api/stores/:storeId            - Get store by ID
GET    /api/stores                     - List all stores with pagination
```

### Products
```
POST   /api/products                   - Create product (with image upload)
GET    /api/products                   - List products (with filtering & pagination)
GET    /api/products/:id               - Get product details
PUT    /api/products/:id               - Update product (owner only)
DELETE /api/products/:id               - Delete product (owner only)

Query Parameters:
- page=1&limit=10              (pagination)
- categoryId=1                 (filter by category)
- storeId=1                    (filter by store)
- search=keyword               (search by name/description)
- minPrice=100&maxPrice=5000   (price range)
- sortBy=price&order=DESC      (sorting)
```

### Categories
```
POST   /api/categories                 - Create category (admin only)
GET    /api/categories                 - List categories (with pagination & search)
GET    /api/categories/:id             - Get category details
PUT    /api/categories/:id             - Update category (admin only)
DELETE /api/categories/:id             - Delete category (admin only)
```

### Reviews & Ratings
```
POST   /api/reviews                    - Create review for product
GET    /api/reviews/product/:productId - Get product reviews
GET    /api/reviews/my-reviews         - Get my reviews
PUT    /api/reviews/:reviewId          - Update my review (owner only)
DELETE /api/reviews/:reviewId          - Delete my review (owner only)
```

### Orders & Transactions
```
POST   /api/orders                     - Create order
GET    /api/orders                     - List orders (user sees own, admin sees all)
GET    /api/orders/:id                 - Get order details
PATCH  /api/orders/:id/status          - Update order status (admin only)
GET    /api/orders/:orderId/logs       - Get product logs for order
```

## Request Examples

### Register User
```bash
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "081234567890"
}
```

### Login
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "success": true,
  "message": "Login successful",
  "user": { ... },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Create Product (with image)
```bash
POST /api/products
Authorization: Bearer {token}
Content-Type: multipart/form-data

Form Data:
- name: "Product Name"
- description: "Product Description"
- price: 100000
- stock: 50
- categoryId: 1
- image: <file>
```

### Create Order
```bash
POST /api/orders
Authorization: Bearer {token}
Content-Type: application/json

{
  "items": [
    { "productId": 1, "quantity": 2 },
    { "productId": 3, "quantity": 1 }
  ]
}
```

### Create Review
```bash
POST /api/reviews
Authorization: Bearer {token}
Content-Type: application/json

{
  "productId": 1,
  "rating": 5,
  "description": "Amazing product! Very satisfied with the quality."
}
```

### Create Category (admin only)
```bash
POST /api/categories
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Electronics",
  "description": "Electronic products"
}
```

### Update Order Status (admin only)
```bash
PATCH /api/orders/1/status
Authorization: Bearer {token}
Content-Type: application/json

{
  "status": "shipped"
}
```

## Authentication Headers
Semua request yang protected harus menambahkan header:
```
Authorization: Bearer {JWT_TOKEN}
```

## Error Handling

Responses akan mengembalikan format:
```json
{
  "error": "Error message"
}
```

atau

```json
{
  "success": true,
  "message": "Success message",
  "data": {}
}
```

## Database Schema

### Users
- id (PK)
- name
- email (UNIQUE)
- phone (UNIQUE)
- password (hashed)
- isAdmin (default: false)
- createdAt, updatedAt

### Stores
- id (PK)
- userId (FK, UNIQUE)
- name
- description
- address
- phone
- image
- createdAt, updatedAt

### Categories
- id (PK)
- name (UNIQUE)
- description
- createdByAdmin
- createdAt, updatedAt

### Products
- id (PK)
- name
- description
- price
- stock
- categoryId (FK)
- storeId (FK)
- image
- createdAt, updatedAt

### Reviews
- id (PK)
- productId (FK)
- userId (FK)
- rating (1-5)
- description
- createdAt, updatedAt

### Orders
- id (PK)
- userId (FK)
- total
- status
- createdAt, updatedAt

### OrderItems
- id (PK)
- orderId (FK)
- productId (FK)
- quantity
- price
- createdAt, updatedAt

### ProductLogs
- id (PK)
- productId (FK)
- orderId (FK)
- name
- description
- price
- quantity
- loggedAt

## Architecture

Menggunakan Clean Architecture dengan struktur:
```
src/
├── app.js              - Express setup
├── server.js           - Server entry point
├── config/
│   └── database.js     - Database configuration
├── controllers/        - Business logic
├── middleware/         - Auth, upload, etc
├── models/             - Sequelize models
└── routes/             - API routes
```

## Features Implemented

✅ Service login dan register
✅ Ketika berhasil register, toko otomatis terbuat
✅ Service untuk mengelola toko
✅ Service produk dengan upload file
✅ Service untuk review produk
✅ Service kategori (admin only)
✅ Service transaksi/order
✅ JWT authentication
✅ File upload support
✅ Pagination (like EchoAPI)
✅ Filtering data
✅ Email dan phone tidak boleh duplikat
✅ User tidak bisa lihat data user lain
✅ Product log saat transaksi
✅ Clean architecture

## Additional Notes

- Semua password di-hash menggunakan bcrypt
- JWT token valid selama 24 jam
- File upload dibatasi 5MB (only images)
- Product logs mencatat data produk saat transaksi terjadi
- Stock otomatis berkurang saat order dibuat

## License

MIT
