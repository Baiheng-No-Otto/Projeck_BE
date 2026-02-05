/**
 * Database Setup Script
 * Run this to create an admin user for managing categories
 * Usage: node src/scripts/setup-admin.js
 */

const sequelize = require('../config/database');
const { User } = require('../models');
const dotenv = require('dotenv');

dotenv.config();

async function setupAdmin() {
  try {
    await sequelize.authenticate();
    console.log('Database connected');

    // Sync all models (use alter locally to apply schema changes)
    const syncOptions = process.env.NODE_ENV === 'production' ? {} : { alter: true };
    await sequelize.sync(syncOptions);
    console.log('Models synchronized');

    // Create default admin user if not exists
    const adminEmail = 'admin@ecommerce.com';
    const existingAdmin = await User.findOne({ where: { email: adminEmail } });

    if (existingAdmin) {
      console.log('Admin user already exists');
      return;
    }

    const admin = await User.create({
      name: 'Administrator',
      email: adminEmail,
      phone: '081234567894', // Changed to avoid conflict
      password: 'admin123456', // Change this!
      isAdmin: true,
    });

    console.log('✅ Admin user created successfully!');
    console.log('Email:', adminEmail);
    console.log('Password: admin123456 (CHANGE THIS!)');
    console.log('\nPlease change the admin password in production!');

  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  } finally {
    await sequelize.close();
  }
}

setupAdmin();
