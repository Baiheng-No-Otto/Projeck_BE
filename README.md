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

## � Payment Gateway Integration

### Fitur Pembayaran
- ✅ Multiple gateway support (Demo, Midtrans, Stripe, PayPal)
- ✅ Auto order status update (pending → confirmed)
- ✅ Real-time payment status tracking
- ✅ Webhook handling untuk callback
- ✅ Transaction history & reporting
- ✅ Support 5+ payment methods (credit card, debit card, bank transfer, e-wallet, cash)

### Payment Gateways
| Gateway | Status | Best For | Cost |
|---------|--------|----------|------|
| Demo | ✅ Ready | Development & Testing | Free |
| Midtrans | 🔧 Configurable | Indonesia Production | Per transaction |
| Stripe | 🔧 Configurable | International | Per transaction |
| PayPal | 🔧 Configurable | Global | Per transaction |
| Manual | ✅ Ready | Cash/Bank Manual | Free |

### Quick Payment Flow
```javascript
// 1. Create order
POST /api/orders
{
  "items": [{ "productId": 1, "quantity": 2, "price": 100000 }]
}
// Response: { "orderId": 123, "total": 200000 }

// 2. Create payment
POST /api/payments
{
  "orderId": 123,
  "amount": 200000,
  "gateway": "demo",
  "method": "credit_card"
}
// Response: { "paymentId": "PAY_123", "paymentUrl": "..." }

// 3. Approve payment (demo gateway)
GET /api/payments/PAY_123/approve
// Updates order status to "confirmed" automatically ✓

// 4. Check order status
GET /api/orders/123
// Status is now "confirmed" from "pending"
```

### Payment Methods
- **credit_card** - Visa, Mastercard, American Express
- **debit_card** - Bank debit cards
- **bank_transfer** - Direct bank transfer (ATM, online banking)
- **e_wallet** - GCash, OVO, Dana, Gopay, QRIS
- **cash** - Cash on delivery (COD)

### API Endpoints (9 Payment Methods)

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/api/payments` | Create new payment |
| GET | `/api/payments` | Get all payments (paginated) |
| GET | `/api/payments/:id` | Get payment details |
| GET | `/api/payments/:id/status` | Check real-time payment status |
| GET | `/api/payments/:id/approve` | Approve payment (demo gateway) |
| GET | `/api/payments/order/:orderId` | Get all payments for order |
| POST | `/api/payments/:id/cancel` | Cancel pending payment |
| POST | `/api/payments/webhook` | Handle gateway callbacks |
| GET | `/api/payments/user/history` | Get user's payment history |

### Payment Status Flow
```
pending → processing → succeeded → completed
         → failed (automatic retry possible)
         → cancelled
```

### Implementation Examples

#### Create Payment (cURL)
```bash
curl -X POST http://localhost:3000/api/payments \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "orderId": 123,
    "amount": 200000,
    "gateway": "demo",
    "method": "credit_card",
    "metadata": { "notes": "Pesanan khusus" }
  }'
```

#### Approve Payment Demo (cURL)
```bash
curl -X GET http://localhost:3000/api/payments/PAY_ABC123/approve \
  -H "Authorization: Bearer YOUR_TOKEN"
```

#### Check Payment Status
```bash
curl -X GET http://localhost:3000/api/payments/PAY_ABC123/status \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Response Format

#### Create Payment Response
```json
{
  "success": true,
  "data": {
    "id": "PAY_ABC123",
    "orderId": 123,
    "amount": 200000,
    "gateway": "demo",
    "method": "credit_card",
    "status": "pending",
    "paymentUrl": "http://demo-gateway.local/pay/PAY_ABC123",
    "transactionId": null,
    "paidAt": null,
    "metadata": { "notes": "..." },
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

#### Payment Details Response
```json
{
  "success": true,
  "data": {
    "id": "PAY_ABC123",
    "orderId": 123,
    "userId": 5,
    "amount": 200000,
    "gateway": "demo",
    "method": "credit_card",
    "status": "succeeded",
    "transactionId": "TXN_DEMO_2024001",
    "paidAt": "2024-01-15T10:35:00Z",
    "metadata": { "notes": "..." },
    "order": {
      "id": 123,
      "status": "confirmed",
      "total": 200000
    },
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:35:00Z"
  }
}
```

### Order Auto-Update
When payment status changes to **"succeeded"**, the order status is automatically updated:
```javascript
Order Status Update:
pending → confirmed (automatic when payment succeeds)
confirmed → processing (admin manual action)
processing → shipped (admin manual action)
shipped → delivered (admin manual action)
delivered → completed (admin manual action)
```

### Testing Payment Flow

#### Test Script
```bash
#!/bin/bash

# 1. Create order
ORDER=$(curl -s -X POST http://localhost:3000/api/orders \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"items":[{"productId":1,"quantity":2,"price":50000}]}' | jq '.data.id')

echo "Order created: $ORDER"

# 2. Create payment
PAYMENT=$(curl -s -X POST http://localhost:3000/api/payments \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d "{\"orderId\":$ORDER,\"amount\":100000,\"gateway\":\"demo\",\"method\":\"credit_card\"}" | jq -r '.data.id')

echo "Payment created: $PAYMENT"

# 3. Approve payment
curl -s -X GET "http://localhost:3000/api/payments/$PAYMENT/approve" \
  -H "Authorization: Bearer $TOKEN" | jq '.data.status'

# 4. Check order status (should be "confirmed")
curl -s -X GET "http://localhost:3000/api/orders/$ORDER" \
  -H "Authorization: Bearer $TOKEN" | jq '.data.status'
```

### Webhook Configuration

For production gateways (Midtrans, Stripe, PayPal), configure webhook URLs:

**Midtrans**: `https://yourdomain.com/api/payments/webhook?gateway=midtrans`
**Stripe**: `https://yourdomain.com/api/payments/webhook?gateway=stripe`
**PayPal**: `https://yourdomain.com/api/payments/webhook?gateway=paypal`

The webhook handler will verify signatures and update payment status automatically.

### Documentation Files
- **[PAYMENT_GATEWAY.md](./PAYMENT_GATEWAY.md)** - Complete payment API reference with examples
- **[PAYMENT_EXAMPLES.http](./PAYMENT_EXAMPLES.http)** - REST client test scenarios
- **[PAYMENT_QUICKREF.md](./PAYMENT_QUICKREF.md)** - Quick reference guide

---
## 📦 Transaction API

### Transaction Management Features
- ✅ Auto-generated transaction numbers (TRX_YYYYMMDD_XXXXX)
- ✅ Full transaction history with pagination
- ✅ Real-time status tracking
- ✅ Auto-update order status on success
- ✅ Complete audit trail (IP, user agent, timestamps)
- ✅ Admin dashboard for system-wide monitoring
- ✅ Statistics and analytics

### Transaction Status Lifecycle
```
pending → processing → succeeded (Order auto-confirms) ✓
                    → failed (Order auto-cancels)
                    → cancelled (Order auto-cancels)
```

### Transaction Types
- **payment** - Regular payment transactions
- **refund** - Refund transactions
- **adjustment** - Manual adjustments
- **chargeback** - Chargeback disputes

### Quick Transaction Flow
```javascript
// 1. Create order
POST /api/orders
→ { orderId: 123, total: 200000 }

// 2. Create transaction
POST /api/transactions
{
  "orderId": 123,
  "gateway": "demo",
  "method": "credit_card"
}
→ { id: 1, transactionNumber: "TRX_20260205_00001", status: "pending" }

// 3. Update status to succeeded
PATCH /api/transactions/1/status
{ status: "succeeded", transactionId: "TXN_001" }
→ Order.status automatically updates to "confirmed" ✓

// 4. View transaction history
GET /api/transactions/user/history
→ Paginated list of all user transactions
```

### Transaction API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| `POST` | `/api/transactions` | Create transaction |
| `GET` | `/api/transactions/user/history` | Get user transactions |
| `GET` | `/api/transactions/admin/all` | Get all transactions (admin) |
| `GET` | `/api/transactions/:id` | Get transaction details |
| `GET` | `/api/transactions/order/:orderId` | Get order's transactions |
| `GET` | `/api/transactions/user/statistics` | Get stats & metrics |
| `PATCH` | `/api/transactions/:id/status` | Update status (admin) |
| `DELETE` | `/api/transactions/:id` | Delete pending (admin) |

### Create Transaction (cURL)
```bash
curl -X POST http://localhost:3000/api/transactions \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "orderId": 123,
    "gateway": "demo",
    "method": "credit_card",
    "notes": "Payment initiated"
  }'
```

### Get Transaction History
```bash
curl -X GET "http://localhost:3000/api/transactions/user/history?page=1&limit=10" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Approve Transaction (Admin)
```bash
curl -X PATCH http://localhost:3000/api/transactions/1/status \
  -H "Authorization: Bearer ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "succeeded",
    "transactionId": "TXN_DEMO_001"
  }'
```

### Get Statistics
```bash
curl -X GET "http://localhost:3000/api/transactions/user/statistics?startDate=2024-01-01&endDate=2024-01-31" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Response Format

#### Create Transaction Response
```json
{
  "success": true,
  "data": {
    "id": 1,
    "transactionNumber": "TRX_20260205_00001",
    "orderId": 123,
    "userId": 5,
    "storeId": 2,
    "amount": "200000.00",
    "gateway": "demo",
    "method": "credit_card",
    "status": "pending",
    "type": "payment",
    "transactionId": null,
    "ipAddress": "127.0.0.1",
    "createdAt": "2024-01-15T10:30:00Z"
  },
  "message": "Transaction created successfully"
}
```

#### Transaction Statistics Response
```json
{
  "success": true,
  "data": {
    "totalTransactions": 45,
    "totalAmount": 9500000,
    "succeededAmount": 9200000,
    "failedAmount": 300000,
    "successRate": "91.11%",
    "byStatus": {
      "pending": 2,
      "processing": 1,
      "succeeded": 41,
      "failed": 1,
      "cancelled": 0
    },
    "byGateway": {
      "demo": 20,
      "midtrans": 15,
      "stripe": 8,
      "paypal": 2,
      "manual": 0
    }
  },
  "message": "Transaction statistics retrieved"
}
```

### Key Features

**Auto-Generated Numbers:**
- Format: `TRX_YYYYMMDD_XXXXX`
- Example: `TRX_20260205_00001`
- Daily sequence counter

**Order Status Auto-Update:**
- Transaction succeeded → Order status = "confirmed"
- Transaction failed → Order status = "cancelled"
- Transaction cancelled → Order status = "cancelled"

**Filtering & Pagination:**
- Filter by status, gateway, date range
- Pagination support (page, limit)
- Search by transaction number or order ID

**Admin Features:**
- View all system transactions
- Update transaction status
- Access complete audit trail
- Export transaction reports
- Monitor success rates

### Documentation Files
- **[TRANSACTION_API.md](./TRANSACTION_API.md)** - Complete API reference with all endpoints
- **[TRANSACTION_EXAMPLES.http](./TRANSACTION_EXAMPLES.http)** - REST client test examples
- **[TRANSACTION_QUICKREF.md](./TRANSACTION_QUICKREF.md)** - Quick reference guide

---
## �🔌 API Endpoints (32 Total)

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
