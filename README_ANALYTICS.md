# Analytics API - Setup & Usage Guide

## 📋 Daftar Isi
1. [Overview](#overview)
2. [Setup](#setup)
3. [Features](#features)
4. [API Endpoints](#api-endpoints)
5. [Examples](#examples)

## 📊 Overview

Sistem analitik untuk E-Commerce API memungkinkan Anda untuk:
- Melacak perilaku pengguna (views, clicks, purchases, reviews, favorites)
- Menganalisis performa produk dan penjualan
- Mendapatkan insights tentang toko Anda
- Membuat keputusan bisnis berdasarkan data

## 🚀 Setup

### 1. Install Dependencies
Analytics API menggunakan dependencies yang sudah ada di project. Tidak perlu install tambahan.

### 2. Initialize Analytics Tables
```bash
npm run setup-analytics
```

Atau
```bash
node src/scripts/setup-analytics.js
```

Script ini akan membuat 3 tabel baru:
- `Analytics` - Menyimpan setiap event user
- `ProductAnalytics` - Analitik harian per produk
- `StoreAnalytics` - Analitik harian per toko

### 3. Restart Server
```bash
npm run dev
```

## ✨ Features

### Event Tracking
Setiap interaksi user dengan produk dapat dilacak:
- **View** - User melihat produk
- **Add to Cart** - User menambahkan ke keranjang
- **Purchase** - User melakukan pembelian
- **Review** - User memberikan review
- **Favorite** - User menambahkan ke favorit

### Real-time Analytics
- Automatic aggregation ke ProductAnalytics
- Detailed tracking dengan metadata
- IP address dan User Agent logging

### Store Insights
- Total orders dan revenue
- Average order value
- Unique visitors
- Conversion rate tracking

## 🔌 API Endpoints

### 1. Track Event
**POST** `/api/analytics/track`
```json
{
  "eventType": "view",
  "productId": 1,
  "metadata": {
    "referrer": "google"
  }
}
```

### 2. Product Analytics
**GET** `/api/analytics/products/:productId`

Parameters:
- `startDate` - ISO 8601 format
- `endDate` - ISO 8601 format

Response includes:
- Event history
- Summary by event type
- Daily analytics breakdown
- Total metrics

### 3. Store Analytics
**GET** `/api/analytics/stores/:storeId`

Parameters:
- `startDate` - ISO 8601 format
- `endDate` - ISO 8601 format

Response includes:
- Order statistics
- Revenue information
- Visitor count
- Conversion metrics

### 4. All Analytics (Admin Only)
**GET** `/api/analytics`

Parameters:
- `eventType` - Filter by event type
- `userId` - Filter by user
- `storeId` - Filter by store
- `startDate` - ISO 8601 format
- `endDate` - ISO 8601 format
- `limit` - Pagination limit (default: 100)
- `offset` - Pagination offset (default: 0)

### 5. Cleanup Old Data (Admin Only)
**DELETE** `/api/analytics/cleanup`

```json
{
  "daysOld": 90
}
```

## 💡 Examples

### Example 1: Track a Product View
```bash
curl -X POST http://localhost:3000/api/analytics/track \
  -H "Content-Type: application/json" \
  -d '{
    "eventType": "view",
    "productId": 1
  }'
```

### Example 2: Track a Purchase (Authenticated)
```bash
curl -X POST http://localhost:3000/api/analytics/track \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "eventType": "purchase",
    "productId": 1,
    "orderId": 5,
    "metadata": {
      "quantity": 2,
      "price": 100,
      "discount": 10
    }
  }'
```

### Example 3: Get Product Performance
```bash
curl -X GET "http://localhost:3000/api/analytics/products/1" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

Response:
```json
{
  "success": true,
  "data": {
    "events": [...],
    "summary": [
      { "eventType": "view", "count": 150 },
      { "eventType": "purchase", "count": 10 }
    ],
    "totals": {
      "totalEvents": 200,
      "views": 150,
      "clicks": 30,
      "purchases": 10
    }
  }
}
```

### Example 4: Get Store Dashboard
```bash
curl -X GET "http://localhost:3000/api/analytics/stores/1?startDate=2026-02-01&endDate=2026-02-05" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

Response:
```json
{
  "success": true,
  "data": {
    "storeId": 1,
    "summary": {
      "totalOrders": 50,
      "totalRevenue": 5000.00,
      "totalVisitors": 200,
      "averageOrderValue": 100.00
    },
    "dailyAnalytics": [...]
  }
}
```

## 📈 Use Cases

### For Store Owners
1. **Monitor sales performance**
   ```bash
   GET /api/analytics/stores/:storeId
   ```
   
2. **Analyze top products**
   ```bash
   GET /api/analytics/products/:productId
   ```

3. **Track visitor trends**
   Gunakan data dari `totalVisitors` untuk melihat pola traffic

4. **Measure conversion rates**
   Compare views vs purchases untuk metrics penting

### For Admins
1. **System-wide analytics**
   ```bash
   GET /api/analytics?limit=1000
   ```

2. **Cleanup old data**
   ```bash
   DELETE /api/analytics/cleanup
   ```
   Jalankan regularly untuk maintain database performance

## 🔐 Security Notes

- Event tracking tanpa auth tersedia untuk view/review events
- Purchase events memerlukan authentication
- Store analytics hanya bisa diakses owner atau admin
- All admin endpoints memerlukan admin role

## 📊 Database Schema

### Analytics Table
```
- id (INT, Primary Key)
- userId (INT, FK)
- storeId (INT, FK)
- productId (INT, FK)
- orderId (INT, FK)
- eventType (ENUM: view, add_to_cart, purchase, review, favorite)
- metadata (JSON)
- ipAddress (VARCHAR)
- userAgent (TEXT)
- createdAt (DATETIME)
```

### ProductAnalytics Table
```
- id (INT, Primary Key)
- productId (INT, FK)
- storeId (INT, FK)
- views (INT)
- clicks (INT)
- purchases (INT)
- revenue (DECIMAL)
- date (DATE)
```

### StoreAnalytics Table
```
- id (INT, Primary Key)
- storeId (INT, FK)
- totalOrders (INT)
- totalRevenue (DECIMAL)
- totalVisitors (INT)
- averageOrderValue (DECIMAL)
- conversionRate (DECIMAL)
- date (DATE)
```

## 🐛 Troubleshooting

### Issue: Analytics table not created
**Solution:** Run setup script
```bash
npm run setup-analytics
```

### Issue: Cannot track events
**Solution:** Ensure Analytics model is properly loaded in models/index.js

### Issue: No data showing
**Solution:** Make sure events are being tracked correctly
- Check event format in request
- Verify product/store IDs exist
- Check server logs for errors

## 📝 Best Practices

1. **Track relevant events**
   - Only track events yang meaningful untuk bisnis Anda

2. **Regular cleanup**
   - Setup cron job untuk delete old analytics setiap bulan
   - Ini akan improve database performance

3. **Aggregate data**
   - Gunakan ProductAnalytics dan StoreAnalytics untuk reporting
   - Jangan query raw Analytics untuk bulk data

4. **Privacy**
   - Consider implementing data retention policies
   - Comply dengan GDPR dan privacy regulations

## 🚀 Next Steps

1. Test analytics endpoints dengan Postman atau curl
2. Integrate event tracking ke frontend
3. Build dashboard untuk display analytics data
4. Setup automated reports/alerts
5. Implement data export untuk business intelligence

---

Untuk dokumentasi lengkap API, lihat [ANALYTICS_API.md](./ANALYTICS_API.md)
