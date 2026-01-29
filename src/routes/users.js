const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { verifyToken, checkAdmin } = require('../middleware/auth');

// Get current user's profile
router.get('/profile/me', verifyToken, userController.getProfile);

// Update current user's profile
router.put('/profile/me', verifyToken, userController.updateProfile);

// List all users (admin only)
router.get('/', verifyToken, checkAdmin, userController.list);

// Get public user info
router.get('/:id', userController.get);

// Delete current user's account
router.delete('/profile/me', verifyToken, userController.remove);

module.exports = router;
