# Transaction API Documentation

Complete REST API documentation for payment transaction management.

## Overview

Transaction API provides comprehensive tracking and management of all payment transactions in the e-commerce system. It records transaction details, status changes, and integrates with the order management system for automatic status updates.

## Base URL

```
http://localhost:3000/api/transactions
```

## Authentication

All endpoints require JWT authentication in the Authorization header:

```
Authorization: Bearer YOUR_JWT_TOKEN
```

## Endpoints

### 1. Create Transaction

Create a new payment transaction record.

**Endpoint:**
```
POST /api/transactions
```

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "orderId": 123,
  "amount": 200000,
  "gateway": "demo",
  "method": "credit_card",
  "type": "payment",
  "metadata": {
    "cardLastDigits": "4242",
    "cardBrand": "Visa"
  },
  "notes": "Order completed"
}
```

**Parameters:**
- `orderId` (integer, required) - Order ID for this transaction
- `amount` (decimal, optional) - Transaction amount (defaults to order total)
- `gateway` (string, optional) - Payment gateway: demo, midtrans, stripe, paypal, manual
- `method` (string, required) - Payment method: credit_card, debit_card, bank_transfer, e_wallet, cash
- `type` (string, optional) - Transaction type: payment, refund, adjustment, chargeback
- `metadata` (object, optional) - Additional metadata
- `notes` (string, optional) - Internal notes

**Response (201 Created):**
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
    "currency": "IDR",
    "gateway": "demo",
    "method": "credit_card",
    "status": "pending",
    "type": "payment",
    "transactionId": null,
    "referenceNumber": null,
    "failureReason": null,
    "metadata": { "cardLastDigits": "4242" },
    "ipAddress": "127.0.0.1",
    "userAgent": "Mozilla/5.0...",
    "processedAt": null,
    "settledAt": null,
    "notes": "Order completed",
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  },
  "message": "Transaction created successfully"
}
```

---

### 2. Get User Transactions

Retrieve all transactions for the authenticated user with pagination and filtering.

**Endpoint:**
```
GET /api/transactions/user/history
```

**Query Parameters:**
- `page` (integer, optional) - Page number (default: 1)
- `limit` (integer, optional) - Items per page (default: 10)
- `status` (string, optional) - Filter by status
- `gateway` (string, optional) - Filter by gateway

**Example:**
```
GET /api/transactions/user/history?page=1&limit=10&status=succeeded&gateway=demo
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "transactions": [
      {
        "id": 1,
        "transactionNumber": "TRX_20260205_00001",
        "orderId": 123,
        "userId": 5,
        "amount": "200000.00",
        "gateway": "demo",
        "method": "credit_card",
        "status": "succeeded",
        "processedAt": "2024-01-15T10:35:00Z",
        "settledAt": "2024-01-15T10:35:00Z",
        "order": {
          "id": 123,
          "status": "confirmed",
          "total": 200000
        },
        "createdAt": "2024-01-15T10:30:00Z"
      }
    ],
    "pagination": {
      "total": 25,
      "pages": 3,
      "currentPage": 1,
      "perPage": 10
    }
  },
  "message": "User transactions retrieved"
}
```

---

### 3. Get All Transactions (Admin)

Retrieve all system transactions. **Admin only**.

**Endpoint:**
```
GET /api/transactions/admin/all
```

**Query Parameters:**
- `page` (integer, optional) - Page number (default: 1)
- `limit` (integer, optional) - Items per page (default: 10)
- `status` (string, optional) - Filter by status
- `gateway` (string, optional) - Filter by gateway
- `userId` (integer, optional) - Filter by user ID
- `orderId` (integer, optional) - Filter by order ID

**Example:**
```
GET /api/transactions/admin/all?page=1&limit=20&status=failed
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "transactions": [ /* ... */ ],
    "pagination": { /* ... */ }
  },
  "message": "Transactions retrieved"
}
```

---

### 4. Get Transaction Details

Get detailed information about a specific transaction.

**Endpoint:**
```
GET /api/transactions/:id
```

**Parameters:**
- `id` (integer) - Transaction ID

**Example:**
```
GET /api/transactions/1
```

**Response (200 OK):**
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
    "currency": "IDR",
    "gateway": "demo",
    "method": "credit_card",
    "status": "succeeded",
    "type": "payment",
    "transactionId": "TXN_DEMO_2024001",
    "referenceNumber": null,
    "metadata": {},
    "ipAddress": "127.0.0.1",
    "userAgent": "Mozilla/5.0...",
    "processedAt": "2024-01-15T10:35:00Z",
    "settledAt": "2024-01-15T10:35:00Z",
    "user": {
      "id": 5,
      "name": "John Doe",
      "email": "john@example.com"
    },
    "order": {
      "id": 123,
      "status": "confirmed",
      "total": 200000
    },
    "store": {
      "id": 2,
      "name": "My Store"
    },
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:35:00Z"
  },
  "message": "Transaction retrieved"
}
```

---

### 5. Get Transaction by Number

Get transaction using unique transaction number.

**Endpoint:**
```
GET /api/transactions/number/:transactionNumber
```

**Parameters:**
- `transactionNumber` (string) - Transaction number (e.g., TRX_20260205_00001)

**Example:**
```
GET /api/transactions/number/TRX_20260205_00001
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": { /* transaction object */ },
  "message": "Transaction retrieved"
}
```

---

### 6. Get Order Transactions

Get all transactions for a specific order.

**Endpoint:**
```
GET /api/transactions/order/:orderId
```

**Parameters:**
- `orderId` (integer) - Order ID

**Example:**
```
GET /api/transactions/order/123
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "transactionNumber": "TRX_20260205_00001",
      "amount": "200000.00",
      "status": "succeeded",
      "gateway": "demo",
      "method": "credit_card",
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ],
  "message": "Order transactions retrieved"
}
```

---

### 7. Update Transaction Status

Update transaction status and process payment. **Admin only**.

**Endpoint:**
```
PATCH /api/transactions/:id/status
```

**Parameters:**
- `id` (integer) - Transaction ID

**Request Body:**
```json
{
  "status": "succeeded",
  "transactionId": "TXN_GATEWAY_2024001",
  "referenceNumber": "REF_BANK_123456",
  "failureReason": null,
  "notes": "Payment confirmed by bank"
}
```

**Status Values:**
- `pending` - Initial status
- `processing` - Payment being processed
- `succeeded` - Payment successful (auto-updates order to "confirmed")
- `failed` - Payment failed
- `cancelled` - Payment cancelled

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "transactionNumber": "TRX_20260205_00001",
    "status": "succeeded",
    "transactionId": "TXN_GATEWAY_2024001",
    "processedAt": "2024-01-15T10:35:00Z",
    "settledAt": "2024-01-15T10:35:00Z",
    "order": {
      "id": 123,
      "status": "confirmed"
    }
  },
  "message": "Transaction status updated"
}
```

**Auto-Updates:**
- When status = `succeeded` → Order status changes to `confirmed`
- When status = `failed` or `cancelled` → Order status changes to `cancelled`

---

### 8. Get Transaction Statistics

Get transaction statistics and performance metrics.

**Endpoint:**
```
GET /api/transactions/user/statistics
```

**Query Parameters:**
- `startDate` (string, optional) - Start date (ISO format)
- `endDate` (string, optional) - End date (ISO format)
- `gateway` (string, optional) - Filter by gateway
- `status` (string, optional) - Filter by status

**Example:**
```
GET /api/transactions/user/statistics?startDate=2024-01-01&endDate=2024-01-31
```

**Response (200 OK):**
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
    },
    "byMethod": {
      "credit_card": 25,
      "debit_card": 10,
      "bank_transfer": 5,
      "e_wallet": 4,
      "cash": 1
    }
  },
  "message": "Transaction statistics retrieved"
}
```

---

### 9. Delete Transaction (Admin)

Delete a pending transaction. **Admin only**. Can only delete transactions with "pending" status.

**Endpoint:**
```
DELETE /api/transactions/:id
```

**Parameters:**
- `id` (integer) - Transaction ID

**Example:**
```
DELETE /api/transactions/1
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": null,
  "message": "Transaction deleted"
}
```

**Error Response (400 Bad Request):**
```json
{
  "success": false,
  "message": "Can only delete pending transactions",
  "code": "INVALID_STATUS"
}
```

---

## Transaction Status Flow

```
Created with status "pending"
        ↓
    [Processing happens]
        ↓
    succeeded ← Recommended auto-update order to "confirmed"
    failed
    cancelled
```

**Auto-Update Logic:**
- **succeeded** → Order.status = "confirmed"
- **failed** or **cancelled** → Order.status = "cancelled"

---

## Transaction Number Format

Transactions receive auto-generated unique numbers:

```
TRX_YYYYMMDD_XXXXX

Example: TRX_20260205_00001

- TRX_ = prefix
- YYYYMMDD = date created (20260205 = Feb 5, 2026)
- XXXXX = sequence number (auto-increments per day)
```

---

## Payment Methods Reference

| Method | Description | Gateway Support |
|--------|-------------|-----------------|
| `credit_card` | Visa, Mastercard, Amex | All |
| `debit_card` | Bank debit cards | Demo, Midtrans, Manual |
| `bank_transfer` | ATM, online banking | Demo, Midtrans, Manual |
| `e_wallet` | GCash, OVO, Gopay, etc | Midtrans, Stripe |
| `cash` | Cash on delivery | Manual, Demo |

---

## Payment Gateways

| Gateway | Purpose | Status |
|---------|---------|--------|
| `demo` | Development & testing | Ready |
| `midtrans` | Indonesia payments | Configurable |
| `stripe` | International payments | Configurable |
| `paypal` | Global payments | Configurable |
| `manual` | Manual approval | Ready |

---

## Error Handling

All errors follow this format:

```json
{
  "success": false,
  "message": "Error description",
  "code": "ERROR_CODE",
  "statusCode": 400
}
```

### Common Errors

| Status | Code | Message |
|--------|------|---------|
| 400 | VALIDATION_ERROR | Validation failed |
| 403 | FORBIDDEN | Admin access required / Unauthorized access |
| 404 | NOT_FOUND | Transaction/Order not found |
| 500 | SERVER_ERROR | Internal server error |

---

## Best Practices

1. **Always verify transaction ownership** before accessing user transactions
2. **Use transaction numbers** for customer service inquiries
3. **Monitor transaction statistics** regularly for business insights
4. **Set retry logic** for failed payments
5. **Log webhook responses** from payment gateways
6. **Implement reconciliation** between transactions and payments daily

---

## Integration with Payment System

Transactions work seamlessly with the Payment API:

1. **Create Payment** → Payment record created with status "pending"
2. **Create Transaction** → Transaction record created for tracking
3. **Update Transaction Status** → Updates payment and order status
4. **Order Auto-Confirms** → When transaction succeeds

---

## Example Workflow

```javascript
// 1. User places order
POST /api/orders
→ Order created with status "pending"

// 2. Create payment
POST /api/payments
→ Payment created with status "pending"

// 3. Create transaction
POST /api/transactions
→ Transaction created with status "pending"

// 4. User completes payment (gateway callback)
PATCH /api/transactions/:id/status
{ status: "succeeded" }
→ Transaction updates to "succeeded"
→ Order auto-updates to "confirmed"
→ Payment also updates to "succeeded"

// 5. Admin processes order
PATCH /api/orders/:id/status
{ status: "processing" }
→ Order status changes to "processing"

// 6. Query transaction history
GET /api/transactions/user/history
→ Shows all user transactions with pagination
```

---

## Last Updated

February 5, 2026
