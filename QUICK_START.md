# Quick Start Guide 🚀

## Instalasi Cepat

### 1. Clone Repository
```bash
cd your-project-directory
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Environment
```bash
cp .env.example .env
```

Edit `.env` dengan credentials MySQL Anda:
```
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_NAME=toko_online
DB_USER=root
DB_PASS=your_password
JWT_SECRET=your-secret-key-here
```

### 4. Create Database
```bash
mysql -u root -p
CREATE DATABASE toko_online;
exit;
```

### 5. Setup Admin (Optional)
```bash
npm run setup
```

Admin akan dibuat dengan:
- Email: `admin@ecommerce.com`
- Password: `admin123456` (CHANGE THIS!)

### 6. Start Server
```bash
npm run dev
```

Server berjalan di: `http://localhost:3000`

---

## Quick API Test

### 1. Register User
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "phone": "081234567890"
  }'
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully and store created",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "081234567890",
    "isAdmin": false
  }
}
```

### 2. Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "user": { ... },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

Simpan `token` untuk request berikutnya!

### 3. Get User Profile
```bash
curl -X GET http://localhost:3000/api/users/profile/me \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### 4. Get My Store
```bash
curl -X GET http://localhost:3000/api/stores/my-store \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### 5. Update Store
```bash
curl -X PUT http://localhost:3000/api/stores/my-store \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "My Amazing Shop",
    "description": "Welcome to my shop!",
    "address": "123 Main Street",
    "phone": "081234567890"
  }'
```

### 6. Create Product with Image
```bash
curl -X POST http://localhost:3000/api/products \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "name=Laptop Gaming" \
  -F "description=High performance laptop" \
  -F "price=15000000" \
  -F "stock=10" \
  -F "categoryId=1" \
  -F "image=@/path/to/image.jpg"
```

### 7. Get Products (with filtering)
```bash
# Get all products
curl http://localhost:3000/api/products

# With pagination
curl "http://localhost:3000/api/products?page=1&limit=10"

# Filter by category
curl "http://localhost:3000/api/products?categoryId=1"

# Search
curl "http://localhost:3000/api/products?search=laptop"

# Price range
curl "http://localhost:3000/api/products?minPrice=100000&maxPrice=20000000"

# Sorting
curl "http://localhost:3000/api/products?sortBy=price&order=ASC"
```

### 8. Create Review
```bash
curl -X POST http://localhost:3000/api/reviews \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "productId": 1,
    "rating": 5,
    "description": "Excellent product, very satisfied!"
  }'
```

### 9. Create Order
```bash
curl -X POST http://localhost:3000/api/orders \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "items": [
      { "productId": 1, "quantity": 2 },
      { "productId": 2, "quantity": 1 }
    ]
  }'
```

### 10. Get My Orders
```bash
curl -X GET http://localhost:3000/api/orders \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### 11. Create Category (Admin Only)
```bash
curl -X POST http://localhost:3000/api/categories \
  -H "Authorization: Bearer ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Electronics",
    "description": "Electronic products"
  }'
```

---

## Key Features

✨ **Authentication**
- Register → Auto store creation
- Login dengan JWT token
- Token valid 24 jam

✨ **Store Management**
- Satu toko per user
- CRUD store info
- Profile picture support

✨ **Products**
- Upload gambar
- Filter by category/store/price
- Search functionality
- Pagination

✨ **Reviews**
- Rating 1-5
- Description required
- Satu review per user per produk

✨ **Orders**
- Multiple items per order
- Auto stock reduction
- Product logging
- Status tracking

✨ **Admin Features**
- Manage categories
- View all orders
- View all users

✨ **Security**
- Password hashing (bcrypt)
- JWT authentication
- Role-based access
- Data privacy enforced

---

## Directory Structure

```
src/
├── app.js                      # Express setup
├── server.js                   # Server entry point
├── config/
│   └── database.js             # Database config
├── controllers/                # Business logic
│   ├── authController.js
│   ├── userController.js
│   ├── storeController.js
│   ├── productController.js
│   ├── categoryController.js
│   ├── reviewController.js
│   └── orderController.js
├── middleware/                 # Middleware
│   ├── auth.js                 # JWT & role checks
│   └── upload.js               # File upload config
├── models/                     # Sequelize models
│   ├── user.js
│   ├── store.js
│   ├── product.js
│   ├── category.js
│   ├── review.js
│   ├── order.js
│   ├── orderItem.js
│   ├── productLog.js
│   └── index.js                # Model associations
├── routes/                     # API routes
│   ├── auth.js
│   ├── users.js
│   ├── stores.js
│   ├── products.js
│   ├── categories.js
│   ├── reviews.js
│   ├── orders.js
│   └── index.js
├── scripts/
│   └── setup-admin.js          # Admin setup
├── uploads/                    # Uploaded files
└── utils/
    └── response.js             # Response utilities
```

---

## Common Issues & Solutions

### Issue: Database connection error
**Solution:**
- Check MySQL is running
- Verify DB credentials in .env
- Ensure database exists

### Issue: Port 3000 already in use
**Solution:**
Change PORT in .env file

### Issue: File upload not working
**Solution:**
- Ensure `uploads/` folder exists
- Check file size (max 5MB)
- Only image files allowed

### Issue: Token expired
**Solution:**
- Login again to get new token
- Token valid 24 hours

### Issue: Admin endpoints not working
**Solution:**
- Run `npm run setup` to create admin
- Login with admin account
- Check isAdmin=true for user

---

## API Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "error": "Error message"
}
```

### Paginated Response
```json
{
  "success": true,
  "data": [ ... ],
  "pagination": {
    "total": 100,
    "page": 1,
    "limit": 10,
    "pages": 10
  }
}
```

---

## Documentation Files

- **API_DOCUMENTATION.md** - Complete API documentation
- **IMPLEMENTATION_CHECKLIST.md** - Feature checklist
- **QUICK_START.md** - This file

---

## Need Help?

1. Check API_DOCUMENTATION.md for detailed endpoints
2. Check IMPLEMENTATION_CHECKLIST.md for all features
3. Verify .env configuration
4. Check MySQL is running
5. Review error messages in console

---

**Happy coding!** 🎉
