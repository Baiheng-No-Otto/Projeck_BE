const express = require('express');
const storeController = require('../controllers/storeController');
const { verifyToken } = require('../middleware/auth');

const router = express.Router();

// Get current user's store
router.get('/my-store', verifyToken, storeController.getMyStore);

// Update current user's store
router.put('/my-store', verifyToken, storeController.updateMyStore);

// Get store by ID
router.get('/:storeId', storeController.getStore);

// Get all stores with pagination
router.get('/', storeController.getAllStores);

module.exports = router;
