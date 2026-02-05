const express = require('express');
const router = express.Router();
const addressController = require('../controllers/addressController');
const { verifyToken } = require('../middleware/auth');

// All routes require authentication and operate on current user's addresses
router.post('/', verifyToken, addressController.create);
router.get('/', verifyToken, addressController.list);
router.get('/:id', verifyToken, addressController.get);
router.put('/:id', verifyToken, addressController.update);
router.delete('/:id', verifyToken, addressController.remove);

module.exports = router;
