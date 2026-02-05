# E-commerce CRUD API (Node.js + MySQL)

Project sederhana: API CRUD untuk entitas utama e-commerce (products, categories, users, orders) menggunakan Express + Sequelize + MySQL.

Quick start

1. Salin file `.env.example` menjadi `.env` dan isi variabel untuk koneksi MySQL.

2. Install dependencies:

```bash
npm install
```

3. Buat database MySQL (sesuaikan `DB_NAME` di `.env`):

```sql
CREATE DATABASE ecommerce_db CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
```

4. Jalankan server (development):

```bash
npm run dev
```

Server akan melakukan `sequelize.sync()` otomatis dan membuat tabel sesuai model.

API endpoints (prefiks `/api`):

- `GET /api/products` - daftar produk
- `POST /api/products` - buat produk
- `GET /api/products/:id` - detail produk
- `PUT /api/products/:id` - update
- `DELETE /api/products/:id` - hapus

- `GET /api/product-variants/product/:productId` - daftar variants untuk produk (dengan pagination)
- `GET /api/product-variants/:variantId` - detail variant
- `POST /api/product-variants/product/:productId` - buat variant (authenticated, only owner)
- `PUT /api/product-variants/:variantId` - update variant (authenticated, only owner)
- `DELETE /api/product-variants/:variantId` - delete variant (authenticated, only owner)

- `GET /api/categories` - daftar kategori (dengan pagination dan search)
- `POST /api/categories` - buat kategori (admin only)
- `GET /api/categories/:id` - detail kategori
- `PUT /api/categories/:id` - update kategori (admin only)
- `DELETE /api/categories/:id` - delete kategori (admin only)

- `GET /api/stores` - daftar stores
- `POST /api/stores` - buat store (authenticated, satu store per user)
- `GET /api/stores/:storeId` - detail store
- `GET /api/stores/my-store` - store user sendiri
- `PUT /api/stores/my-store` - update store user sendiri
- `PUT /api/stores/:storeId` - update store by ID (authenticated, only owner)
- `DELETE /api/stores/:storeId` - delete store by ID (authenticated, only owner)

- `GET /api/reviews/product/:productId` - daftar reviews untuk produk
- `GET /api/reviews` - daftar semua reviews (dengan pagination dan filters: userId, productId, rating)
- `GET /api/reviews/user/:userId` - daftar reviews by user ID (dengan pagination)
- `GET /api/reviews/rating/:rating` - daftar reviews by rating (1-5, dengan pagination)
- `GET /api/reviews/:reviewId` - detail review
- `POST /api/reviews` - buat review (authenticated)
- `GET /api/reviews/my-reviews` - reviews user sendiri (authenticated)
- `PUT /api/reviews/:reviewId` - update review (authenticated, only owner)
- `DELETE /api/reviews/:reviewId` - delete review (authenticated, only owner)

- `GET /api/users` - daftar user
- `POST /api/users` - buat user

- `POST /api/orders` - buat order (payload: `{ userId, items: [{productId, quantity}] }`)
- `GET /api/orders` - daftar order

Contoh `curl` membuat produk:

```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Produk A","description":"Desc","price":10000,"stock":10}'
```

Create Product - Response format
-------------------------------

Success (201 Created)

```json
{
  "success": true,
  "message": "Product created successfully",
  "data": {
    "id": 123,
    "name": "Awesome T-Shirt",
    "description": "100% cotton, comfortable fit",
    "price": "199000.00",
    "stock": 50,
    "categoryId": 7,
    "storeId": 3,
    "image": "/uploads/product-161234567890.jpg",
    "createdAt": "2026-02-02T08:12:34.000Z",
    "updatedAt": "2026-02-02T08:12:34.000Z",
    "category": { "id": 7, "name": "Clothing" },
    "store": { "id": 3, "name": "Budi's Store", "userId": 12 }
  }
}
```

Validation error (400 Bad Request)

```json
{
  "success": false,
  "error": "Name and price are required",
  "fields": { "name": "required", "price": "required" }
}
```

Unauthorized (401)

```json
{ "success": false, "error": "Token is required" }
```

Forbidden (403) - not owner

```json
{ "success": false, "error": "You can only create products for your own store" }
```

Server error (500)

```json
{ "success": false, "error": "Detailed error message" }
```

Notes:
- Use HTTP status codes: `201` for success, `400`/`401`/`403`/`500` as appropriate.
- `price` is returned as string to preserve decimal precision; clients may parse as needed.
- `image` is the public path under `/uploads/` when using the included upload middleware.
- The controller includes related `category` and `store` objects to simplify client usage.

## Stores

API endpoints untuk stores:

- `GET /api/stores` - daftar stores (dengan pagination)
- `POST /api/stores` - buat store (authenticated, satu store per user)
- `GET /api/stores/:storeId` - detail store
- `GET /api/stores/my-store` - store user sendiri (authenticated)
- `PUT /api/stores/my-store` - update store user sendiri (authenticated)
- `PUT /api/stores/:storeId` - update store by ID (authenticated, only owner)
- `DELETE /api/stores/:storeId` - delete store by ID (authenticated, only owner)

Contoh `curl` buat store:

```bash
curl -X POST http://localhost:3000/api/stores \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"name":"My New Store","description":"Store description","address":"Store address"}'
```

Contoh `curl` update store:

```bash
curl -X PUT http://localhost:3000/api/stores/my-store \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"name":"My Store","description":"Updated desc","address":"New Address"}'
```

Contoh `curl` update store by ID:

```bash
curl -X PUT http://localhost:3000/api/stores/2 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"name":"Updated Store Name","description":"New description"}'
```

Contoh `curl` delete store by ID:

```bash
curl -X DELETE http://localhost:3000/api/stores/6 \
  -H "Authorization: Bearer YOUR_TOKEN"
```

Update Store - Response format
------------------------------

Success (200 OK)

```json
{
  "success": true,
  "message": "Store updated successfully",
  "data": {
    "id": 3,
    "userId": 12,
    "name": "My Store",
    "description": "Updated desc",
    "address": "New Address",
    "phone": "123456789",
    "image": "/uploads/store-161234567890.jpg",
    "createdAt": "2026-02-02T08:12:34.000Z",
    "updatedAt": "2026-02-02T08:12:34.000Z",
    "user": { "id": 12, "name": "Budi", "email": "budi@example.com" }
  }
}
```

Validation error (400 Bad Request)

```json
{
  "success": false,
  "error": "Name is required",
  "fields": { "name": "required" }
}
```

Unauthorized (401)

```json
{ "success": false, "error": "Token is required" }
```

Forbidden (403) - not owner

```json
{ "success": false, "error": "You can only update your own store" }
```

Not Found (404)

```json
{ "success": false, "error": "Store not found" }
```

Create Success (201 Created)

```json
{
  "success": true,
  "message": "Store created successfully",
  "data": {
    "id": 3,
    "userId": 12,
    "name": "My New Store",
    "description": "Store description",
    "address": "Store address",
    "phone": null,
    "image": null,
    "createdAt": "2026-02-02T08:12:34.000Z",
    "updatedAt": "2026-02-02T08:12:34.000Z"
  }
}
```

Duplicate Store error (400 Bad Request)

```json
{
  "success": false,
  "error": "You already have a store"
}
```

Delete Success (200 OK)

```json
{
  "success": true,
  "message": "Store deleted successfully"
}
```

Server error (500)

```json
{ "success": false, "error": "Detailed error message" }
```

Notes:
- Stores are typically created automatically when a user registers or through a separate endpoint.
- Use HTTP status codes: `200` for success, `400`/`401`/`404`/`500` as appropriate.
- `image` is the public path under `/uploads/` when using the included upload middleware.
- The controller includes related `user` object to simplify client usage.

## Product Variants

API endpoints untuk product variants:

- `GET /api/product-variants/product/:productId` - daftar variants untuk produk (dengan pagination)
- `GET /api/product-variants/:variantId` - detail variant
- `POST /api/product-variants/product/:productId` - buat variant (authenticated, only owner)
- `PUT /api/product-variants/:variantId` - update variant (authenticated, only owner)
- `DELETE /api/product-variants/:variantId` - delete variant (authenticated, only owner)

Contoh `curl` buat variant:

```bash
curl -X POST http://localhost:3000/api/product-variants/product/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "name": "Size: M, Color: Red",
    "sku": "TSHIRT-M-RED",
    "price": 150000,
    "stock": 25,
    "attributes": {"size": "M", "color": "Red"},
    "image": "/uploads/variant-1.jpg"
  }'
```

Contoh `curl` update variant:

```bash
curl -X PUT http://localhost:3000/api/product-variants/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"stock": 20, "price": 160000}'
```

Contoh `curl` delete variant:

```bash
curl -X DELETE http://localhost:3000/api/product-variants/1 \
  -H "Authorization: Bearer YOUR_TOKEN"
```

Create/Update Variant - Response format
---------------------------------------

Success (201 Created for POST, 200 OK for PUT)

```json
{
  "success": true,
  "message": "Variant created/updated successfully",
  "data": {
    "id": 1,
    "productId": 1,
    "name": "Size: M, Color: Red",
    "sku": "TSHIRT-M-RED",
    "price": "160000.00",
    "stock": 20,
    "attributes": {
      "size": "M",
      "color": "Red"
    },
    "image": "/uploads/variant-1.jpg",
    "isActive": true,
    "createdAt": "2026-02-02T08:12:34.000Z",
    "updatedAt": "2026-02-02T08:12:34.000Z"
  }
}
```

Get Product Variants - Response format
--------------------------------------

Success (200 OK)

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "productId": 1,
      "name": "Size: M, Color: Red",
      "sku": "TSHIRT-M-RED",
      "price": "160000.00",
      "stock": 20,
      "attributes": {
        "size": "M",
        "color": "Red"
      },
      "image": "/uploads/variant-1.jpg",
      "isActive": true,
      "createdAt": "2026-02-02T08:12:34.000Z",
      "updatedAt": "2026-02-02T08:12:34.000Z"
    }
  ],
  "pagination": {
    "total": 5,
    "page": 1,
    "limit": 10,
    "pages": 1
  }
}
```

Validation error (400 Bad Request)

```json
{
  "success": false,
  "error": "Variant name is required",
  "fields": { "name": "required" }
}
```

Duplicate SKU error (400 Bad Request)

```json
{
  "success": false,
  "error": "SKU already exists"
}
```

Unauthorized (401)

```json
{ "success": false, "error": "Token is required" }
```

Forbidden (403) - not owner

```json
{ "success": false, "error": "You can only manage variants of your own products" }
```

Not Found (404)

```json
{ "success": false, "error": "Variant not found" }
```

Delete Success (200 OK)

```json
{
  "success": true,
  "message": "Variant deleted successfully"
}
```

Server error (500)

```json
{ "success": false, "error": "Detailed error message" }
```

Notes:
- Variants memungkinkan produk memiliki variasi seperti ukuran, warna, dll
- `price` dan `stock` pada variant akan override harga dan stock produk utama jika diisi
- `attributes` adalah JSON object untuk menyimpan kombinasi atribut (size, color, dll)
- `sku` harus unik di seluruh sistem
- Hanya owner produk yang bisa mengelola variants
- Use HTTP status codes: `200`/`201` for success, `400`/`401`/`403`/`404`/`500` as appropriate

## Categories

API endpoints untuk categories:

- `GET /api/categories` - daftar categories (dengan pagination dan search)
- `POST /api/categories` - buat category (admin only)
- `GET /api/categories/:id` - detail category
- `PUT /api/categories/:id` - update category (admin only)
- `DELETE /api/categories/:id` - delete category (admin only)

Contoh `curl` buat category:

```bash
curl -X POST http://localhost:3000/api/categories \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -d '{"name":"Electronics","description":"Electronic devices and gadgets"}'
```

Contoh `curl` update category:

```bash
curl -X PUT http://localhost:3000/api/categories/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -d '{"name":"Updated Electronics","description":"Updated description"}'
```

Contoh `curl` delete category:

```bash
curl -X DELETE http://localhost:3000/api/categories/1 \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN"
```

Create/Update Category - Response format
----------------------------------------

Success (201 Created for POST, 200 OK for PUT)

```json
{
  "success": true,
  "message": "Category created/updated successfully",
  "data": {
    "id": 1,
    "name": "Electronics",
    "description": "Electronic devices and gadgets",
    "createdByAdmin": 1,
    "createdAt": "2026-02-02T08:12:34.000Z",
    "updatedAt": "2026-02-02T08:12:34.000Z"
  }
}
```

Validation error (400 Bad Request)

```json
{
  "success": false,
  "error": "Category name is required",
  "fields": { "name": "required" }
}
```

Duplicate error (400 Bad Request)

```json
{
  "success": false,
  "error": "Category with this name already exists"
}
```

Unauthorized (401)

```json
{ "success": false, "error": "Token is required" }
```

Forbidden (403) - not admin

```json
{ "success": false, "error": "Admin access required" }
```

Not Found (404)

```json
{ "success": false, "error": "Category not found" }
```

Delete Success (200 OK)

```json
{
  "success": true,
  "message": "Category deleted successfully"
}
```

Server error (500)

```json
{ "success": false, "error": "Detailed error message" }
```

Notes:
- Categories can only be created, updated, or deleted by admin users.
- Use HTTP status codes: `200`/`201` for success, `400`/`401`/`403`/`404`/`500` as appropriate.
- GET endpoints are public, while POST/PUT/DELETE require admin authentication.
- The controller includes related `products` object for GET single category.

## Reviews

API endpoints untuk reviews:

- `GET /api/reviews/product/:productId` - daftar reviews untuk produk (dengan pagination)
- `GET /api/reviews` - daftar semua reviews (dengan pagination dan filters: userId, productId, rating)
- `GET /api/reviews/user/:userId` - daftar reviews by user ID (dengan pagination)
- `GET /api/reviews/rating/:rating` - daftar reviews by rating (1-5, dengan pagination)
- `GET /api/reviews/:reviewId` - detail review
- `POST /api/reviews` - buat review (authenticated)
- `GET /api/reviews/my-reviews` - reviews user sendiri (authenticated, dengan pagination)
- `PUT /api/reviews/:reviewId` - update review (authenticated, only owner)
- `DELETE /api/reviews/:reviewId` - delete review (authenticated, only owner)

Contoh `curl` buat review:

```bash
curl -X POST http://localhost:3000/api/reviews \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"productId":1,"rating":5,"description":"Great product!"}'
```

Contoh `curl` update review:

```bash
curl -X PUT http://localhost:3000/api/reviews/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"rating":4,"description":"Updated review"}'
```

Contoh `curl` delete review:

```bash
curl -X DELETE http://localhost:3000/api/reviews/1 \
  -H "Authorization: Bearer YOUR_TOKEN"
```

Contoh `curl` get reviews dengan filters:

```bash
# Filter by userId
curl -X GET "http://localhost:3000/api/reviews?userId=2"

# Filter by productId
curl -X GET "http://localhost:3000/api/reviews?productId=1"

# Filter by rating
curl -X GET "http://localhost:3000/api/reviews?rating=5"

# Kombinasi filters
curl -X GET "http://localhost:3000/api/reviews?userId=2&rating=4&page=1&limit=10"
```

Contoh `curl` get reviews by user ID:

```bash
curl -X GET "http://localhost:3000/api/reviews/user/2?page=1&limit=10"
```

Contoh `curl` get reviews by rating:

```bash
curl -X GET "http://localhost:3000/api/reviews/rating/5?page=1&limit=10"
```

Create/Update Review - Response format
--------------------------------------

Success (201 Created for POST, 200 OK for PUT)

```json
{
  "success": true,
  "message": "Review created/updated successfully",
  "data": {
    "id": 1,
    "productId": 1,
    "userId": 2,
    "rating": 5,
    "description": "Great product!",
    "createdAt": "2026-02-02T08:12:34.000Z",
    "updatedAt": "2026-02-02T08:12:34.000Z"
  }
}
```

Get Product Reviews - Response format
-------------------------------------

Success (200 OK)

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "productId": 1,
      "userId": 2,
      "rating": 5,
      "description": "Great product!",
      "createdAt": "2026-02-02T08:12:34.000Z",
      "updatedAt": "2026-02-02T08:12:34.000Z",
      "user": {
        "id": 2,
        "name": "John Doe",
        "email": "john@example.com"
      }
    }
  ],
  "averageRating": 4.5,
  "pagination": {
    "total": 10,
    "page": 1,
    "limit": 10,
    "pages": 1
  }
}
```

Get All Reviews - Response format
---------------------------------

Success (200 OK)

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "productId": 1,
      "userId": 2,
      "rating": 5,
      "description": "Great product!",
      "createdAt": "2026-02-02T08:12:34.000Z",
      "updatedAt": "2026-02-02T08:12:34.000Z",
      "user": {
        "id": 2,
        "name": "John Doe",
        "email": "john@example.com"
      },
      "product": {
        "id": 1,
        "name": "Awesome Product"
      }
    }
  ],
  "pagination": {
    "total": 10,
    "page": 1,
    "limit": 10,
    "pages": 1
  }
}
```

Get Single Review - Response format
-----------------------------------

Success (200 OK)

```json
{
  "success": true,
  "data": {
    "id": 1,
    "productId": 1,
    "userId": 2,
    "rating": 5,
    "description": "Great product!",
    "createdAt": "2026-02-02T08:12:34.000Z",
    "updatedAt": "2026-02-02T08:12:34.000Z",
    "user": {
      "id": 2,
      "name": "John Doe",
      "email": "john@example.com"
    },
    "product": {
      "id": 1,
      "name": "Awesome Product"
    }
  }
}
```

Validation error (400 Bad Request)

```json
{
  "success": false,
  "error": "Product ID, rating, and description are required",
  "fields": { "productId": "required", "rating": "required", "description": "required" }
}
```

Rating error (400 Bad Request)

```json
{
  "success": false,
  "error": "Rating must be between 1 and 5"
}
```

Duplicate review error (400 Bad Request)

```json
{
  "success": false,
  "error": "You have already reviewed this product"
}
```

Unauthorized (401)

```json
{ "success": false, "error": "Token is required" }
```

Forbidden (403) - not owner

```json
{ "success": false, "error": "You can only update/delete your own reviews" }
```

Not Found (404)

```json
{ "success": false, "error": "Review not found" }
```

Delete Success (200 OK)

```json
{
  "success": true,
  "message": "Review deleted successfully"
}
```

Server error (500)

```json
{ "success": false, "error": "Detailed error message" }
```

Notes:
- Users can only create one review per product.
- Rating must be between 1 and 5.
- GET /api/reviews supports filtering by userId, productId, and rating (1-5).
- Dedicated endpoints available: /user/:userId, /rating/:rating for specific filtering.
- GET /api/reviews/product/:productId is public and includes average rating calculation.
- Update and delete operations require ownership of the review.
- Use HTTP status codes: `200`/`201` for success, `400`/`401`/`403`/`404`/`500` as appropriate.

Catatan

- Untuk produksi gunakan migration dan sebaiknya jangan gunakan `sync({ force: true })`.
- Password disimpan plain-text pada contoh ini — untuk implementasi asli silakan tambahkan hashing (bcrypt) dan autentikasi.

Note:
npm run dev

> ecommerce-api@1.0.0 dev
> nodemon src/server.js

[nodemon] 3.1.11
[nodemon] to restart at any time, enter `rs`
[nodemon] watching path(s): *.*
[nodemon] watching extensions: js,mjs,cjs,json
[nodemon] starting `node src/server.js`
Failed to start server: AccessDeniedError [SequelizeAccessDeniedError]: Access denied for user 'arsyad'@'localhost' (using password: YES)

sudo mysql << 'EOF'
heredoc> DROP USER IF EXISTS 'arsyad'@'localhost';
heredoc> CREATE USER 'arsyad'@'localhost' IDENTIFIED BY 'Ecommerce@2024';
heredoc> GRANT ALL PRIVILEGES ON ecommerce_db.* TO 'arsyad'@'localhost';
heredoc> FLUSH PRIVILEGES;

fixing config
netstat -ano | findstr :5000

tasklist /FI "PID eq 28156"