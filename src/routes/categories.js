const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categoryController');
const { verifyToken, checkAdmin } = require('../middleware/auth');

// Create category (admin only)
router.post('/', verifyToken, checkAdmin, categoryController.create);

// List categories with pagination and search
router.get('/', categoryController.list);

// Get single category
router.get('/:id', categoryController.get);

// Update category (admin only)
router.put('/:id', verifyToken, checkAdmin, categoryController.update);

// Delete category (admin only)
router.delete('/:id', verifyToken, checkAdmin, categoryController.remove);

module.exports = router;
