/**
 * Analytics Utility Functions
 * Helper functions untuk analytics operations
 */

const { Analytics, ProductAnalytics, StoreAnalytics, Product, Store, sequelize } = require('../models');
const { Op } = require('sequelize');

/**
 * Calculate conversion rate
 * @param {number} views - Total views
 * @param {number} purchases - Total purchases
 * @returns {number} Conversion rate percentage
 */
exports.calculateConversionRate = (views, purchases) => {
  if (views === 0) return 0;
  return ((purchases / views) * 100).toFixed(2);
};

/**
 * Get product performance summary
 * @param {number} productId - Product ID
 * @param {Date} startDate - Start date
 * @param {Date} endDate - End date
 * @returns {Object} Performance summary
 */
exports.getProductPerformance = async (productId, startDate, endDate) => {
  try {
    const whereClause = {
      productId,
      createdAt: {
        [Op.gte]: startDate,
        [Op.lte]: endDate
      }
    };

    const analytics = await Analytics.findAll({ where: whereClause });

    const summary = {
      totalViews: analytics.filter(a => a.eventType === 'view').length,
      totalClicks: analytics.filter(a => a.eventType === 'add_to_cart').length,
      totalPurchases: analytics.filter(a => a.eventType === 'purchase').length,
      totalReviews: analytics.filter(a => a.eventType === 'review').length,
      totalFavorites: analytics.filter(a => a.eventType === 'favorite').length,
    };

    summary.conversionRate = this.calculateConversionRate(
      summary.totalViews,
      summary.totalPurchases
    );
    summary.clickThroughRate = summary.totalViews > 0 
      ? ((summary.totalClicks / summary.totalViews) * 100).toFixed(2)
      : 0;

    return summary;
  } catch (err) {
    throw new Error(`Failed to get product performance: ${err.message}`);
  }
};

/**
 * Get store performance summary
 * @param {number} storeId - Store ID
 * @param {Date} startDate - Start date
 * @param {Date} endDate - End date
 * @returns {Object} Performance summary
 */
exports.getStorePerformance = async (storeId, startDate, endDate) => {
  try {
    const whereClause = {
      storeId,
      createdAt: {
        [Op.gte]: startDate,
        [Op.lte]: endDate
      }
    };

    const analytics = await Analytics.findAll({ where: whereClause });

    const uniqueVisitors = new Set(analytics.map(a => a.userId || a.ipAddress)).size;

    const summary = {
      totalEvents: analytics.length,
      uniqueVisitors,
      totalViews: analytics.filter(a => a.eventType === 'view').length,
      totalClicks: analytics.filter(a => a.eventType === 'add_to_cart').length,
      totalPurchases: analytics.filter(a => a.eventType === 'purchase').length,
      totalReviews: analytics.filter(a => a.eventType === 'review').length,
    };

    return summary;
  } catch (err) {
    throw new Error(`Failed to get store performance: ${err.message}`);
  }
};

/**
 * Get top products by views
 * @param {number} storeId - Store ID
 * @param {number} limit - Number of products
 * @param {Date} startDate - Start date
 * @param {Date} endDate - End date
 * @returns {Array} Top products
 */
exports.getTopProductsByViews = async (storeId, limit = 10, startDate, endDate) => {
  try {
    const whereClause = {
      eventType: 'view',
      storeId,
      createdAt: {
        [Op.gte]: startDate,
        [Op.lte]: endDate
      }
    };

    const topProducts = await Analytics.findAll({
      where: whereClause,
      attributes: [
        'productId',
        [sequelize.fn('COUNT', sequelize.col('id')), 'viewCount']
      ],
      group: ['productId'],
      order: [[sequelize.literal('viewCount'), 'DESC']],
      limit,
      subQuery: false,
      include: [
        {
          model: Product,
          as: 'product',
          attributes: ['id', 'name', 'price']
        }
      ],
      raw: true
    });

    return topProducts;
  } catch (err) {
    throw new Error(`Failed to get top products: ${err.message}`);
  }
};

/**
 * Get top products by purchases
 * @param {number} storeId - Store ID
 * @param {number} limit - Number of products
 * @param {Date} startDate - Start date
 * @param {Date} endDate - End date
 * @returns {Array} Top products
 */
exports.getTopProductsByPurchases = async (storeId, limit = 10, startDate, endDate) => {
  try {
    const whereClause = {
      eventType: 'purchase',
      storeId,
      createdAt: {
        [Op.gte]: startDate,
        [Op.lte]: endDate
      }
    };

    const topProducts = await Analytics.findAll({
      where: whereClause,
      attributes: [
        'productId',
        [sequelize.fn('COUNT', sequelize.col('id')), 'purchaseCount']
      ],
      group: ['productId'],
      order: [[sequelize.literal('purchaseCount'), 'DESC']],
      limit,
      subQuery: false,
      include: [
        {
          model: Product,
          as: 'product',
          attributes: ['id', 'name', 'price']
        }
      ],
      raw: true
    });

    return topProducts;
  } catch (err) {
    throw new Error(`Failed to get top products by purchases: ${err.message}`);
  }
};

/**
 * Get analytics by date range
 * @param {number} storeId - Store ID
 * @param {Date} startDate - Start date
 * @param {Date} endDate - End date
 * @returns {Array} Daily analytics
 */
exports.getAnalyticsByDateRange = async (storeId, startDate, endDate) => {
  try {
    const dailyAnalytics = await Analytics.findAll({
      where: {
        storeId,
        createdAt: {
          [Op.gte]: startDate,
          [Op.lte]: endDate
        }
      },
      attributes: [
        [sequelize.fn('DATE', sequelize.col('createdAt')), 'date'],
        'eventType',
        [sequelize.fn('COUNT', sequelize.col('id')), 'count']
      ],
      group: [sequelize.fn('DATE', sequelize.col('createdAt')), 'eventType'],
      order: [[sequelize.fn('DATE', sequelize.col('createdAt')), 'DESC']],
      raw: true
    });

    return dailyAnalytics;
  } catch (err) {
    throw new Error(`Failed to get analytics by date range: ${err.message}`);
  }
};

/**
 * Get visitor trend
 * @param {number} storeId - Store ID
 * @param {number} days - Number of days
 * @returns {Array} Visitor trend data
 */
exports.getVisitorTrend = async (storeId, days = 30) => {
  try {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const trend = await Analytics.findAll({
      where: {
        storeId,
        createdAt: {
          [Op.gte]: startDate
        }
      },
      attributes: [
        [sequelize.fn('DATE', sequelize.col('createdAt')), 'date'],
        [sequelize.fn('COUNT', sequelize.fn('DISTINCT', sequelize.col('userId'))), 'uniqueVisitors'],
        [sequelize.fn('COUNT', sequelize.col('id')), 'totalEvents']
      ],
      group: [sequelize.fn('DATE', sequelize.col('createdAt'))],
      order: [[sequelize.fn('DATE', sequelize.col('createdAt')), 'ASC']],
      raw: true
    });

    return trend;
  } catch (err) {
    throw new Error(`Failed to get visitor trend: ${err.message}`);
  }
};

/**
 * Update product daily analytics
 * @param {number} productId - Product ID
 * @param {number} storeId - Store ID
 */
exports.updateProductDailyAnalytics = async (productId, storeId) => {
  try {
    const today = new Date().toISOString().split('T')[0];

    const events = await Analytics.findAll({
      where: {
        productId,
        createdAt: {
          [Op.gte]: new Date(today),
          [Op.lt]: new Date(new Date(today).getTime() + 24 * 60 * 60 * 1000)
        }
      }
    });

    const views = events.filter(e => e.eventType === 'view').length;
    const clicks = events.filter(e => e.eventType === 'add_to_cart').length;
    const purchases = events.filter(e => e.eventType === 'purchase').length;

    await ProductAnalytics.update(
      {
        views,
        clicks,
        purchases
      },
      {
        where: {
          productId,
          storeId,
          date: sequelize.where(
            sequelize.fn('DATE', sequelize.col('date')),
            Op.eq,
            today
          )
        }
      }
    );
  } catch (err) {
    throw new Error(`Failed to update product analytics: ${err.message}`);
  }
};

/**
 * Update store daily analytics
 * @param {number} storeId - Store ID
 */
exports.updateStoreDailyAnalytics = async (storeId) => {
  try {
    const today = new Date().toISOString().split('T')[0];

    const analytics = await this.getStorePerformance(
      storeId,
      new Date(today),
      new Date(new Date(today).getTime() + 24 * 60 * 60 * 1000)
    );

    await StoreAnalytics.update(
      {
        totalVisitors: analytics.uniqueVisitors,
        totalOrders: analytics.totalPurchases
      },
      {
        where: {
          storeId,
          date: sequelize.where(
            sequelize.fn('DATE', sequelize.col('date')),
            Op.eq,
            today
          )
        }
      }
    );
  } catch (err) {
    throw new Error(`Failed to update store analytics: ${err.message}`);
  }
};

/**
 * Export analytics to CSV format
 * @param {Array} data - Data to export
 * @returns {string} CSV string
 */
exports.exportToCSV = (data) => {
  if (!data || data.length === 0) {
    return '';
  }

  const headers = Object.keys(data[0]);
  const csv = [
    headers.join(','),
    ...data.map(row => 
      headers.map(header => {
        const value = row[header];
        if (typeof value === 'string' && value.includes(',')) {
          return `"${value}"`;
        }
        return value;
      }).join(',')
    )
  ];

  return csv.join('\n');
};

module.exports = exports;
