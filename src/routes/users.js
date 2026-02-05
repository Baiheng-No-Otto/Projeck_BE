const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { verifyToken, checkAdmin } = require('../middleware/auth');

// Get current user's profile
router.get('/profile/me', verifyToken, userController.getProfile);

// Update current user's profile
router.put('/profile/me', verifyToken, userController.updateProfile);

// Get all users (public endpoint)
router.get('/all', userController.getAllUsers);

// List all users (admin only)
router.get('/', verifyToken, checkAdmin, userController.list);

// Get public user info
router.get('/:id', userController.get);

// Delete user by ID (admin only)
router.delete('/:id', verifyToken, checkAdmin, userController.deleteUser);

// Delete current user's account
router.delete('/profile/me', verifyToken, userController.remove);

module.exports = router;
