const { Product, Category, Store, Review, sequelize } = require('../models');
const { Op } = require('sequelize');

// Create product (owner only)
exports.create = async (req, res) => {
  try {
    const { name, description, price, stock, categoryId } = req.body;

    if (!name || !price) {
      return res.status(400).json({ error: 'Name and price are required' });
    }

    // Get user's store
    const store = await Store.findOne({ where: { userId: req.user.id } });
    if (!store) {
      return res.status(400).json({ error: 'You must have a store to create products' });
    }

    // Handle file upload
    const image = req.file ? `/uploads/${req.file.filename}` : null;

    const product = await Product.create({
      name,
      description: description || null,
      price: parseFloat(price),
      stock: parseInt(stock) || 0,
      categoryId: categoryId ? parseInt(categoryId) : null,
      storeId: store.id,
      image,
    });

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      data: product,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get all products with filtering and pagination
exports.list = async (req, res) => {
  try {
    const { page = 1, limit = 10, categoryId, storeId, search, minPrice, maxPrice, sortBy = 'createdAt', order = 'DESC' } = req.query;
    const offset = (page - 1) * limit;

    const where = {};
    const include = [
      { model: Category, as: 'category' },
      { model: Store, as: 'store', attributes: ['id', 'name', 'userId'] },
      { model: Review, as: 'reviews' },
    ];

    if (categoryId) {
      where.categoryId = parseInt(categoryId);
    }

    if (storeId) {
      where.storeId = parseInt(storeId);
    }

    if (search) {
      where[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { description: { [Op.like]: `%${search}%` } },
      ];
    }

    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) {
        where.price[Op.gte] = parseFloat(minPrice);
      }
      if (maxPrice) {
        where.price[Op.lte] = parseFloat(maxPrice);
      }
    }

    const validSortFields = ['createdAt', 'price', 'name', 'stock'];
    const sortField = validSortFields.includes(sortBy) ? sortBy : 'createdAt';
    const sortOrder = order.toUpperCase() === 'ASC' ? 'ASC' : 'DESC';

    const { count, rows } = await Product.findAndCountAll({
      where,
      include,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [[sortField, sortOrder]],
      subQuery: false,
      distinct: true,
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

// Get single product
exports.get = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id, {
      include: [
        { model: Category, as: 'category' },
        { model: Store, as: 'store' },
        { model: Review, as: 'reviews', include: ['user'] },
      ],
    });

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json({
      success: true,
      data: product,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update product (owner only)
exports.update = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Check ownership
    const store = await Store.findByPk(product.storeId);
    if (store.userId !== req.user.id) {
      return res.status(403).json({ error: 'You can only update your own products' });
    }

    const { name, description, price, stock, categoryId } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : product.image;

    const updatedProduct = await product.update({
      name: name || product.name,
      description: description !== undefined ? description : product.description,
      price: price ? parseFloat(price) : product.price,
      stock: stock !== undefined ? parseInt(stock) : product.stock,
      categoryId: categoryId ? parseInt(categoryId) : product.categoryId,
      image,
    });

    res.json({
      success: true,
      message: 'Product updated successfully',
      data: updatedProduct,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Delete product (owner only)
exports.remove = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Check ownership
    const store = await Store.findByPk(product.storeId);
    if (store.userId !== req.user.id) {
      return res.status(403).json({ error: 'You can only delete your own products' });
    }

    await product.destroy();

    res.json({
      success: true,
      message: 'Product deleted successfully',
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
