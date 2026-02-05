# 🚀 Analytics API - Quick Reference

## ⚡ One-Minute Setup

```bash
# 1. Start server
npm run dev

# 2. In another terminal, initialize analytics
npm run setup-analytics

# Done! 🎉
```

## 📡 Basic Usage

### Track an Event
```bash
curl -X POST http://localhost:3000/api/analytics/track \
  -H "Content-Type: application/json" \
  -d '{
    "eventType": "view",
    "productId": 1
  }'
```

### Get Product Analytics
```bash
curl -X GET "http://localhost:3000/api/analytics/products/1" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Get Store Analytics
```bash
curl -X GET "http://localhost:3000/api/analytics/stores/1" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## 📊 Event Types Cheat Sheet

```
view          - User looks at product
add_to_cart   - User adds to cart
purchase      - User buys product
review        - User reviews product
favorite      - User favorites product
```

## 🔐 Auth Cheat Sheet

```
Track Event              → Optional (no token needed)
Product Analytics        → Required (any user)
Store Analytics          → Required (store owner only)
All Analytics            → Required (admin only)
Cleanup                  → Required (admin only)
```

## 🔗 All Endpoints

```
POST   /api/analytics/track
GET    /api/analytics/products/:productId
GET    /api/analytics/stores/:storeId
GET    /api/analytics
DELETE /api/analytics/cleanup
```

## 📁 New Files Location

```
Models:
  src/models/analytics.js
  src/models/productAnalytics.js
  src/models/storeAnalytics.js

Controller:
  src/controllers/analyticsController.js

Routes:
  src/routes/analytics.js

Utils:
  src/utils/analyticsUtils.js

Documentation:
  ANALYTICS_API.md
  README_ANALYTICS.md
  ANALYTICS_EXAMPLES.http
  ANALYTICS_IMPLEMENTATION.md
```

## 🧪 Testing Quickly

Use REST Client extension or Postman with [ANALYTICS_EXAMPLES.http](./ANALYTICS_EXAMPLES.http)

## ⚙️ Configuration

No configuration needed! Uses existing:
- Database connection
- JWT setup
- Express server

## 🆘 Troubleshooting

| Problem | Solution |
|---------|----------|
| Tables not created | Run `npm run setup-analytics` |
| Events not tracking | Check format matches schema |
| No results | Check date range filter |
| Access denied | Verify JWT token is valid |

## 📈 Common Queries

### Get product views
```bash
GET /api/analytics/products/1
```
Look for `summary[0].count` where `eventType` is "view"

### Get store revenue
```bash
GET /api/analytics/stores/1
```
Look for `summary.totalRevenue`

### Get top products (via code)
Use utility: `analyticsUtils.getTopProductsByViews(storeId, 10, startDate, endDate)`

### Cleanup old data
```bash
DELETE /api/analytics/cleanup
```
Body: `{"daysOld": 90}`

## 💻 In Your Code

```javascript
// Import utilities
const { getProductPerformance, getStorePerformance } = require('./utils/analyticsUtils');

// Get performance
const perf = await getProductPerformance(1, startDate, endDate);
console.log(perf.conversionRate); // "5.00" (percentage)

// Track event (already done by controller)
// Just make POST request to /api/analytics/track
```

## 📊 Frontend Integration Example

```javascript
// Track view
fetch('/api/analytics/track', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ eventType: 'view', productId: 1 })
});

// Track purchase (with auth)
fetch('/api/analytics/track', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({ 
    eventType: 'purchase', 
    productId: 1, 
    orderId: 5 
  })
});
```

## 🎯 Typical Workflow

1. **User views product**
   ```
   POST /api/analytics/track {eventType:"view", productId:1}
   ```

2. **User adds to cart**
   ```
   POST /api/analytics/track {eventType:"add_to_cart", productId:1}
   ```

3. **User purchases**
   ```
   POST /api/analytics/track {eventType:"purchase", productId:1, orderId:5}
   ```

4. **Store owner checks performance**
   ```
   GET /api/analytics/stores/1
   ```

5. **Admin does cleanup (monthly)**
   ```
   DELETE /api/analytics/cleanup {daysOld:90}
   ```

## 📝 Response Examples

### Track Event Response
```json
{
  "success": true,
  "message": "Event tracked successfully",
  "data": {
    "id": 1,
    "eventType": "view",
    "productId": 1,
    "createdAt": "2026-02-05T10:30:00.000Z"
  }
}
```

### Product Analytics Response
```json
{
  "success": true,
  "data": {
    "totals": {
      "totalEvents": 200,
      "views": 150,
      "clicks": 30,
      "purchases": 10
    },
    "summary": [
      {"eventType": "view", "count": 150},
      {"eventType": "purchase", "count": 10}
    ]
  }
}
```

### Store Analytics Response
```json
{
  "success": true,
  "data": {
    "summary": {
      "totalOrders": 50,
      "totalRevenue": 5000.00,
      "totalVisitors": 200,
      "averageOrderValue": 100.00
    }
  }
}
```

## 🚀 Next Steps

1. Run setup
2. Start server
3. Test endpoints (use ANALYTICS_EXAMPLES.http)
4. Integrate into frontend
5. Build dashboard with the data

## 📚 Read More

- Full API docs: [ANALYTICS_API.md](./ANALYTICS_API.md)
- Setup guide: [README_ANALYTICS.md](./README_ANALYTICS.md)
- Implementation details: [ANALYTICS_IMPLEMENTATION.md](./ANALYTICS_IMPLEMENTATION.md)

---

**Status:** ✅ Ready to use
**Last Updated:** 2026-02-05
