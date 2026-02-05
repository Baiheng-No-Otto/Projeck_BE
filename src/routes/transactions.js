const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/auth');
const transactionController = require('../controllers/transactionController');

// Create transaction
router.post('/', verifyToken, transactionController.createTransaction);

// Get all transactions (admin)
router.get('/admin/all', verifyToken, transactionController.getAllTransactions);

// Get user transactions
router.get('/user/history', verifyToken, transactionController.getUserTransactions);

// Get transaction statistics
router.get('/user/statistics', verifyToken, transactionController.getStatistics);

// Get order transactions
router.get('/order/:orderId', verifyToken, transactionController.getOrderTransactions);

// Get transaction by transaction number
router.get('/number/:transactionNumber', verifyToken, transactionController.getByTransactionNumber);

// Get transaction by ID
router.get('/:id', verifyToken, transactionController.getTransaction);

// Update transaction status (admin)
router.patch('/:id/status', verifyToken, transactionController.updateTransactionStatus);

// Delete transaction (admin)
router.delete('/:id', verifyToken, transactionController.deleteTransaction);

module.exports = router;
