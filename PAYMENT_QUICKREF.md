# 💳 Payment Gateway Quick Reference

## What's New

✅ **Payment Model** - Track payment transactions
✅ **Payment Controller** - 7 API endpoints
✅ **Payment Routes** - Full payment workflow
✅ **Order Auto-Update** - Order status → "confirmed" when payment succeeds
✅ **Multiple Gateways** - Demo, Midtrans, Stripe, PayPal ready
✅ **Webhook Support** - Real-time payment updates

## ⚡ 30-Second Flow

### 1. Create Order
```bash
POST /api/orders
{"items": [{"productId": 1, "quantity": 2}]}
# Response: orderId = 1, status = "pending"
```

### 2. Create Payment
```bash
POST /api/payments
{"orderId": 1, "method": "bank_transfer", "gateway": "demo"}
# Response: paymentId = 1, status = "pending", paymentUrl
```

### 3. Approve Payment
```bash
GET /api/payments/1/approve
# Response: status = "succeeded", order status = "confirmed"
```

## 🔗 API Endpoints (7 Total)

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/api/payments` | Create payment |
| GET | `/api/payments/:id` | Get payment details |
| GET | `/api/payments/order/:orderId` | Get order payments |
| GET | `/api/payments/:id/status` | Check payment status |
| GET | `/api/payments/:id/approve` | Approve (demo gateway) |
| POST | `/api/payments/:id/cancel` | Cancel payment |
| GET | `/api/payments` | Get user payments |
| GET | `/api/payments/admin/all` | Get all (admin only) |

## 📊 Payment Status Flow

```
pending → processing → succeeded → order confirmed
              ↓
            failed → (can retry)
              
cancelled → (must create new payment)
```

## 🛠 Payment Methods

- `credit_card` - Visa, MasterCard, Amex
- `debit_card` - Bank debit
- `bank_transfer` - Direct transfer
- `e_wallet` - GCash, Dana, OVO
- `cash` - Cash on delivery

## 🌐 Gateways

- `demo` - Development/Testing ⭐
- `midtrans` - Indonesia market
- `stripe` - International
- `paypal` - International
- `manual` - Manual verification

## 💻 Quick Test

```bash
# 1. Create order
curl -X POST http://localhost:3000/api/orders \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"items":[{"productId":1,"quantity":2}]}'
# → orderId = 1

# 2. Create payment
curl -X POST http://localhost:3000/api/payments \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"orderId":1,"gateway":"demo"}'
# → paymentId = 1

# 3. Approve
curl http://localhost:3000/api/payments/1/approve

# 4. Verify
curl http://localhost:3000/api/orders/1 \
  -H "Authorization: Bearer YOUR_TOKEN"
# → status = "confirmed" ✅
```

## 🔐 Auth

- User endpoints: **Required**
- Admin endpoints: **Admin role required**
- Webhook: **No auth** (verify in production)

## 📋 Key Features

✅ Auto-update order status on success
✅ Track transaction ID
✅ Support metadata
✅ Multiple payments per order
✅ Payment history
✅ Admin dashboard support
✅ Webhook handling
✅ Error tracking

## 🚀 Next Steps

### Development
1. Test with demo gateway (above)
2. Verify order updates to "confirmed"
3. Check payment records created

### Production
1. Setup Midtrans account
2. Add API keys to `.env`
3. Update gateway in payment creation
4. Implement webhook signature verification

## 📖 Full Documentation

See:
- `PAYMENT_GATEWAY.md` - Complete API reference
- `PAYMENT_EXAMPLES.http` - Test examples

## ✨ Order Status Update

When payment succeeds:
```javascript
// Automatic:
Order.status: "pending" → "confirmed"
Payment.status: "pending" → "succeeded"
Payment.paidAt: Set to current time
Payment.transactionId: Set from gateway
```

## 🔄 Files Added/Modified

```
✅ models/payment.js - Payment model
✅ controllers/paymentController.js - 7 methods
✅ routes/payments.js - Payment endpoints
✅ models/index.js - Payment associations
✅ routes/index.js - Added payment routes

📄 PAYMENT_GATEWAY.md - Full documentation
📄 PAYMENT_EXAMPLES.http - Test examples
```

## 💡 Common Tasks

### Get pending payments
```bash
GET /api/payments?status=pending
```

### Get succeeded payments
```bash
GET /api/payments?status=succeeded
```

### Get all payments for order
```bash
GET /api/payments/order/1
```

### Check if order is paid
```bash
GET /api/orders/1
# Check status field → "confirmed" = paid
```

## ⚠️ Important Notes

1. **Order Auto-Update**: Happens automatically when payment succeeds
2. **Multiple Payments**: Can create multiple for same order (retries allowed)
3. **Webhook**: Essential for real gateway integration
4. **Demo Gateway**: Perfect for development without real payments

## 🎯 Success Criteria

✅ Create order (pending status)
✅ Create payment (tracks amount)
✅ Approve payment (changes status)
✅ Order auto-updates to confirmed
✅ Payment records transaction

---

**Status:** ✅ Ready to Use

**Best Gateway for Development:** Demo
**Best Gateway for Production:** Midtrans (Indonesia) or Stripe (International)

Start testing with `/api/orders` → `/api/payments` → `/api/payments/approve` flow!
