# 💳 Payment Gateway Integration Documentation

## Overview

Sistem pembayaran terintegrasi untuk menyelesaikan status order dari "pending" menjadi "confirmed". Mendukung multiple payment gateways dengan fokus pada demo gateway untuk development.

## 🎯 Features

✅ Create payment for orders
✅ Support multiple payment methods (bank transfer, e-wallet, card, cash)
✅ Support multiple gateways (Stripe, Midtrans, PayPal, Demo)
✅ Track payment status (pending, processing, succeeded, failed, cancelled)
✅ Webhook handling for real-time updates
✅ Order status auto-update on successful payment
✅ Payment history tracking
✅ Admin payment management

## 🏗 Architecture

### Payment Flow

```
Order Created (status: pending)
         ↓
User Creates Payment
         ↓
Payment Pending
         ↓
Process Payment (Gateway)
         ↓
Webhook/Callback
         ↓
Payment Succeeded
         ↓
Order Status → Confirmed
```

## 📊 Payment Model

```javascript
{
  id: Integer (Primary Key),
  orderId: Integer (FK),
  userId: Integer (FK),
  amount: Decimal,
  currency: String (default: IDR),
  method: ENUM (credit_card, debit_card, bank_transfer, e_wallet, cash),
  gateway: ENUM (stripe, midtrans, paypal, manual, demo),
  status: ENUM (pending, processing, succeeded, failed, cancelled),
  transactionId: String (unique),
  paymentUrl: Text,
  reference: String,
  metadata: JSON,
  failureReason: Text,
  paidAt: DateTime,
  createdAt: DateTime,
  updatedAt: DateTime
}
```

## 🔗 API Endpoints

### 1. Create Payment
**POST** `/api/payments`

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json
```

**Request:**
```json
{
  "orderId": 1,
  "method": "bank_transfer",
  "gateway": "demo"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Payment created successfully",
  "data": {
    "id": 1,
    "orderId": 1,
    "userId": 1,
    "amount": 100000.00,
    "method": "bank_transfer",
    "gateway": "demo",
    "status": "pending",
    "reference": "PAY-1707143400000-abc123",
    "createdAt": "2026-02-05T10:30:00Z"
  },
  "paymentUrl": "http://localhost:3000/api/payments/1/approve?token=MQ=="
}
```

---

### 2. Get Payment Details
**GET** `/api/payments/:id`

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "orderId": 1,
    "amount": 100000.00,
    "status": "succeeded",
    "transactionId": "TXN-1707143500000",
    "paidAt": "2026-02-05T10:31:00Z"
  }
}
```

---

### 3. Get Order Payments
**GET** `/api/payments/order/:orderId`

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "orderId": 1,
      "amount": 100000.00,
      "status": "succeeded",
      "method": "bank_transfer"
    }
  ]
}
```

---

### 4. Check Payment Status
**GET** `/api/payments/:id/status`

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**
```json
{
  "success": true,
  "data": {
    "paymentId": 1,
    "paymentStatus": "succeeded",
    "orderStatus": "confirmed",
    "amount": 100000.00,
    "transactionId": "TXN-1707143500000",
    "paidAt": "2026-02-05T10:31:00Z"
  }
}
```

---

### 5. Approve Payment (Demo Gateway)
**GET** `/api/payments/:id/approve`

**Query Params:**
- `token` (optional)

**Response:**
```json
{
  "success": true,
  "message": "Payment approved successfully",
  "data": {
    "payment": {
      "id": 1,
      "status": "succeeded",
      "transactionId": "TXN-1707143500000",
      "paidAt": "2026-02-05T10:31:00Z"
    },
    "order": {
      "id": 1,
      "status": "confirmed"
    }
  }
}
```

---

### 6. Cancel Payment
**POST** `/api/payments/:id/cancel`

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json
```

**Request:**
```json
{
  "reason": "Changed my mind"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Payment cancelled successfully",
  "data": {
    "id": 1,
    "status": "cancelled",
    "failureReason": "Changed my mind"
  }
}
```

---

### 7. Get User Payments
**GET** `/api/payments`

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Query Params:**
- `status` (optional): Filter by status (pending, succeeded, failed)
- `limit` (optional): Default 20
- `offset` (optional): Default 0

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "orderId": 1,
      "amount": 100000.00,
      "status": "succeeded"
    }
  ],
  "pagination": {
    "total": 1,
    "limit": 20,
    "offset": 0,
    "pages": 1
  }
}
```

---

### 8. Get All Payments (Admin)
**GET** `/api/payments/admin/all`

**Headers:**
```
Authorization: Bearer YOUR_ADMIN_JWT_TOKEN
```

**Query Params:**
- `status` (optional): Filter by status
- `gateway` (optional): Filter by gateway
- `limit` (optional): Default 50
- `offset` (optional): Default 0

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "orderId": 1,
      "userId": 1,
      "amount": 100000.00,
      "gateway": "demo",
      "status": "succeeded",
      "user": {
        "id": 1,
        "name": "John Doe",
        "email": "john@example.com"
      }
    }
  ],
  "pagination": { ... }
}
```

---

### 9. Payment Webhook
**POST** `/api/payments/webhook`

**No Authentication Required**

**Request (Midtrans):**
```json
{
  "gateway": "midtrans",
  "order_id": 1,
  "transaction_id": "TX123456",
  "transaction_status": "settlement"
}
```

**Request (Stripe):**
```json
{
  "type": "charge.succeeded",
  "data": {
    "object": {
      "id": "ch_123456",
      "metadata": {
        "payment_id": "1"
      }
    }
  }
}
```

---

## 🛠 Payment Methods

### Supported Methods

| Method | Code | Description |
|--------|------|-------------|
| Credit Card | `credit_card` | Visa, MasterCard, Amex |
| Debit Card | `debit_card` | Bank debit cards |
| Bank Transfer | `bank_transfer` | Direct bank transfer |
| E-Wallet | `e_wallet` | GCash, Dana, OVO, etc |
| Cash | `cash` | Cash on delivery |

---

## 🌐 Payment Gateways

### 1. Demo Gateway (Development)

**Best for:** Testing & Development

**Features:**
- No real money involved
- Instant approval via URL
- Perfect for development/testing

**Usage:**
```bash
# Create payment
curl -X POST http://localhost:3000/api/payments \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "orderId": 1,
    "method": "bank_transfer",
    "gateway": "demo"
  }'

# Returns paymentUrl: http://localhost:3000/api/payments/1/approve?token=MQ==
# Visit that URL to approve payment
```

### 2. Midtrans (Indonesia)

**Best for:** Indonesia market

**Setup Required:**
```javascript
// Add to .env
MIDTRANS_SERVER_KEY=your_server_key
MIDTRANS_CLIENT_KEY=your_client_key
```

**Status:** Ready to implement

### 3. Stripe

**Best for:** International

**Setup Required:**
```javascript
// Add to .env
STRIPE_SECRET_KEY=your_secret_key
STRIPE_PUBLIC_KEY=your_public_key
```

**Status:** Ready to implement

### 4. PayPal

**Best for:** International

**Status:** Ready to implement

---

## 🔄 Order Status Lifecycle

```
pending          → User creates order
  ↓
[Payment pending] → User initiates payment
  ↓
confirmed        → Payment succeeds (auto-update)
  ↓
processing       → Store prepares order
  ↓
shipped          → Order shipped
  ↓
delivered        → Order delivered
  ↓
completed        → Order completed
```

---

## 🧪 Quick Test Flow

### 1. Create Order
```bash
curl -X POST http://localhost:3000/api/orders \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "items": [
      {"productId": 1, "quantity": 2}
    ]
  }'
# Returns: orderId = 1, status = "pending"
```

### 2. Create Payment
```bash
curl -X POST http://localhost:3000/api/payments \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "orderId": 1,
    "method": "bank_transfer",
    "gateway": "demo"
  }'
# Returns: paymentUrl and paymentId = 1
```

### 3. Approve Payment (Demo)
```bash
# Open the paymentUrl in browser OR use:
curl http://localhost:3000/api/payments/1/approve

# Payment status becomes "succeeded"
# Order status becomes "confirmed"
```

### 4. Verify
```bash
# Check payment status
curl -X GET http://localhost:3000/api/payments/1/status \
  -H "Authorization: Bearer YOUR_TOKEN"

# Check order status
curl -X GET http://localhost:3000/api/orders/1 \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## 📝 Webhook Flow

### Midtrans Webhook Example

1. **Payment Processed**: Midtrans processes payment
2. **Webhook Sent**: 
   ```
   POST /api/payments/webhook
   {
     "gateway": "midtrans",
     "order_id": 1,
     "transaction_id": "TX123",
     "transaction_status": "settlement"
   }
   ```
3. **Payment Updated**: Status → "succeeded"
4. **Order Updated**: Status → "confirmed"

---

## 🔐 Security

✅ **JWT Token Required** for user endpoints
✅ **Authorization Check** - Users can only view their own payments
✅ **Admin Only** - Sensitive operations protected
✅ **Webhook Verification** - Should verify webhook signatures in production
✅ **Transaction ID** - Prevents duplicate transactions

**Important:** In production, always verify webhook signatures from gateway before processing.

---

## 🚀 Integration Steps

### Step 1: Initialize Database
```bash
npm run dev
# Tables auto-created by Sequelize
```

### Step 2: Test with Demo Gateway
Use the test flow above to verify integration

### Step 3: Integrate with Midtrans
```javascript
// Install midtrans
npm install midtrans-client

// Add config
MIDTRANS_SERVER_KEY=...
MIDTRANS_CLIENT_KEY=...
```

### Step 4: Test with Real Gateway
Create payment with `gateway: "midtrans"` and verify webhook handling

---

## 💡 Frontend Integration

### React Example

```javascript
// 1. Create order
const createOrder = async (items) => {
  const res = await fetch('/api/orders', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${token}` },
    body: JSON.stringify({ items })
  });
  const order = await res.json();
  return order.data.id;
};

// 2. Create payment
const initiatePayment = async (orderId) => {
  const res = await fetch('/api/payments', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${token}` },
    body: JSON.stringify({
      orderId,
      method: 'bank_transfer',
      gateway: 'demo'
    })
  });
  const payment = await res.json();
  return payment.paymentUrl;
};

// 3. Redirect user to payment
const paymentUrl = await initiatePayment(orderId);
window.location.href = paymentUrl;
```

---

## 📊 Payment Status Diagram

```
  pending
    ↓
 processing
    ├── → succeeded
    └── → failed
       (no retry auto)
    
  succeeded
    → order confirmed
    
  cancelled
    → can retry with new payment
```

---

## ⚠️ Important Notes

1. **Order Status Update**: Automatically updated when payment succeeds
2. **Payment Reference**: Generated automatically, stored for tracking
3. **Transaction ID**: Only set after successful payment
4. **Multiple Payments**: User can create multiple payments for same order
5. **Webhook Handling**: Must verify signature in production
6. **Timeout Handling**: Implement timeout for pending payments

---

## 🔄 Implement Midtrans Integration

To enable Midtrans:

1. **Install client:**
   ```bash
   npm install midtrans-client
   ```

2. **Add env variables:**
   ```
   MIDTRANS_SERVER_KEY=your_key
   MIDTRANS_CLIENT_KEY=your_key
   ```

3. **Update payment controller** to call Midtrans API when creating payment

4. **Setup webhook** in Midtrans dashboard pointing to `/api/payments/webhook`

---

## 📞 Support & Troubleshooting

| Issue | Solution |
|-------|----------|
| Order not updating to confirmed | Check payment status, verify webhook is called |
| Multiple payments for same order | Expected - user can retry with new payment |
| Payment stuck in pending | Implement timeout job to cancel old pending |
| Webhook not received | Verify webhook URL in gateway dashboard |

---

**Status:** ✅ Ready for Development & Testing

Start testing with demo gateway, then implement real gateway integration!
