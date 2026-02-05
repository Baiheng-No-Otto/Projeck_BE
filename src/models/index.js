const sequelize = require('../config/database');
const { DataTypes } = require('sequelize');

const User = require('./user')(sequelize, DataTypes);
const Category = require('./category')(sequelize, DataTypes);
const Product = require('./product')(sequelize, DataTypes);
const ProductVariant = require('./productVariant')(sequelize, DataTypes);
const Order = require('./order')(sequelize, DataTypes);
const OrderItem = require('./orderItem')(sequelize, DataTypes);
const Store = require('./store')(sequelize, DataTypes);
const Review = require('./review')(sequelize, DataTypes);
const ProductLog = require('./productLog')(sequelize, DataTypes);
const Address = require('./address')(sequelize, DataTypes);
const Analytics = require('./analytics')(sequelize, DataTypes);
const ProductAnalytics = require('./productAnalytics')(sequelize, DataTypes);
const StoreAnalytics = require('./storeAnalytics')(sequelize, DataTypes);
const Payment = require('./payment')(sequelize, DataTypes);
const Transaction = require('./transaction')(sequelize, DataTypes);

// User Associations
User.hasOne(Store, { foreignKey: 'userId', as: 'store', onDelete: 'CASCADE' });
Store.belongsTo(User, { foreignKey: 'userId', as: 'user' });

User.hasMany(Order, { foreignKey: 'userId', as: 'orders', onDelete: 'CASCADE' });
Order.belongsTo(User, { foreignKey: 'userId', as: 'user' });

User.hasMany(Review, { foreignKey: 'userId', as: 'reviews', onDelete: 'CASCADE' });
Review.belongsTo(User, { foreignKey: 'userId', as: 'user' });

// Address Associations
User.hasMany(Address, { foreignKey: 'userId', as: 'addresses', onDelete: 'CASCADE' });
Address.belongsTo(User, { foreignKey: 'userId', as: 'user' });

// Store Associations
Store.hasMany(Product, { foreignKey: 'storeId', as: 'products', onDelete: 'CASCADE' });
Product.belongsTo(Store, { foreignKey: 'storeId', as: 'store' });

// Category Associations
Category.hasMany(Product, { foreignKey: 'categoryId', as: 'products', onDelete: 'SET NULL' });
Product.belongsTo(Category, { foreignKey: 'categoryId', as: 'category' });

// Product Associations
Product.hasMany(OrderItem, { foreignKey: 'productId', as: 'orderItems', onDelete: 'CASCADE' });
OrderItem.belongsTo(Product, { foreignKey: 'productId', as: 'product' });

Product.hasMany(Review, { foreignKey: 'productId', as: 'reviews', onDelete: 'CASCADE' });
Review.belongsTo(Product, { foreignKey: 'productId', as: 'product' });

Product.hasMany(ProductLog, { foreignKey: 'productId', as: 'logs', onDelete: 'CASCADE' });
ProductLog.belongsTo(Product, { foreignKey: 'productId', as: 'product' });

// Product Variant Associations
Product.hasMany(ProductVariant, { foreignKey: 'productId', as: 'variants', onDelete: 'CASCADE' });
ProductVariant.belongsTo(Product, { foreignKey: 'productId', as: 'product' });

// Order Associations
Order.hasMany(OrderItem, { foreignKey: 'orderId', as: 'items', onDelete: 'CASCADE' });
OrderItem.belongsTo(Order, { foreignKey: 'orderId', as: 'order' });

Order.hasMany(ProductLog, { foreignKey: 'orderId', as: 'logs', onDelete: 'CASCADE' });
ProductLog.belongsTo(Order, { foreignKey: 'orderId', as: 'order' });

// Analytics Associations
Analytics.belongsTo(User, { foreignKey: 'userId', as: 'user' });
User.hasMany(Analytics, { foreignKey: 'userId', as: 'analytics' });

Analytics.belongsTo(Store, { foreignKey: 'storeId', as: 'store' });
Store.hasMany(Analytics, { foreignKey: 'storeId', as: 'analytics' });

Analytics.belongsTo(Product, { foreignKey: 'productId', as: 'product' });
Product.hasMany(Analytics, { foreignKey: 'productId', as: 'analytics' });

ProductAnalytics.belongsTo(Product, { foreignKey: 'productId', as: 'product' });
Product.hasMany(ProductAnalytics, { foreignKey: 'productId', as: 'productAnalytics' });

ProductAnalytics.belongsTo(Store, { foreignKey: 'storeId', as: 'store' });
Store.hasMany(ProductAnalytics, { foreignKey: 'storeId', as: 'productAnalytics' });

StoreAnalytics.belongsTo(Store, { foreignKey: 'storeId', as: 'store' });
Store.hasMany(StoreAnalytics, { foreignKey: 'storeId', as: 'storeAnalytics' });

// Payment Associations
Payment.belongsTo(Order, { foreignKey: 'orderId', as: 'order' });
Order.hasMany(Payment, { foreignKey: 'orderId', as: 'payments' });

Payment.belongsTo(User, { foreignKey: 'userId', as: 'user' });
User.hasMany(Payment, { foreignKey: 'userId', as: 'payments' });

// Transaction Associations
Transaction.belongsTo(Order, { foreignKey: 'orderId', as: 'order' });
Order.hasMany(Transaction, { foreignKey: 'orderId', as: 'transactions' });

Transaction.belongsTo(User, { foreignKey: 'userId', as: 'user' });
User.hasMany(Transaction, { foreignKey: 'userId', as: 'transactions' });

Transaction.belongsTo(Store, { foreignKey: 'storeId', as: 'store' });
Store.hasMany(Transaction, { foreignKey: 'storeId', as: 'transactions' });

module.exports = {
  sequelize,
  User,
  Category,
  Product,
  Address,
  Order,
  OrderItem,
  Store,
  Review,
  ProductLog,
  ProductVariant,
  Analytics,
  ProductAnalytics,
  StoreAnalytics,
  Payment,
  Transaction,
};
