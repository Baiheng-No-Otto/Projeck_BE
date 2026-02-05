const { Analytics, ProductAnalytics, StoreAnalytics, Product, Store, Order, OrderItem, User, sequelize } = require('../models');
const { Op } = require('sequelize');

// Track event
exports.trackEvent = async (req, res) => {
  try {
    const { eventType, productId, orderId, metadata } = req.body;
    const userId = req.user?.id || null;
    const ipAddress = req.ip || req.connection.remoteAddress;
    const userAgent = req.get('user-agent');

    if (!eventType) {
      return res.status(400).json({ error: 'Event type is required' });
    }

    const event = await Analytics.create({
      userId,
      productId: productId || null,
      orderId: orderId || null,
      eventType,
      metadata: metadata || null,
      ipAddress,
      userAgent,
    });

    // Update product analytics if productId is provided
    if (productId) {
      const product = await Product.findByPk(productId, { include: ['store'] });
      if (product) {
        const today = new Date().toISOString().split('T')[0];
        const [analyticsRecord] = await ProductAnalytics.findOrCreate({
          where: {
            productId,
            storeId: product.storeId,
            date: sequelize.where(
              sequelize.fn('DATE', sequelize.col('date')),
              Op.eq,
              today
            ),
          },
          defaults: {
            productId,
            storeId: product.storeId,
          },
        });

        if (eventType === 'view') {
          analyticsRecord.views += 1;
        } else if (eventType === 'add_to_cart' || eventType === 'purchase') {
          analyticsRecord.clicks += 1;
        }
        await analyticsRecord.save();
      }
    }

    res.status(201).json({
      success: true,
      message: 'Event tracked successfully',
      data: event,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get product analytics
exports.getProductAnalytics = async (req, res) => {
  try {
    const { productId } = req.params;
    const { startDate, endDate, groupBy } = req.query;

    // Verify product ownership if user is not admin
    const product = await Product.findByPk(productId, { include: ['store'] });
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    if (req.user.id !== product.store.userId && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    let whereClause = { productId };

    if (startDate || endDate) {
      whereClause.createdAt = {};
      if (startDate) whereClause.createdAt[Op.gte] = new Date(startDate);
      if (endDate) whereClause.createdAt[Op.lte] = new Date(endDate);
    }

    const analytics = await Analytics.findAll({
      where: whereClause,
      order: [['createdAt', 'DESC']],
    });

    const summary = await Analytics.findAll({
      where: { productId, ...whereClause },
      attributes: [
        'eventType',
        [sequelize.fn('COUNT', sequelize.col('id')), 'count'],
      ],
      group: ['eventType'],
      raw: true,
    });

    const productAnalytics = await ProductAnalytics.findAll({
      where: { productId },
      order: [['date', 'DESC']],
    });

    res.json({
      success: true,
      data: {
        events: analytics,
        summary,
        dailyAnalytics: productAnalytics,
        totals: {
          totalEvents: analytics.length,
          views: analytics.filter(a => a.eventType === 'view').length,
          clicks: analytics.filter(a => a.eventType === 'add_to_cart').length,
          purchases: analytics.filter(a => a.eventType === 'purchase').length,
        },
      },
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get store analytics
exports.getStoreAnalytics = async (req, res) => {
  try {
    const { storeId } = req.params;
    const { startDate, endDate } = req.query;

    // Verify store ownership
    const store = await Store.findByPk(storeId);
    if (!store) {
      return res.status(404).json({ error: 'Store not found' });
    }

    if (req.user.id !== store.userId && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    let dateFilter = {};
    if (startDate || endDate) {
      dateFilter.createdAt = {};
      if (startDate) dateFilter.createdAt[Op.gte] = new Date(startDate);
      if (endDate) dateFilter.createdAt[Op.lte] = new Date(endDate);
    }

    // Get total orders and revenue
    const orders = await Order.findAll({
      include: [
        {
          model: OrderItem,
          as: 'items',
          include: [
            {
              model: Product,
              as: 'product',
              where: { storeId },
            },
          ],
        },
      ],
      ...dateFilter,
    });

    const totalOrders = orders.length;
    const totalRevenue = orders.reduce((sum, order) => {
      const orderRevenue = order.items.reduce((itemSum, item) => {
        return itemSum + (parseFloat(item.price) * item.quantity);
      }, 0);
      return sum + orderRevenue;
    }, 0);

    // Get analytics summary
    const eventSummary = await Analytics.findAll({
      where: { storeId, ...dateFilter },
      attributes: [
        'eventType',
        [sequelize.fn('COUNT', sequelize.col('id')), 'count'],
      ],
      group: ['eventType'],
      raw: true,
    });

    // Get daily analytics
    const dailyAnalytics = await StoreAnalytics.findAll({
      where: { storeId },
      order: [['date', 'DESC']],
      limit: 30,
    });

    const totalVisitors = await Analytics.count({
      distinct: true,
      col: 'userId',
      where: { storeId, ...dateFilter },
    });

    res.json({
      success: true,
      data: {
        storeId,
        summary: {
          totalOrders,
          totalRevenue: parseFloat(totalRevenue.toFixed(2)),
          totalVisitors,
          averageOrderValue: totalOrders > 0 ? parseFloat((totalRevenue / totalOrders).toFixed(2)) : 0,
        },
        eventSummary,
        dailyAnalytics,
      },
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get all analytics events
exports.getAllAnalytics = async (req, res) => {
  try {
    const { eventType, userId, storeId, startDate, endDate, limit = 100, offset = 0 } = req.query;

    // Verify authorization
    if (!req.user.role !== 'admin' && userId && req.user.id !== parseInt(userId)) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    let whereClause = {};

    if (eventType) whereClause.eventType = eventType;
    if (userId) whereClause.userId = parseInt(userId);
    if (storeId) whereClause.storeId = parseInt(storeId);

    if (startDate || endDate) {
      whereClause.createdAt = {};
      if (startDate) whereClause.createdAt[Op.gte] = new Date(startDate);
      if (endDate) whereClause.createdAt[Op.lte] = new Date(endDate);
    }

    const { count, rows } = await Analytics.findAndCountAll({
      where: whereClause,
      include: [
        { model: Product, as: 'product' },
        { model: Store, as: 'store' },
        { model: User, as: 'user' },
      ],
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset),
    });

    res.json({
      success: true,
      data: rows,
      pagination: {
        total: count,
        limit: parseInt(limit),
        offset: parseInt(offset),
        pages: Math.ceil(count / limit),
      },
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Delete old analytics (cleanup)
exports.deleteOldAnalytics = async (req, res) => {
  try {
    const { daysOld = 90 } = req.body;

    if (req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Only admin can delete analytics' });
    }

    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - daysOld);

    const deleted = await Analytics.destroy({
      where: {
        createdAt: {
          [Op.lt]: cutoffDate,
        },
      },
    });

    res.json({
      success: true,
      message: `Deleted ${deleted} old analytics records`,
      deletedRecords: deleted,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
