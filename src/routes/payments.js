const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const auth = require('../middleware/auth');

// Create payment for order
router.post('/', auth.required, paymentController.createPayment);

// Get user payments
router.get('/', auth.required, paymentController.getUserPayments);

// Get payment by ID
router.get('/:id', auth.required, paymentController.getPayment);

// Get order payments
router.get('/order/:orderId', auth.required, paymentController.getOrderPayment);

// Check payment status
router.get('/:id/status', auth.required, paymentController.checkStatus);

// Approve payment (Demo gateway)
router.get('/:id/approve', paymentController.approvePayment);

// Cancel payment
router.post('/:id/cancel', auth.required, paymentController.cancelPayment);

// Webhook (no auth required - gateway will call this)
router.post('/webhook', paymentController.handleWebhook);

// Admin endpoints
router.get('/admin/all', auth.required, paymentController.getAllPayments);

module.exports = router;
