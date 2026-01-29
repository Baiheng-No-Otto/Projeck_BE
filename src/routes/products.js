const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { verifyToken } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Create product (requires auth and file upload)
router.post('/', verifyToken, upload.single('image'), productController.create);

// List products with filtering and pagination
router.get('/', productController.list);

// Get single product
router.get('/:id', productController.get);

// Update product (requires auth and file upload)
router.put('/:id', verifyToken, upload.single('image'), productController.update);

// Delete product (requires auth)
router.delete('/:id', verifyToken, productController.remove);

module.exports = router;
