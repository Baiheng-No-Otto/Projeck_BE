const express = require('express');
const router = express.Router();

router.use('/auth', require('./auth'));
router.use('/products', require('./products'));
router.use('/categories', require('./categories'));
router.use('/users', require('./users'));
router.use('/orders', require('./orders'));
router.use('/stores', require('./stores'));
router.use('/reviews', require('./reviews'));

module.exports = router;
