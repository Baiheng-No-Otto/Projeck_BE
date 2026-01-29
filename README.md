# E-Commerce API - Complete Implementation

Implementasi lengkap API CRUD E-Commerce dengan Node.js, Express, dan MySQL menggunakan Sequelize ORM. Project ini memenuhi semua requirements yang diminta dengan clean architecture.

## 🎯 Fitur Utama

✅ **Authentication & Authorization**
- Login dan register dengan JWT
- Auto-create store saat user register
- Role-based access control (User vs Admin)
- Secure password hashing dengan bcrypt

✅ **Store Management**
- CRUD operations untuk toko
- Satu toko otomatis dibuat saat register
- Support store profile dengan gambar

✅ **Product Management**
- CRUD produk dengan file upload gambar
- Filtering & search dengan pagination
- Stock management otomatis
- Ownership verification

✅ **Category Management**
- Hanya admin yang bisa manage kategori
- Unique category names
- Filtering & search support

✅ **Review & Rating System**
- User bisa review produk (rating 1-5)
- Description field wajib diisi
- Satu review per user per produk
- Average rating calculation

✅ **Order & Transaction Management**
- Create order dengan multiple items
- Product logging saat transaksi
- Automatic stock reduction
- Order status tracking
- Admin-only status updates

✅ **Data Privacy & Security**
- Email & phone unique constraints
- User data isolation
- Ownership verification di setiap endpoint
- Password hashing
- JWT authentication

✅ **File Upload**
- Multer configuration
- Support image uploads (jpeg, png, gif, webp)
- 5MB file size limit
- Static file serving

✅ **API Features**
- Pagination support (page, limit)
- Filtering capabilities
- Search functionality
- Sorting options
- Consistent response format

## 📊 Project Statistics

- **32 API Endpoints** - Fully implemented
- **8 Database Tables** - With proper relationships
- **7 Controllers** - Clean architecture
- **3 Middleware** - Auth, admin, file upload
- **Complete Documentation** - API, testing, deployment

## 🚀 Quick Start

### Prerequisites
- Node.js v14+
- MySQL v5.7+

### Installation
```bash
# 1. Install dependencies
npm install

# 2. Create .env file
cp .env.example .env
# Edit .env dengan database credentials

# 3. Create database
mysql -u root -p
CREATE DATABASE toko_online;

# 4. Setup admin user (optional)
npm run setup

# 5. Start server
npm run dev
```

Server akan berjalan di: `http://localhost:3000`

## 📚 Documentation

### Getting Started
- **[QUICK_START.md](./QUICK_START.md)** - Panduan setup cepat & contoh requests
- **[API_DOCUMENTATION.md](./API_DOCUMENTATION.md)** - Dokumentasi lengkap semua endpoints

### Advanced
- **[TESTING_GUIDE.md](./TESTING_GUIDE.md)** - Testing dengan Postman & cURL
- **[ADVANCED_CONFIG.md](./ADVANCED_CONFIG.md)** - Konfigurasi advanced & customization
- **[PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)** - Project overview & statistics
- **[IMPLEMENTATION_CHECKLIST.md](./IMPLEMENTATION_CHECKLIST.md)** - Feature checklist

## 🔌 API Endpoints (32 Total)

### Authentication (2)
- `POST /api/auth/login` - Login user
- `POST /api/auth/register` - Register user

### User Management (5)
- `GET /api/users/profile/me` - Get profile
- `PUT /api/users/profile/me` - Update profile
- `DELETE /api/users/profile/me` - Delete account
- `GET /api/users` - List users (admin)
- `GET /api/users/:id` - Get user info

### Store Management (4)
- `GET /api/stores/my-store` - Get my store
- `PUT /api/stores/my-store` - Update my store
- `GET /api/stores` - List stores
- `GET /api/stores/:storeId` - Get store details

### Product Management (5)
- `POST /api/products` - Create product (with image upload)
- `GET /api/products` - List products (filtering, search, pagination)
- `GET /api/products/:id` - Get product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Category Management (5)
- `POST /api/categories` - Create category (admin)
- `GET /api/categories` - List categories
- `GET /api/categories/:id` - Get category
- `PUT /api/categories/:id` - Update category (admin)
- `DELETE /api/categories/:id` - Delete category (admin)

### Review Management (5)
- `POST /api/reviews` - Create review
- `GET /api/reviews/product/:productId` - Get product reviews
- `GET /api/reviews/my-reviews` - Get my reviews
- `PUT /api/reviews/:reviewId` - Update review
- `DELETE /api/reviews/:reviewId` - Delete review

### Order Management (5)
- `POST /api/orders` - Create order
- `GET /api/orders` - List orders
- `GET /api/orders/:id` - Get order
- `PATCH /api/orders/:id/status` - Update status (admin)
- `GET /api/orders/:orderId/logs` - Get product logs

## 💾 Database Schema

### 8 Tables
1. **Users** - User accounts
2. **Stores** - User stores (1:1 with Users)
3. **Categories** - Product categories
4. **Products** - Store products
5. **Reviews** - Product reviews
6. **Orders** - Customer orders
7. **OrderItems** - Items in orders
8. **ProductLogs** - Historical product data

## 🔐 Authentication

### JWT Token
```bash
# In Authorization header
Authorization: Bearer YOUR_JWT_TOKEN
```

### Token Details
- Expires: 24 hours
- Generated on login/register
- Contains: user ID and email

## 📤 File Upload

### Supported
- Image formats: JPEG, PNG, GIF, WebP
- Max size: 5MB
- Location: `src/uploads/`

### Usage
```bash
POST /api/products
Content-Type: multipart/form-data

Form Data:
- name: "Product Name"
- description: "Description"
- price: 100000
- stock: 50
- image: <file>
```

## 🎯 Testing

### Using Postman
1. Import endpoints dari TESTING_GUIDE.md
2. Set environment variables
3. Run requests with auth token

### Using cURL
```bash
# Register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

Lihat [TESTING_GUIDE.md](./TESTING_GUIDE.md) untuk lebih banyak contoh.

## 🛠️ Development

### File Structure
```
src/
├── controllers/       # Business logic
├── middleware/        # Auth, upload
├── models/           # Sequelize models
├── routes/           # API routes
├── config/           # Database config
├── scripts/          # Setup scripts
├── uploads/          # User uploads
└── utils/            # Helper functions
```

### Scripts
```bash
npm run dev          # Start with nodemon
npm start            # Start production
npm run setup        # Create admin user
```

## 🔒 Security Features

- ✅ Password hashing dengan bcrypt
- ✅ JWT token authentication
- ✅ Role-based access control
- ✅ Data ownership verification
- ✅ Unique email/phone constraints
- ✅ SQL injection protection (Sequelize ORM)

## 🚀 Deployment

### Environment Variables
```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_NAME=toko_online
DB_USER=root
DB_PASS=password
JWT_SECRET=your-secret-key
NODE_ENV=production
```

### Production Checklist
- [ ] Change JWT_SECRET
- [ ] Change admin password
- [ ] Configure CORS
- [ ] Enable database indexes
- [ ] Setup logging
- [ ] Enable HTTPS
- [ ] Configure firewall
- [ ] Setup backups

Lihat [ADVANCED_CONFIG.md](./ADVANCED_CONFIG.md) untuk detail.

## 📋 Requirements Completion

Semua 13 requirement telah diimplementasikan:

1. ✅ Service login dan register
2. ✅ Auto-create toko saat register
3. ✅ Service mengelola toko
4. ✅ Service produk dengan upload
5. ✅ Service review produk
6. ✅ Service kategori (admin only)
7. ✅ Service transaksi/order
8. ✅ JWT authentication
9. ✅ File upload support
10. ✅ Pagination (like EchoAPI)
11. ✅ Filtering & search
12. ✅ Email/phone unique
13. ✅ Data privacy

## 🐛 Troubleshooting

### Database Connection Error
```bash
# Check MySQL is running
mysql -u root -p -e "SELECT 1"

# Verify credentials in .env
```

### Port Already in Use
```bash
# Change PORT in .env
PORT=3001
```

### File Upload Error
- Check `src/uploads/` folder exists
- Verify file size < 5MB
- Only image files allowed

## 📖 Learning Resources

- [Express.js Docs](https://expressjs.com/)
- [Sequelize Docs](https://sequelize.org/)
- [JWT.io](https://jwt.io/)
- [RESTful API Best Practices](https://restfulapi.net/)

## 📞 Support

Untuk bantuan lebih lanjut:
1. Baca dokumentasi di folder ini
2. Check TESTING_GUIDE.md untuk contoh
3. Review error messages di server console
4. Check database schema di models/

## 📄 License

MIT

## 👨‍💻 Author

Created with ❤️ for E-Commerce

---

## 🎉 Status

✅ **COMPLETE** - Semua features telah diimplementasikan dan siap untuk deployment.

**Last Updated**: January 2026
**Version**: 1.0.0
