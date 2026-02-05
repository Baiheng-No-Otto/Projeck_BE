const express = require('express');
const productVariantController = require('../controllers/productVariantController');
const { verifyToken } = require('../middleware/auth');

const router = express.Router();

// Get all variants for a product
router.get('/product/:productId', productVariantController.getProductVariants);

// Get single variant
router.get('/:variantId', productVariantController.getVariant);

// Create variant for product (authenticated)
router.post('/product/:productId', verifyToken, productVariantController.createVariant);

// Update variant (authenticated)
router.put('/:variantId', verifyToken, productVariantController.updateVariant);

// Delete variant (authenticated)
router.delete('/:variantId', verifyToken, productVariantController.deleteVariant);

module.exports = router;