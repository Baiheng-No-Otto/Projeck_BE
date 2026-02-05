const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analyticsController');
const auth = require('../middleware/auth');

// Track analytics event (public or authenticated)
router.post('/track', auth.optional, analyticsController.trackEvent);

// Get product analytics (product owner or admin)
router.get('/products/:productId', auth.required, analyticsController.getProductAnalytics);

// Get store analytics (store owner or admin)
router.get('/stores/:storeId', auth.required, analyticsController.getStoreAnalytics);

// Get all analytics (admin only)
router.get('/', auth.required, analyticsController.getAllAnalytics);

// Delete old analytics (admin only)
router.delete('/cleanup', auth.required, analyticsController.deleteOldAnalytics);

module.exports = router;
