# Analytics API Documentation

## Overview
API analitik untuk tracking dan menganalisis perilaku pengguna, performa produk, dan penjualan toko.

## Endpoints

### 1. Track Event
Melacak event user seperti views, clicks, purchases, dll.

**Endpoint:** `POST /api/analytics/track`

**Authentication:** Optional (dengan atau tanpa token)

**Request Body:**
```json
{
  "eventType": "view|add_to_cart|purchase|review|favorite",
  "productId": 1,
  "orderId": 1,
  "metadata": {
    "custom_field": "value"
  }
}
```

**Response:**
```json
{
  "success": true,
  "message": "Event tracked successfully",
  "data": {
    "id": 1,
    "userId": 1,
    "productId": 1,
    "eventType": "view",
    "createdAt": "2026-02-05T10:30:00.000Z"
  }
}
```

---

### 2. Get Product Analytics
Mendapatkan analitik detail untuk produk tertentu.

**Endpoint:** `GET /api/analytics/products/:productId`

**Authentication:** Required

**Query Parameters:**
- `startDate` (optional): Format ISO 8601 (e.g., 2026-02-01)
- `endDate` (optional): Format ISO 8601
- `groupBy` (optional): daily|weekly|monthly

**Response:**
```json
{
  "success": true,
  "data": {
    "events": [
      {
        "id": 1,
        "eventType": "view",
        "userId": 1,
        "createdAt": "2026-02-05T10:30:00.000Z"
      }
    ],
    "summary": [
      {
        "eventType": "view",
        "count": 150
      },
      {
        "eventType": "purchase",
        "count": 10
      }
    ],
    "dailyAnalytics": [
      {
        "id": 1,
        "productId": 1,
        "views": 50,
        "clicks": 15,
        "purchases": 5,
        "revenue": 250.00,
        "date": "2026-02-05"
      }
    ],
    "totals": {
      "totalEvents": 200,
      "views": 150,
      "clicks": 30,
      "purchases": 20
    }
  }
}
```

---

### 3. Get Store Analytics
Mendapatkan analitik untuk toko pemilik.

**Endpoint:** `GET /api/analytics/stores/:storeId`

**Authentication:** Required (store owner atau admin)

**Query Parameters:**
- `startDate` (optional): Format ISO 8601
- `endDate` (optional): Format ISO 8601

**Response:**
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
    "eventSummary": [
      {
        "eventType": "view",
        "count": 500
      },
      {
        "eventType": "purchase",
        "count": 50
      }
    ],
    "dailyAnalytics": [
      {
        "id": 1,
        "storeId": 1,
        "totalOrders": 5,
        "totalRevenue": 500.00,
        "totalVisitors": 50,
        "conversionRate": 10.00,
        "date": "2026-02-05"
      }
    ]
  }
}
```

---

### 4. Get All Analytics (Admin Only)
Mendapatkan semua analytics data dalam sistem.

**Endpoint:** `GET /api/analytics`

**Authentication:** Required (admin only)

**Query Parameters:**
- `eventType` (optional): Filter by event type
- `userId` (optional): Filter by user ID
- `storeId` (optional): Filter by store ID
- `startDate` (optional): Format ISO 8601
- `endDate` (optional): Format ISO 8601
- `limit` (optional): Default 100
- `offset` (optional): Default 0

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "userId": 1,
      "productId": 1,
      "storeId": 1,
      "eventType": "view",
      "product": { "id": 1, "name": "Product A" },
      "store": { "id": 1, "name": "Store A" },
      "user": { "id": 1, "email": "user@example.com" },
      "createdAt": "2026-02-05T10:30:00.000Z"
    }
  ],
  "pagination": {
    "total": 1000,
    "limit": 100,
    "offset": 0,
    "pages": 10
  }
}
```

---

### 5. Delete Old Analytics (Admin Only)
Menghapus data analytics yang sudah lama untuk cleanup database.

**Endpoint:** `DELETE /api/analytics/cleanup`

**Authentication:** Required (admin only)

**Request Body:**
```json
{
  "daysOld": 90
}
```

**Response:**
```json
{
  "success": true,
  "message": "Deleted 1500 old analytics records",
  "deletedRecords": 1500
}
```

---

## Event Types

| Event Type | Description |
|-----------|-------------|
| `view` | User melihat produk |
| `add_to_cart` | User menambahkan produk ke keranjang |
| `purchase` | User melakukan pembelian |
| `review` | User memberikan review |
| `favorite` | User menambahkan ke favorit |

---

## Usage Examples

### Track Product View
```bash
curl -X POST http://localhost:3000/api/analytics/track \
  -H "Content-Type: application/json" \
  -d '{
    "eventType": "view",
    "productId": 1
  }'
```

### Track Purchase
```bash
curl -X POST http://localhost:3000/api/analytics/track \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "eventType": "purchase",
    "productId": 1,
    "orderId": 5,
    "metadata": {
      "quantity": 2,
      "price": 100
    }
  }'
```

### Get Product Analytics
```bash
curl -X GET "http://localhost:3000/api/analytics/products/1?startDate=2026-02-01&endDate=2026-02-05" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Get Store Analytics
```bash
curl -X GET "http://localhost:3000/api/analytics/stores/1" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## Error Responses

### 400 Bad Request
```json
{
  "error": "Event type is required"
}
```

### 401 Unauthorized
```json
{
  "error": "Token is required"
}
```

### 403 Forbidden
```json
{
  "error": "Unauthorized"
}
```

### 404 Not Found
```json
{
  "error": "Product not found"
}
```

---

## Notes

- Setiap event tracking akan secara otomatis mengupdate ProductAnalytics
- Store analytics menggabungkan data dari semua produk di toko
- Data analytics dapat digunakan untuk insights penjualan, performa produk, dan perilaku customer
- Cleanup otomatis dapat dijadwalkan untuk menghapus data lama
