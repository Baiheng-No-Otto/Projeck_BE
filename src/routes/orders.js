const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { verifyToken, checkAdmin } = require('../middleware/auth');

// Create order (user must be authenticated)
router.post('/', verifyToken, orderController.create);

// Get all orders (user sees own, admin sees all)
router.get('/', verifyToken, orderController.list);

// Get single order (user can only see their own)
router.get('/:id', verifyToken, orderController.get);

// Update order status (admin only)
router.patch('/:id/status', verifyToken, checkAdmin, orderController.updateStatus);

// Get product logs for order
router.get('/:orderId/logs', verifyToken, orderController.getOrderLogs);

module.exports = router;
