# Transaction API - Quick Reference

## 🚀 30-Second Overview

Transaction API tracks all payment transactions in the system. Each transaction is automatically linked to an order and automatically updates the order status when the payment succeeds.

```
Create Order → Create Transaction → Approve Transaction → Order Status Updates to "Confirmed"
```

---

## 📌 Core Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| `POST` | `/api/transactions` | Create transaction |
| `GET` | `/api/transactions/user/history` | Get user's transactions |
| `GET` | `/api/transactions/admin/all` | Get all transactions (admin) |
| `GET` | `/api/transactions/:id` | Get transaction details |
| `GET` | `/api/transactions/number/:transactionNumber` | Get by transaction number |
| `GET` | `/api/transactions/order/:orderId` | Get order's transactions |
| `PATCH` | `/api/transactions/:id/status` | Update transaction status |
| `GET` | `/api/transactions/user/statistics` | Get statistics & metrics |
| `DELETE` | `/api/transactions/:id` | Delete pending transaction (admin) |

---

## ⚡ Quick Test Flow

```bash
#!/bin/bash

# 1. Login
TOKEN=$(curl -s -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}' | jq -r '.data.token')

echo "Token: $TOKEN"

# 2. Create order
ORDER=$(curl -s -X POST http://localhost:3000/api/orders \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"items":[{"productId":1,"quantity":2,"price":50000}]}' | jq '.data.id')

echo "Order: $ORDER"

# 3. Create transaction
TRX=$(curl -s -X POST http://localhost:3000/api/transactions \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d "{\"orderId\":$ORDER,\"gateway\":\"demo\",\"method\":\"credit_card\"}" | jq -r '.data.id')

echo "Transaction: $TRX"

# 4. Approve transaction (as admin)
ADMIN_TOKEN="YOUR_ADMIN_TOKEN"
curl -s -X PATCH "http://localhost:3000/api/transactions/$TRX/status" \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"status":"succeeded","transactionId":"TXN_TEST_001"}'

# 5. Check order status (should be "confirmed")
curl -s -X GET "http://localhost:3000/api/orders/$ORDER" \
  -H "Authorization: Bearer $TOKEN" | jq '.data.status'
```

---

## 📊 Response Status Values

| Status | Meaning | Order Impact |
|--------|---------|--------------|
| `pending` | Just created | No change |
| `processing` | Being processed | No change |
| `succeeded` | ✅ Approved | Order → "confirmed" |
| `failed` | ❌ Rejected | Order → "cancelled" |
| `cancelled` | Cancelled | Order → "cancelled" |

---

## 💳 Payment Methods & Gateways

### Methods
- `credit_card` - Visa, Mastercard, Amex
- `debit_card` - Bank debit cards
- `bank_transfer` - ATM/online banking
- `e_wallet` - GCash, OVO, Gopay, Dana
- `cash` - Cash on delivery

### Gateways
- `demo` - Development (ready to use)
- `midtrans` - Indonesia payments
- `stripe` - International payments
- `paypal` - Global payments
- `manual` - Manual approval

---

## 📋 Transaction Number Format

```
TRX_YYYYMMDD_XXXXX

Example: TRX_20260205_00001
- TRX_        = Fixed prefix
- YYYYMMDD    = Date created (2026-02-05)
- XXXXX       = Daily sequence (00001, 00002, ...)
```

---

## 🔑 Key Features

✅ **Auto-Generated Transaction Numbers** - Unique identifier per day
✅ **Auto-Update Order Status** - Order confirms when payment succeeds
✅ **Pagination Support** - Get large transaction lists
✅ **Filtering & Search** - By status, gateway, date range
✅ **Statistics & Analytics** - Success rates, amounts, breakdowns
✅ **Multi-Gateway Support** - Demo, Midtrans, Stripe, PayPal
✅ **Full Audit Trail** - IP address, user agent, timestamps
✅ **Admin Dashboard** - View all system transactions

---

## 📌 Common Usage Patterns

### Create Transaction for Order
```json
POST /api/transactions
{
  "orderId": 123,
  "gateway": "demo",
  "method": "credit_card"
}
```

### Get User's Transaction History
```
GET /api/transactions/user/history?page=1&limit=10
```

### Filter by Status
```
GET /api/transactions/user/history?status=succeeded
```

### Admin: Approve Transaction
```json
PATCH /api/transactions/1/status
{
  "status": "succeeded",
  "transactionId": "TXN_DEMO_001",
  "notes": "Approved by admin"
}
```

### View Statistics
```
GET /api/transactions/user/statistics?startDate=2024-01-01&endDate=2024-01-31
```

### Get Order's Transactions
```
GET /api/transactions/order/123
```

---

## 🔐 Authentication & Authorization

All endpoints require JWT token in header:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Access Rules:**
- Users can view/create their own transactions
- Admin can view/manage all transactions
- Only pending transactions can be deleted
- Status updates require admin role

---

## ✨ Workflow: Order → Payment → Confirmation

```
1. User places order
   POST /api/orders
   → Order.status = "pending"

2. System creates transaction
   POST /api/transactions
   → Transaction.status = "pending"

3. User/Admin approves payment
   PATCH /api/transactions/:id/status
   { status: "succeeded" }
   → Transaction.status = "succeeded"
   → Order.status automatically → "confirmed" ✓

4. Admin processes shipment
   PATCH /api/orders/:id/status
   { status: "processing" }
   → Order.status = "processing"

5. Admin ships order
   PATCH /api/orders/:id/status
   { status: "shipped" }
   → Order.status = "shipped"

6. Admin marks delivered
   PATCH /api/orders/:id/status
   { status: "delivered" }
   → Order.status = "delivered"

7. Admin completes order
   PATCH /api/orders/:id/status
   { status: "completed" }
   → Order.status = "completed"
```

---

## 📈 Monitoring & Analytics

Get key metrics:
```
GET /api/transactions/user/statistics
```

Returns:
- Total transactions
- Total amount
- Success rate
- Breakdown by status
- Breakdown by gateway
- Breakdown by payment method

---

## 🛠️ Admin Features

### View All Transactions
```
GET /api/transactions/admin/all?page=1&limit=20
```

### Filter Failed Payments
```
GET /api/transactions/admin/all?status=failed
```

### Find by Order
```
GET /api/transactions/order/123
```

### Approve Pending Payment
```json
PATCH /api/transactions/1/status
{
  "status": "succeeded",
  "transactionId": "TXN_REF_123"
}
```

---

## 📚 Full Documentation

See [TRANSACTION_API.md](./TRANSACTION_API.md) for complete API reference with all parameters, examples, and error codes.

---

## 🎯 Integration Checklist

- [ ] Create Transaction model (auto-created in database)
- [ ] Implement order placement flow
- [ ] Implement transaction creation
- [ ] Setup admin approval process
- [ ] Test order status auto-update
- [ ] Setup transaction history view
- [ ] Enable statistics dashboard
- [ ] Configure payment gateway webhooks
- [ ] Test end-to-end payment flow
- [ ] Monitor transaction success rates

---

## 🔗 Related APIs

- **Orders API** - `/api/orders` - Create and manage orders
- **Payments API** - `/api/payments` - Payment gateway integration
- **Users API** - `/api/users` - User management
- **Analytics API** - `/api/analytics` - Event tracking

---

**Last Updated:** February 5, 2026
**Status:** ✅ Production Ready
