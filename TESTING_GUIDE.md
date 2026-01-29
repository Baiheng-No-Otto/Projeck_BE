# API Testing Guide

## Postman Collection Setup

### Import Collection
1. Open Postman
2. Click "Import" in top left
3. Import this guide's example requests

### Environment Variables (in Postman)
Set these variables for easy testing:
```
{{baseUrl}} = http://localhost:3000/api
{{token}} = your_jwt_token_here
{{adminToken}} = admin_jwt_token_here
{{userId}} = 1
{{productId}} = 1
{{storeId}} = 1
{{categoryId}} = 1
{{orderId}} = 1
{{reviewId}} = 1
```

---

## Testing Workflow

### 1. User Registration & Login

**Register New User**
```bash
POST {{baseUrl}}/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "081234567890"
}
```

Expected Response: 201 Created
```json
{
  "success": true,
  "message": "User registered successfully and store created",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "081234567890",
    "isAdmin": false,
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

**Login User**
```bash
POST {{baseUrl}}/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

Expected Response: 200 OK
```json
{
  "success": true,
  "message": "Login successful",
  "user": { ... },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

Save the token in Postman environment variable `{{token}}`

### 2. Store Management

**Get My Store**
```bash
GET {{baseUrl}}/stores/my-store
Authorization: Bearer {{token}}
```

Expected Response: 200 OK
```json
{
  "success": true,
  "data": {
    "id": 1,
    "userId": 1,
    "name": "John Doe's Store",
    "description": "Welcome to my store!",
    "address": null,
    "phone": null,
    "image": null,
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

**Update Store**
```bash
PUT {{baseUrl}}/stores/my-store
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "name": "John's Amazing Shop",
  "description": "Premium products",
  "address": "123 Main St",
  "phone": "081234567890"
}
```

**List All Stores**
```bash
GET {{baseUrl}}/stores?page=1&limit=10
```

### 3. Product Management

**Create Product**
```bash
POST {{baseUrl}}/products
Authorization: Bearer {{token}}
Content-Type: multipart/form-data

Form Fields:
- name: "Laptop Gaming"
- description: "High performance"
- price: 15000000
- stock: 10
- categoryId: 1
- image: <select image file>
```

Expected Response: 201 Created

**List Products (with filters)**
```bash
# Get all products
GET {{baseUrl}}/products

# With pagination
GET {{baseUrl}}/products?page=1&limit=10

# Filter by category
GET {{baseUrl}}/products?categoryId=1

# Search
GET {{baseUrl}}/products?search=laptop

# Price range
GET {{baseUrl}}/products?minPrice=100000&maxPrice=20000000

# Sorting
GET {{baseUrl}}/products?sortBy=price&order=DESC

# Combined
GET {{baseUrl}}/products?page=1&limit=10&categoryId=1&search=gaming&minPrice=1000000
```

**Get Product Details**
```bash
GET {{baseUrl}}/products/{{productId}}
```

**Update Product**
```bash
PUT {{baseUrl}}/products/{{productId}}
Authorization: Bearer {{token}}
Content-Type: multipart/form-data

Form Fields:
- name: "Updated Name"
- description: "Updated desc"
- price: 16000000
- stock: 20
- image: <optional new image>
```

**Delete Product**
```bash
DELETE {{baseUrl}}/products/{{productId}}
Authorization: Bearer {{token}}
```

### 4. Category Management

**Register as Admin First**
```bash
# Create admin user
npm run setup

# Login with admin
POST {{baseUrl}}/auth/login
{
  "email": "admin@ecommerce.com",
  "password": "admin123456"
}
```

Save admin token as `{{adminToken}}`

**Create Category**
```bash
POST {{baseUrl}}/categories
Authorization: Bearer {{adminToken}}
Content-Type: application/json

{
  "name": "Electronics",
  "description": "Electronic devices"
}
```

**List Categories**
```bash
GET {{baseUrl}}/categories?page=1&limit=10&search=electronics
```

**Update Category**
```bash
PUT {{baseUrl}}/categories/{{categoryId}}
Authorization: Bearer {{adminToken}}
Content-Type: application/json

{
  "name": "Updated Category",
  "description": "Updated description"
}
```

**Delete Category**
```bash
DELETE {{baseUrl}}/categories/{{categoryId}}
Authorization: Bearer {{adminToken}}
```

### 5. Review & Rating

**Create Review**
```bash
POST {{baseUrl}}/reviews
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "productId": 1,
  "rating": 5,
  "description": "Excellent product! Very satisfied."
}
```

Expected Response: 201 Created

**Get Product Reviews**
```bash
GET {{baseUrl}}/reviews/product/{{productId}}?page=1&limit=10
```

Response includes average rating.

**Get My Reviews**
```bash
GET {{baseUrl}}/reviews/my-reviews
Authorization: Bearer {{token}}
```

**Update Review**
```bash
PUT {{baseUrl}}/reviews/{{reviewId}}
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "rating": 4,
  "description": "Good product, minor issues"
}
```

**Delete Review**
```bash
DELETE {{baseUrl}}/reviews/{{reviewId}}
Authorization: Bearer {{token}}
```

### 6. Order Management

**Create Order**
```bash
POST {{baseUrl}}/orders
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "items": [
    {
      "productId": 1,
      "quantity": 2
    },
    {
      "productId": 2,
      "quantity": 1
    }
  ]
}
```

Expected Response: 201 Created
- OrderItems created automatically
- ProductLogs created for each item
- Product stock reduced automatically

**Get My Orders**
```bash
GET {{baseUrl}}/orders?page=1&limit=10
Authorization: Bearer {{token}}
```

Non-admin users only see their own orders.

**Get Order Details**
```bash
GET {{baseUrl}}/orders/{{orderId}}
Authorization: Bearer {{token}}
```

Returns order with items and logs.

**Update Order Status (Admin)**
```bash
PATCH {{baseUrl}}/orders/{{orderId}}/status
Authorization: Bearer {{adminToken}}
Content-Type: application/json

{
  "status": "shipped"
}
```

Valid statuses:
- pending
- processing
- shipped
- delivered
- cancelled

**Get Order Product Logs**
```bash
GET {{baseUrl}}/orders/{{orderId}}/logs
Authorization: Bearer {{token}}
```

Returns product data captured at transaction time.

### 7. User Management

**Get Current Profile**
```bash
GET {{baseUrl}}/users/profile/me
Authorization: Bearer {{token}}
```

**Update Profile**
```bash
PUT {{baseUrl}}/users/profile/me
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "name": "John Updated",
  "phone": "089876543210"
}
```

**List All Users (Admin)**
```bash
GET {{baseUrl}}/users?page=1&limit=10&search=john
Authorization: Bearer {{adminToken}}
```

**Get Public User Info**
```bash
GET {{baseUrl}}/users/{{userId}}
```

Returns minimal info (id, name, createdAt, store).

**Delete Account**
```bash
DELETE {{baseUrl}}/users/profile/me
Authorization: Bearer {{token}}
```

---

## Error Testing

### Test Missing Required Fields
```bash
POST {{baseUrl}}/auth/register
Content-Type: application/json

{
  "name": "John Doe"
  // Missing email and password
}
```

Expected Response: 400 Bad Request

### Test Duplicate Email
```bash
POST {{baseUrl}}/auth/register
Content-Type: application/json

{
  "name": "Another John",
  "email": "john@example.com", // Already registered
  "password": "pass123"
}
```

Expected Response: 400 Bad Request

### Test Unauthorized Access
```bash
GET {{baseUrl}}/orders/{{orderId}}
// Missing Authorization header
```

Expected Response: 401 Unauthorized

### Test Admin-Only Endpoint
```bash
POST {{baseUrl}}/categories
Authorization: Bearer {{token}} // Non-admin token
Content-Type: application/json

{
  "name": "Category"
}
```

Expected Response: 403 Forbidden

### Test Non-Existent Resource
```bash
GET {{baseUrl}}/products/99999
```

Expected Response: 404 Not Found

### Test Invalid Token
```bash
GET {{baseUrl}}/users/profile/me
Authorization: Bearer invalid-token-here
```

Expected Response: 401 Unauthorized

---

## Performance Testing

### Load Test with ApacheBench
```bash
# Test GET /products
ab -n 1000 -c 10 http://localhost:3000/api/products

# Test with Authorization header
ab -n 1000 -c 10 -H "Authorization: Bearer {{token}}" http://localhost:3000/api/orders
```

### Response Time Check
```bash
# Using curl with timing
curl -w "Time: %{time_total}s\n" -o /dev/null -s http://localhost:3000/api/products
```

---

## Integration Testing Script

### Node.js Test Script
```javascript
// test-api.js
const axios = require('axios');

const api = axios.create({
  baseURL: 'http://localhost:3000/api',
  headers: { 'Content-Type': 'application/json' }
});

async function runTests() {
  try {
    // 1. Register
    const registerRes = await api.post('/auth/register', {
      name: 'Test User',
      email: `test${Date.now()}@test.com`,
      password: 'test123'
    });
    console.log('✓ Register:', registerRes.status);

    // 2. Login
    const loginRes = await api.post('/auth/login', {
      email: registerRes.data.user.email,
      password: 'test123'
    });
    const token = loginRes.data.token;
    api.defaults.headers['Authorization'] = `Bearer ${token}`;
    console.log('✓ Login:', loginRes.status);

    // 3. Get Store
    const storeRes = await api.get('/stores/my-store');
    console.log('✓ Get Store:', storeRes.status);

    // 4. Get Products
    const productsRes = await api.get('/products');
    console.log('✓ Get Products:', productsRes.status);

    console.log('\n✓ All tests passed!');
  } catch (err) {
    console.error('✗ Test failed:', err.message);
  }
}

runTests();
```

Run:
```bash
node test-api.js
```

---

## Debugging Tips

### 1. Check Request Headers
In Postman, go to "Headers" tab to verify:
```
Content-Type: application/json
Authorization: Bearer your_token
```

### 2. Check Response Status
- 200: OK
- 201: Created
- 400: Bad Request (validation error)
- 401: Unauthorized (missing/invalid token)
- 403: Forbidden (no permission)
- 404: Not Found
- 500: Server Error

### 3. Enable Server Logging
In terminal where server is running, watch logs for errors.

### 4. Check Database
```sql
-- MySQL
mysql -u root -p toko_online
SELECT * FROM Users;
SELECT * FROM Products;
SELECT * FROM Orders;
```

### 5. Postman Console
Open DevTools Console in Postman to see network details.

---

## Complete Test Scenario

1. Register user ✓
2. Login and get token ✓
3. Check auto-created store ✓
4. Update store info ✓
5. Create product with image ✓
6. List products with filters ✓
7. Create review for product ✓
8. Get product reviews ✓
9. Create order ✓
10. Check order status ✓
11. Get order logs ✓
12. (Admin) Create category ✓
13. (Admin) Update order status ✓

All endpoints tested and working! ✓

---

## CI/CD Pipeline Testing

### GitHub Actions Example
```yaml
name: API Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    services:
      mysql:
        image: mysql:5.7
        env:
          MYSQL_ROOT_PASSWORD: root
          MYSQL_DATABASE: toko_online
        options: >-
          --health-cmd="mysqladmin ping"
          --health-interval=10s
          --health-timeout=5s
          --health-retries=3

    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '16'
      
      - run: npm install
      - run: npm test
```

---

For more details, see API_DOCUMENTATION.md
