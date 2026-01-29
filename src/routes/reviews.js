const express = require('express');
const reviewController = require('../controllers/reviewController');
const { verifyToken } = require('../middleware/auth');

const router = express.Router();

// Create review for product
router.post('/', verifyToken, reviewController.create);

// Get my reviews
router.get('/my-reviews', verifyToken, reviewController.getMyReviews);

// Get reviews for a product
router.get('/product/:productId', reviewController.getProductReviews);

// Update my review
router.put('/:reviewId', verifyToken, reviewController.update);

// Delete my review
router.delete('/:reviewId', verifyToken, reviewController.remove);

module.exports = router;
