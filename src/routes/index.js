const express = require('express');
const router = express.Router();

router.use('/auth', require('./auth'));
router.use('/products', require('./products'));
router.use('/product-variants', require('./productVariants'));
router.use('/categories', require('./categories'));
router.use('/users', require('./users'));
router.use('/orders', require('./orders'));
router.use('/stores', require('./stores'));
router.use('/addresses', require('./addresses'));
router.use('/reviews', require('./reviews'));
router.use('/analytics', require('./analytics'));
router.use('/payments', require('./payments'));
router.use('/transactions', require('./transactions'));

module.exports = router;
