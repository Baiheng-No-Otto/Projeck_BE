/**
 * Setup script untuk initialize analytics tables
 * Run: node src/scripts/setup-analytics.js
 */

const { sequelize, Analytics, ProductAnalytics, StoreAnalytics } = require('../models');

const setupAnalytics = async () => {
  try {
    console.log('🔄 Synchronizing Analytics tables...');

    // Sync tables tanpa drop existing data
    await Analytics.sync({ alter: true });
    console.log('✅ Analytics table synced');

    await ProductAnalytics.sync({ alter: true });
    console.log('✅ ProductAnalytics table synced');

    await StoreAnalytics.sync({ alter: true });
    console.log('✅ StoreAnalytics table synced');

    console.log('\n📊 Analytics setup completed successfully!');
    console.log('\nYou can now use the following endpoints:');
    console.log('- POST /api/analytics/track - Track user events');
    console.log('- GET /api/analytics/products/:productId - Get product analytics');
    console.log('- GET /api/analytics/stores/:storeId - Get store analytics');
    console.log('- GET /api/analytics - Get all analytics (admin only)');
    console.log('- DELETE /api/analytics/cleanup - Delete old analytics (admin only)');

    process.exit(0);
  } catch (err) {
    console.error('❌ Setup failed:', err.message);
    process.exit(1);
  }
};

setupAnalytics();
