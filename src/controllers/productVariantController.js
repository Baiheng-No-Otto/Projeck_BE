const { ProductVariant, Product } = require('../models');

// Get all variants for a product
exports.getProductVariants = async (req, res) => {
  try {
    const { productId } = req.params;
    const { page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    // Check if product exists
    const product = await Product.findByPk(productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    const { count, rows } = await ProductVariant.findAndCountAll({
      where: { productId: parseInt(productId) },
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['createdAt', 'DESC']],
    });

    res.json({
      success: true,
      data: rows,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(count / limit),
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get single variant
exports.getVariant = async (req, res) => {
  try {
    const { variantId } = req.params;

    const variant = await ProductVariant.findByPk(variantId, {
      include: [{ model: Product, as: 'product' }],
    });

    if (!variant) {
      return res.status(404).json({ error: 'Variant not found' });
    }

    res.json({
      success: true,
      data: variant,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Create variant for product
exports.createVariant = async (req, res) => {
  try {
    const { productId } = req.params;
    const { name, sku, price, stock, attributes, image, isActive } = req.body;

    // Check if product exists
    const product = await Product.findByPk(productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Check if user owns the product (assuming store ownership)
    if (product.storeId !== req.user.id) {
      return res.status(403).json({ error: 'You can only add variants to your own products' });
    }

    if (!name) {
      return res.status(400).json({ error: 'Variant name is required' });
    }

    const variant = await ProductVariant.create({
      productId: parseInt(productId),
      name,
      sku: sku || null,
      price: price || null,
      stock: stock || 0,
      attributes: attributes || {},
      image: image || null,
      isActive: isActive !== undefined ? isActive : true,
    });

    res.status(201).json({
      success: true,
      message: 'Variant created successfully',
      data: variant,
    });
  } catch (err) {
    if (err.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ error: 'SKU already exists' });
    }
    res.status(500).json({ error: err.message });
  }
};

// Update variant
exports.updateVariant = async (req, res) => {
  try {
    const { variantId } = req.params;
    const { name, sku, price, stock, attributes, image, isActive } = req.body;

    const variant = await ProductVariant.findByPk(variantId, {
      include: [{ model: Product, as: 'product' }],
    });

    if (!variant) {
      return res.status(404).json({ error: 'Variant not found' });
    }

    // Check if user owns the product
    if (variant.product.storeId !== req.user.id) {
      return res.status(403).json({ error: 'You can only update variants of your own products' });
    }

    const updatedVariant = await variant.update({
      name: name || variant.name,
      sku: sku !== undefined ? sku : variant.sku,
      price: price !== undefined ? price : variant.price,
      stock: stock !== undefined ? stock : variant.stock,
      attributes: attributes !== undefined ? attributes : variant.attributes,
      image: image !== undefined ? image : variant.image,
      isActive: isActive !== undefined ? isActive : variant.isActive,
    });

    res.json({
      success: true,
      message: 'Variant updated successfully',
      data: updatedVariant,
    });
  } catch (err) {
    if (err.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ error: 'SKU already exists' });
    }
    res.status(500).json({ error: err.message });
  }
};

// Delete variant
exports.deleteVariant = async (req, res) => {
  try {
    const { variantId } = req.params;

    const variant = await ProductVariant.findByPk(variantId, {
      include: [{ model: Product, as: 'product' }],
    });

    if (!variant) {
      return res.status(404).json({ error: 'Variant not found' });
    }

    // Check if user owns the product
    if (variant.product.storeId !== req.user.id) {
      return res.status(403).json({ error: 'You can only delete variants of your own products' });
    }

    await variant.destroy();

    res.json({
      success: true,
      message: 'Variant deleted successfully',
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};