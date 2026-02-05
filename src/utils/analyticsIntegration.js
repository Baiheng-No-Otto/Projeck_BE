/**
 * Analytics Integration Module
 * Helper untuk integrate analytics tracking di berbagai controller
 */

const { Analytics, ProductAnalytics } = require('../models');

/**
 * Middleware untuk auto-track product views
 * Gunakan di product GET routes
 */
exports.trackProductView = async (req, res, next) => {
  try {
    const { productId } = req.params || req.body;
    const userId = req.user?.id || null;
    const ipAddress = req.ip || req.connection.remoteAddress;
    const userAgent = req.get('user-agent');

    if (productId) {
      // Track event async (don't block response)
      setImmediate(async () => {
        try {
          await Analytics.create({
            userId,
            productId: parseInt(productId),
            eventType: 'view',
            ipAddress,
            userAgent,
          });
        } catch (err) {
          console.error('Error tracking product view:', err.message);
        }
      });
    }
    
    next();
  } catch (err) {
    // Don't fail if tracking fails
    console.error('Tracking middleware error:', err.message);
    next();
  }
};

/**
 * Middleware untuk auto-track store views
 * Gunakan di store GET routes
 */
exports.trackStoreView = async (req, res, next) => {
  try {
    const { storeId } = req.params || req.body;
    const userId = req.user?.id || null;
    const ipAddress = req.ip || req.connection.remoteAddress;
    const userAgent = req.get('user-agent');

    if (storeId) {
      setImmediate(async () => {
        try {
          await Analytics.create({
            userId,
            storeId: parseInt(storeId),
            eventType: 'view',
            ipAddress,
            userAgent,
          });
        } catch (err) {
          console.error('Error tracking store view:', err.message);
        }
      });
    }
    
    next();
  } catch (err) {
    console.error('Tracking middleware error:', err.message);
    next();
  }
};

/**
 * Track purchase event
 * Gunakan di order creation
 * @param {number} userId - User ID
 * @param {number} orderId - Order ID
 * @param {Array} orderItems - Items dalam order
 */
exports.trackPurchase = async (userId, orderId, orderItems = []) => {
  try {
    for (const item of orderItems) {
      if (item.productId) {
        await Analytics.create({
          userId,
          productId: item.productId,
          orderId,
          eventType: 'purchase',
          metadata: {
            quantity: item.quantity,
            price: item.price,
          },
        });
      }
    }
  } catch (err) {
    console.error('Error tracking purchase:', err.message);
  }
};

/**
 * Track review event
 * Gunakan di review creation
 * @param {number} userId - User ID
 * @param {number} productId - Product ID
 * @param {Object} reviewData - Review data (rating, comment, etc)
 */
exports.trackReview = async (userId, productId, reviewData = {}) => {
  try {
    await Analytics.create({
      userId,
      productId,
      eventType: 'review',
      metadata: {
        rating: reviewData.rating,
        comment: reviewData.comment,
      },
    });
  } catch (err) {
    console.error('Error tracking review:', err.message);
  }
};

/**
 * Track custom event
 * Gunakan untuk event custom apapun
 * @param {string} eventType - Type of event
 * @param {Object} data - Event data {userId, productId, storeId, orderId, metadata}
 */
exports.trackEvent = async (eventType, data = {}) => {
  try {
    const { userId, productId, storeId, orderId, metadata, ipAddress, userAgent } = data;
    
    await Analytics.create({
      userId: userId || null,
      productId: productId || null,
      storeId: storeId || null,
      orderId: orderId || null,
      eventType,
      metadata: metadata || null,
      ipAddress: ipAddress || null,
      userAgent: userAgent || null,
    });
  } catch (err) {
    console.error(`Error tracking ${eventType} event:`, err.message);
  }
};

/**
 * Batch track multiple events
 * @param {Array} events - Array of event objects
 */
exports.trackBatch = async (events = []) => {
  try {
    const validEvents = events.map(event => ({
      userId: event.userId || null,
      productId: event.productId || null,
      storeId: event.storeId || null,
      orderId: event.orderId || null,
      eventType: event.eventType,
      metadata: event.metadata || null,
      ipAddress: event.ipAddress || null,
      userAgent: event.userAgent || null,
    }));

    await Analytics.bulkCreate(validEvents);
  } catch (err) {
    console.error('Error batch tracking events:', err.message);
  }
};

/**
 * Export contoh integrasi di controllers
 */

/*
// ============================================
// CONTOH INTEGRASI DI PRODUCT CONTROLLER
// ============================================

const analytics = require('../utils/analyticsIntegration');

// Di method getProductById
exports.getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Track product view
    analytics.trackProductView({
      userId: req.user?.id,
      productId: id,
      ipAddress: req.ip,
      userAgent: req.get('user-agent'),
    });

    const product = await Product.findByPk(id);
    // ... rest of method
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// ============================================
// CONTOH INTEGRASI DI ORDER CONTROLLER
// ============================================

const analytics = require('../utils/analyticsIntegration');

// Di method createOrder
exports.createOrder = async (req, res) => {
  try {
    // ... create order logic
    
    const order = await Order.create({ ... });
    const orderItems = await OrderItem.findAll({ where: { orderId: order.id } });
    
    // Track purchase
    analytics.trackPurchase(req.user.id, order.id, orderItems);

    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// ============================================
// CONTOH INTEGRASI DI REVIEW CONTROLLER
// ============================================

const analytics = require('../utils/analyticsIntegration');

// Di method createReview
exports.createReview = async (req, res) => {
  try {
    const { productId, rating, comment } = req.body;
    
    const review = await Review.create({
      userId: req.user.id,
      productId,
      rating,
      comment,
    });

    // Track review
    analytics.trackReview(req.user.id, productId, { rating, comment });

    res.status(201).json(review);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// ============================================
// CONTOH MENGGUNAKAN MIDDLEWARE DI ROUTES
// ============================================

const analytics = require('../utils/analyticsIntegration');

// Di file routes/products.js
router.get('/:id', analytics.trackProductView, productController.getProductById);

// Di file routes/stores.js
router.get('/:id', analytics.trackStoreView, storeController.getStoreById);
*/

module.exports = exports;
