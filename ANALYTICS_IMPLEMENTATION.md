# 📊 Analytics API - Implementation Summary

## ✅ Apa yang telah ditambahkan

### 1. **Model Analytics (3 models)**

#### Analytics
- Menyimpan setiap event user yang terjadi
- Fields: userId, storeId, productId, orderId, eventType, metadata, ipAddress, userAgent

#### ProductAnalytics  
- Agregat harian untuk setiap produk
- Fields: productId, storeId, views, clicks, purchases, revenue, date

#### StoreAnalytics
- Agregat harian untuk setiap toko
- Fields: storeId, totalOrders, totalRevenue, totalVisitors, averageOrderValue, conversionRate, date

### 2. **Controller Analytics**
File: `src/controllers/analyticsController.js`

Fungsi-fungsi:
- `trackEvent` - Melacak event user (view, click, purchase, review, favorite)
- `getProductAnalytics` - Mendapatkan analitik detail produk
- `getStoreAnalytics` - Mendapatkan analitik store dengan revenue dan visitor data
- `getAllAnalytics` - Mendapatkan semua analytics (admin only)
- `deleteOldAnalytics` - Cleanup data lama untuk performa database

### 3. **Routes Analytics**
File: `src/routes/analytics.js`

Endpoints:
```
POST   /api/analytics/track                 - Track event (optional auth)
GET    /api/analytics/products/:productId   - Get product analytics (auth required)
GET    /api/analytics/stores/:storeId       - Get store analytics (auth required)
GET    /api/analytics                       - Get all analytics (admin only)
DELETE /api/analytics/cleanup               - Delete old analytics (admin only)
```

### 4. **Utility Functions**
File: `src/utils/analyticsUtils.js`

Helper functions untuk:
- Calculate conversion rate
- Get product/store performance
- Get top products by views/purchases
- Get analytics by date range
- Get visitor trends
- Update daily analytics
- Export to CSV

### 5. **Setup Script**
File: `src/scripts/setup-analytics.js`

Script untuk initialize analytics tables. Jalankan sekali:
```bash
npm run setup-analytics
```

### 6. **Dokumentasi**
- `ANALYTICS_API.md` - API reference lengkap
- `README_ANALYTICS.md` - Setup guide dan usage examples
- `ANALYTICS_EXAMPLES.http` - Contoh request untuk testing

### 7. **Middleware Updates**
File: `src/middleware/auth.js`

Ditambahkan:
- `auth.required` - Middleware untuk auth wajib
- `auth.optional` - Middleware untuk auth optional

### 8. **Model Associations**
File: `src/models/index.js`

Ditambahkan:
- Analytics ↔ User
- Analytics ↔ Store
- Analytics ↔ Product
- ProductAnalytics ↔ Product
- ProductAnalytics ↔ Store
- StoreAnalytics ↔ Store

### 9. **Package.json Update**
Ditambahkan script:
```bash
npm run setup-analytics
```

## 🚀 Quick Start

### 1. Initialize Tables
```bash
npm run setup-analytics
```

### 2. Start Server
```bash
npm run dev
```

### 3. Track Events
```bash
curl -X POST http://localhost:3000/api/analytics/track \
  -H "Content-Type: application/json" \
  -d '{"eventType":"view","productId":1}'
```

### 4. Get Analytics
```bash
# Get product analytics
curl -X GET "http://localhost:3000/api/analytics/products/1" \
  -H "Authorization: Bearer YOUR_TOKEN"

# Get store analytics
curl -X GET "http://localhost:3000/api/analytics/stores/1" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## 📊 Event Types

| Type | Description |
|------|-------------|
| `view` | User melihat produk |
| `add_to_cart` | User tambah ke keranjang |
| `purchase` | User beli produk |
| `review` | User review produk |
| `favorite` | User favorite produk |

## 🔐 Authentication

| Endpoint | Auth | Role |
|----------|------|------|
| Track Event | Optional | - |
| Product Analytics | Required | Product owner / Admin |
| Store Analytics | Required | Store owner / Admin |
| All Analytics | Required | Admin only |
| Cleanup | Required | Admin only |

## 📈 Use Cases

### Untuk Store Owner
1. Monitor performa penjualan
   ```
   GET /api/analytics/stores/:storeId
   ```

2. Analisis top products
   ```
   GET /api/analytics/products/:productId
   ```

3. Track conversion rate
   - Views vs Purchases

### Untuk Admin
1. System-wide analytics
   ```
   GET /api/analytics
   ```

2. Cleanup old data
   ```
   DELETE /api/analytics/cleanup
   ```

## 💾 Database Schema

### Analytics Table
```sql
CREATE TABLE Analytics (
  id INT PRIMARY KEY AUTO_INCREMENT,
  userId INT,
  storeId INT,
  productId INT,
  orderId INT,
  eventType ENUM('view','add_to_cart','purchase','review','favorite'),
  metadata JSON,
  ipAddress VARCHAR(45),
  userAgent TEXT,
  createdAt DATETIME DEFAULT NOW(),
  FOREIGN KEY (userId) REFERENCES Users(id),
  FOREIGN KEY (storeId) REFERENCES Stores(id),
  FOREIGN KEY (productId) REFERENCES Products(id),
  FOREIGN KEY (orderId) REFERENCES Orders(id)
);
```

### ProductAnalytics Table
```sql
CREATE TABLE ProductAnalytics (
  id INT PRIMARY KEY AUTO_INCREMENT,
  productId INT NOT NULL,
  storeId INT NOT NULL,
  views INT DEFAULT 0,
  clicks INT DEFAULT 0,
  purchases INT DEFAULT 0,
  revenue DECIMAL(15,2) DEFAULT 0,
  date DATE DEFAULT CURDATE(),
  createdAt DATETIME DEFAULT NOW(),
  FOREIGN KEY (productId) REFERENCES Products(id),
  FOREIGN KEY (storeId) REFERENCES Stores(id)
);
```

### StoreAnalytics Table
```sql
CREATE TABLE StoreAnalytics (
  id INT PRIMARY KEY AUTO_INCREMENT,
  storeId INT NOT NULL,
  totalOrders INT DEFAULT 0,
  totalRevenue DECIMAL(15,2) DEFAULT 0,
  totalVisitors INT DEFAULT 0,
  averageOrderValue DECIMAL(15,2) DEFAULT 0,
  conversionRate DECIMAL(5,2) DEFAULT 0,
  date DATE DEFAULT CURDATE(),
  createdAt DATETIME DEFAULT NOW(),
  FOREIGN KEY (storeId) REFERENCES Stores(id)
);
```

## 🛠 Development

### Test dengan Postman/REST Client
- Import `ANALYTICS_EXAMPLES.http` ke VS Code REST Client extension
- Atau buka di Postman dan test setiap endpoint

### Debugging
- Check server logs untuk errors
- Verify token validity saat auth required
- Ensure product/store IDs exist di database

## 📊 Metrics Tersedia

### Per Product
- Total views
- Total clicks (add to cart)
- Total purchases
- Conversion rate
- Click through rate
- Reviews count
- Favorites count

### Per Store
- Total orders
- Total revenue
- Unique visitors
- Average order value
- Conversion rate
- Daily trends

## 🔄 Auto Aggregation

Setiap kali event di-track:
1. Event disimpan di Analytics table
2. Otomatis update ProductAnalytics untuk hari ini
3. Data siap untuk reporting

## 📈 Performance Tips

1. **Regular Cleanup**
   - Jalankan DELETE cleanup setiap bulan
   - Hapus data > 90 hari

2. **Indexing**
   - Add index ke productId, storeId, eventType, createdAt

3. **Aggregation**
   - Gunakan ProductAnalytics/StoreAnalytics untuk reporting
   - Jangan query raw Analytics untuk bulk data

## 🚀 Next Steps

1. **Frontend Integration**
   - Add event tracking ke produk view page
   - Track cart/purchase actions
   - Track reviews

2. **Reporting**
   - Build dashboard untuk visualize analytics
   - Create export reports (CSV/PDF)
   - Schedule automated reports

3. **Advanced Analytics**
   - Implement cohort analysis
   - Track user journeys
   - A/B testing support

4. **Optimization**
   - Setup cron jobs untuk aggregation
   - Implement data warehouse for BI
   - Real-time dashboards

## 📝 Files Created/Modified

### Created
- `src/models/analytics.js`
- `src/models/productAnalytics.js`
- `src/models/storeAnalytics.js`
- `src/controllers/analyticsController.js`
- `src/routes/analytics.js`
- `src/utils/analyticsUtils.js`
- `src/scripts/setup-analytics.js`
- `ANALYTICS_API.md`
- `README_ANALYTICS.md`
- `ANALYTICS_EXAMPLES.http`

### Modified
- `src/models/index.js` - Add model imports & associations
- `src/routes/index.js` - Add analytics routes
- `src/middleware/auth.js` - Add required/optional auth
- `package.json` - Add setup-analytics script

## ✨ Summary

Analytics API telah berhasil diintegrasikan ke project E-Commerce Anda. System ini memungkinkan:

✅ Real-time event tracking
✅ Product performance analytics
✅ Store revenue & visitor metrics
✅ Detailed reporting capabilities
✅ Admin dashboard support
✅ Automatic data aggregation
✅ Cleanup untuk data lama

Semua fitur siap untuk digunakan dan dapat dikustomisasi sesuai kebutuhan bisnis Anda.
